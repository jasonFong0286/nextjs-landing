import Link from 'next/link'
import React from 'react'

export default function Header(){
    return (
        <header className="max-w-4xl mx-auto p-6 flex items-center justify-between">
            <div className="text-lg font-semibold">Your Name</div>
            <nav className="space-x-4">
                <Link href="#projects" className="text-sm">Projects</Link>
                <Link href="#about" className="text-sm">About</Link>
                <Link href="#contact" className="text-sm">Contact</Link>
            </nav>
        </header>
    )
}