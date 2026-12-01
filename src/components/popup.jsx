import { SquareDashedPlus } from 'lucide-react'
import { useState } from 'react'
export default function Popup({ onSave }) {

    const [name, setName] = useState('')
    const [description, setDescription] = useState('')

    return (
        <>

            <div className="absolute top-20 right-72 z-1000 flex items-center justify-center p-2">
                <div dir="rtl" className="w-70 rounded-2xl bg-white p-6 text-center ">
                    <h2 className="font-arabic-bold text-md text-green-900 flex gap-2 items-center justify-center"> <SquareDashedPlus size={22} />إضافة موقع جديد</h2>
                    <label className='font-arabic-med flex flex-col text-sm text-right  mt-5'> اسم الموقع :
                        <input name="name" value={name}
                            onChange={(e) => setName(e.target.value)}
                            dir='rtl'
                            className=' border-1 rounded-lg border-gray-200 mt-1 font-arabic-med text-sm p-1 text-gray-400'
                            placeholder='جامعة ام القرى' />
                    </label>

                    <label className='font-arabic-med flex flex-col text-sm text-right  mt-2'> وصف الموقع :
                        <input name="name" value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            dir='rtl'
                            className=' border-1 rounded-lg border-gray-200 mt-1 font-arabic-med text-sm p-1 text-gray-400'
                            placeholder='جامعة ام القرى شطر الطالبات' />
                    </label>
                    <button className="font-arabic-med mt-5 w-full cursor-pointer rounded-md bg-green-800 p-2 text-white hover:bg-green-900 duration-250 ease-in" onClick={() => onSave({ name, description })}>
                        حفظ
                    </button>
                </div>
            </div>
        </>
    )
}

