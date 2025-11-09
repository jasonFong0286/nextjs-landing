import React from 'react'

export default function Footer(){
    return (
        <footer className="max-w-4xl mx-auto p-6 text-sm text-slate-500">
            © {new Date().getFullYear()} Your Name. Built with Next.js + Tailwind.
        </footer>
    )
}