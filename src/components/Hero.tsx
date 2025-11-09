import React from 'react'

export default function Hero(){
    return (
        <section className="max-w-4xl mx-auto p-6 grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
            <div>
                <h1 className="text-4xl font-bold mb-2">Hi, I\'m Jason Fong</h1>
                <p className="text-slate-600 mb-4">Mobile developer. React Native. Building polished cross-platform apps and delightful UI.</p>
                <div className="flex gap-3">
                    <a href="#projects" className="px-4 py-2 rounded-md border">See projects</a>
                    <a href="#contact" className="px-4 py-2 rounded-md bg-slate-800 text-white">Contact</a>
                </div>
            </div>
            <div className="flex justify-center md:justify-end">
                <div className="w-48 h-48 rounded-2xl overflow-hidden shadow-lg">
                    <img src="profile.jpg" alt="avatar" className="w-full h-full object-cover" />
                </div>
            </div>
        </section>
    )
}