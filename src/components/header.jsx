import { Mosque, MapPlus } from 'lucide-react'


export default function Header() {

    return (
        <>
            <h1 className='font-arabic-bold text-xl text-green-900 bg-green-600/10 text-center items-center justify-center m-3 rounded-md flex gap-1 p-2 shadow-lg'><Mosque size={50} />مَــكـــــــة المُكرمــــــة </h1>

            <p className='font-arabic-bold text-green-900 bg-green-600/10  m-3 rounded-md text-center shadow-lg '>خريطة مكة المُكرمــــــة </p>

            <p className='font-arabic-bold text-green-900 m-3 rounded-md mt-5 gap-1 text-center flex'><MapPlus />الأقسام الرئيسية</p>

        </>
    )
}