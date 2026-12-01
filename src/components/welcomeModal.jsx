import { Route } from 'lucide-react'
import TypingText from './Typing.jsx'

export default function WelcomeModal({ onClose }) {
    return (
        <div className='fixed inset-0 z-2000 flex items-center justify-center bg-black/50 p-4' onClick={onClose}>
            <div dir="rtl" className="w-full max-w-md rounded-2xl bg-white p-6 text-center shadow-2xl">
                <Route size={56} className='mx-auto text-green-900' />
                <TypingText text="مرحبا بك في خريطة مكة المكرمة" speed={100} className='font-arabic-bold mt-3 text-2xl text-green-900' />
                <p className="font-arabic-med mt-3 text-sm leading-relaxed text-green-900/80">
                    استكشف المساجد والمستشفيات والمشاعر والخدمات القريبة، وأنشئ خريطتك الخاصة.
                </p>
                <button onClick={onClose} className="font-arabic-med mt-6 w-full cursor-pointer rounded-md bg-green-800 p-2 text-white hover:bg-green-900 duration-250 ease-in">
                    ابدأ الاستكشاف
                </button>
            </div>
        </div>
    )
}