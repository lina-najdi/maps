import Header from "./header"
import { LAYERS } from "./data"
import MarkerButton from "./button"
import { LocateFixed, MapPlus, Download } from 'lucide-react'




export default function SideBar({active, onDraw, map , onExport }) {

    return (
        <>
            <div className='w-70 bg-white p-2 mt-5 rtl text-white'>

                <Header />

                <div className='grid grid-flow-col grid-rows-3 gap-x-5 gap-y-3 mr-3 ml-3'>

                    {LAYERS.map(layer => (
                        <MarkerButton key={layer.id} map={map} {...layer} />
                    ))}

                </div>

                <p className='font-arabic-bold text-green-900 m-3 rounded-md mt-5 gap-2 text-center flex'><MapPlus />انشئ خريطتك </p>

                <button className={`font-arabic-med bg-green-600/10 text-green-900 cursor-pointer pr-5 m-3 p-2 w-60 flex gap-4 items-center  rounded-md hover:bg-green-800 hover:text-white duration-250 ease-in shadow-lg ${active ? 'bg-green-800 text-white' : 'bg-green-600/10 text-green-900'}`} onClick={onDraw} ><LocateFixed size={30} />رسم الخريطة</button>
                <button className='font-arabic-med bg-green-600/10 text-green-900 cursor-pointer pr-5 m-3 p-2 w-60 flex gap-4 items-center  rounded-md hover:bg-green-800 hover:text-white duration-250 ease-in shadow-lg' onClick={onExport}><Download size={30} />تصدير الخريطة </button>
                <footer className='font-arabic-med bg-green-600/10 text-green-900 m-3 mt-70 rounded-md p-2 pr-5 w-60 items-center justify-center flex  shadow-lg gap-4'>صُنع بحب من قلب مكة </footer>
            </div>
        </>
    )
}