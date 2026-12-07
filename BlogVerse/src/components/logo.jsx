import React from 'react'


function Logo({ width = '100px', className = '' }) {
    return (
        <div className={`rounded-lg bg-white p-2 ${className}`}>
            <img
                src="/BlogVerseLogo.png"
                alt="BlogVerse logo"
                style={{ width }}
                className="object-contain"
            />
        </div>
    )
}

export default Logo