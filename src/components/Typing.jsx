import { useEffect, useState } from 'react'

// render, wait, increment, render 

export default function TypingText({ text, speed, className }) {
    const [count, setCount] = useState(0)
    //  array.from is used because it handles unicode
    const chars = Array.from(text)

    useEffect(() => {
        if (count >= chars.length) return

        //a timer it  after speed it increments count
        setTimeout(() => setCount(count => count + 1), speed)

    }, [count, chars.length, speed])

    return (
        <div className={className}>
            {/* join the count characters */}
            {chars.slice(0, count).join('')}
            <div className="inline-block w-0.5 h-6 align-middle bg-green-900 animate-cursor" />
        </div>
    )
}