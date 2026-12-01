import { useEffect, useState } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import Popup from './components/popup.jsx'
import L from 'leaflet'
import 'leaflet-draw'
import 'leaflet/dist/leaflet.css'
import 'leaflet-draw/dist/leaflet.draw.css'
import { LocateControl } from 'leaflet.locatecontrol'
import "leaflet.locatecontrol/dist/L.Control.Locate.min.css";
import WelcomeModal from './components/welcomeModal.jsx'
import SideBar from './components/sideBar.jsx'
import ModeButton from './components/modeButton.jsx'

// a container for every shape drawn
const drawnShapes = new L.FeatureGroup();
const home = [21.4225, 39.8262]
const homeZoom = 12

function App() {

  const [map, setMap] = useState(null)
  const [active, setActive] = useState(false)
  const [draw, isDrawMode] = useState(false)
  const [showWelcome, setShowWelcome] = useState(true);
  const [pendingShape, setPendingShape] = useState(null)


  // map creation
  useEffect(() => {
    const map = new L.Map('map').setView(home, homeZoom)
    //tile layer for the background
    new L.TileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    }).addTo(map)
    // to locate the location of the user
    new LocateControl().addTo(map);

    map.on('locatedeactivate', () => {
      map.flyTo(home, homeZoom, { duration: 1 })
    })

    setMap(map)

    var popup = L.popup();

    function onMapClick(e) {
      const content = renderToStaticMarkup(<div className='flex flex-col'>
        <p className='font-arabic-med text-sm text-center text-green-800 m-0!'>إحداثيات الموقع الحالي :</p>
        <p className='font-arabic-med text-sm text-center text-green-800 m-1!'>{e.latlng.toString()}</p>
      </div>)
      popup
        .setLatLng(e.latlng)
        .setContent(content)
        .openOn(map);
    }
    map.on('click', onMapClick);
  }, []);

  //adding the layer of the drawings
  useEffect(() => {
    if (!map) return
    map.addLayer(drawnShapes)

    // the drawing trigger created event with an e.layer so we add it on the map with map.on
    const onCreated = (e) => {
      drawnShapes.addLayer(e.layer)
      // we sei it in the use state to store it later 
      setPendingShape(e.layer)
    }
    map.on('draw:created', onCreated)

    return () => {
      map.off('draw:created', onCreated)
      map.removeLayer(drawnShapes)
    }
  }, [map])

  function saveShape({ name, description }) {
    //converting the shape into geoJson
    const geoShape = pendingShape.toGeoJSON()
    //adding the name and the description to the properties of the shape
    geoShape.properties = { name, description }
    // read the saved shapes Json string then convert it to a real array
    // (empty array on first use, when nothing is saved yet)
    const saved = JSON.parse(localStorage.getItem('Shapes')) ?? []
    console.log( saved, saved);
    
    // so we can set the newly created shape to be treated like the preveous ones 
    pendingShape.feature = geoShape
    // add the shape to the end of the array convert to a string save it'
    localStorage.setItem('Shapes', JSON.stringify([...saved, geoShape]))
    //binding the popup to the shape
    const content = renderToStaticMarkup(<div className='flex flex-col'>
      <p className='font-arabic-med text-sm text-center text-green-800 m-0!'>{name}</p>
      <p className='font-arabic-med text-sm text-center text-green-800 m-1!'>{description}</p>
    </div>)
    pendingShape.bindPopup(content)
    setPendingShape(null)
  }

  useEffect(() => {
    if (!map) return
    // remove all shapes currently in the group 
    drawnShapes.clearLayers()
    // read the saved shapes Json string then convert it to a real array
    const saved = JSON.parse(localStorage.getItem('Shapes'))
    // convert the saved geoJson features into Leaflet layers
    L.geoJSON(saved, {
      //passing on eackh layer
      onEachFeature: (feature, layer) => {
        const content = renderToStaticMarkup(<div className='flex flex-col'>
          <p className='font-arabic-med text-sm text-center text-green-800 m-0!'>{feature.properties.name}</p>
          <p className='font-arabic-med text-sm text-center text-green-800 m-1!'>{feature.properties.description}</p>
        </div>)
        layer.bindPopup(content)
        //adding the layer to the map 
        drawnShapes.addLayer(layer)
      },
    })
  }, [map])


  //managing the toolbar visible or not 
  useEffect(() => {
    if (!map) return;
    let drawControl = null;
    //if the draw mode is on we inissialize the toolbar 
    if (draw) {
      drawControl = new L.Control.Draw({
        edit: { featureGroup: drawnShapes },
        draw: {
          polygon: true,
          polyline: true,
          rectangle: false,
          circle: false,
          marker: true,
          circlemarker: false,
        },
      });
      //add the toolbar into the map
      map.addControl(drawControl);
    }

    return () => {
      if (drawControl) {
        map.removeControl(drawControl);
      }
    };
  }, [map, draw]);


  useEffect(() => {
    if (!map) return
    function handleDeleted() {
      // drawnShapes now only contains the shapes that were not deleted
      const remaining = drawnShapes.toGeoJSON().features
      localStorage.setItem('Shapes', JSON.stringify(remaining))
    }

    map.on('draw:deleted', handleDeleted)

    return () => {
      map.off('draw:deleted', handleDeleted)
    }
  }, [map])


  function exportGeoJSON() {

    const geojson = drawnShapes.toGeoJSON()

    // turn it into a formatted JSON string
    const json = JSON.stringify(geojson , null, 2)

    // put the string in a file-like object
    const blob = new Blob([json])

    // create a temporary URL pointing to that file
    const url = URL.createObjectURL(blob)

    // create a link click it to start the download then clean 
    const a = document.createElement('a')
    a.href = url
    a.download = 'map.geojson'
    a.click()
    //to release the space in the memory 
    URL.revokeObjectURL(url)

  }

  return (
    <div dir="rtl" className='flex h-screen '>

      {showWelcome && <WelcomeModal onClose={() => setShowWelcome(false)} />}

      <SideBar map={map} active={active} onDraw={() => { isDrawMode(prev => !prev); setActive(prev => !prev) }} onExport={exportGeoJSON} />

      <ModeButton draw={draw} onDraw={() => isDrawMode(prev => !prev)} />

      {pendingShape && <Popup onSave={saveShape} />}

      <div id="map" dir="rtl" className="flex-1" />
    </div>
  )
}

export default App