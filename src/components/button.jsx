import { useEffect, useState } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { Marker, latLngBounds } from 'leaflet'

function PopupContent({ name, pic }) {
    return (
        <div dir="rtl" className="text-center">
            <img src={pic} className="w-48 rounded-lg" />
            <div className='mt-1'>{name}</div>
        </div>
    )
}
export default function MarkerButton({ map, places, icon, label, ButtonIcon }) {
    const [active, setActive] = useState(false)
    const home = [21.4225, 39.8262]
    const homeZoom = 12
    let zoomed = null

    useEffect(() => {
        //if no map or no button is clicked
        if (!map || !active) return

        const markers = places.map(({ name, coords, pic }) => {
            const content = renderToStaticMarkup(<PopupContent name={name} pic={pic}  />)

            const marker = new Marker(coords, { icon }).addTo(map).bindPopup(content, { className: 'font-arabic-med text-sm' })

            marker.on('click', () => {
                if (zoomed !== marker) {
                    map.flyTo(marker.getLatLng(), 17, { duration: 1 })
                    zoomed = marker
                } else {
                    map.flyTo(home, homeZoom, { duration: 1 })
                    zoomed = null
                }
            })
            return marker
        })

        map.flyToBounds(latLngBounds(places.map(p => p.coords)), {
            padding: [60, 60],
            duration: 1,
        })

        return () => markers.forEach(m => m.remove())
    }, [active, map])


    const handleClick = () => {
        if (active) {
            map.flyTo(home, homeZoom, { duration: 1 })
        }
    }

    return (
        <button
            onClick={function () { setActive(prev => !prev), handleClick() }}
            className={`font-arabic-med text-sm cursor-pointer gap-2 p-1 w-full flex items-center rounded-md duration-250 ease-in hover:bg-green-800  shadow-lg hover:text-white ${active ? 'bg-green-800 text-white' : 'bg-green-600/10 text-green-900'}`}
        >
            <ButtonIcon size={25} className="shrink-0" />
            {label}
        </button>
    )
}