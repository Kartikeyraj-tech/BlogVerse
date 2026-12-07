import React, { useEffect, useState } from 'react'

function ThemeToggle() {
    const [dark, setDark] = useState(() => localStorage.getItem('theme') === 'dark')

    useEffect(() => {
        document.documentElement.classList.toggle('dark', dark)
        localStorage.setItem('theme', dark ? 'dark' : 'light')
    }, [dark])

    return (
        <button
            onClick={() => setDark((d) => !d)}
            aria-label="Toggle theme"
            title={dark ? 'Light mode' : 'Dark mode'}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20 text-sm transition hover:scale-110 hover:bg-white/30"
        >
            {dark ? '☀️' : '🌙'}
        </button>
    )
}

export default ThemeToggle