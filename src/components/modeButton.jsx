import { Eye, PencilSparkles } from 'lucide-react'


export default function ModeButton({ onDraw, draw }) {
    return (
        <>
            <button
                className='absolute top-4 font-arabic-med right-75 flex z-1000 bg-green-800 w-30 h-10 rounded-3xl text-white items-center justify-center text-center cursor-pointer  hover:green-950'
                onClick={onDraw}>
                <h1 className="flex items-center gap-2">
                    {draw ? <PencilSparkles size={25} /> : <Eye size={25} />}
                    <div>{draw ? 'رسم' : 'رؤية'}</div>
                </h1></button>
        </>
    )
}