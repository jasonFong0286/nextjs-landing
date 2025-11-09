import React from 'react'
import Header from '../components/Header'
import Hero from '../components/Hero'
import ProjectCard from '../components/ProjectCard'
import Footer from '../components/Footer'


const projects = [
  { title: 'Project A', description: 'A short description of project A.', tags: ['React Native','API'], href: '#' },
  { title: 'Project B', description: 'A short description of project B.', tags: ['Flutter','Mobile'], href: '#' },
  { title: 'Project C', description: 'A short description of project C.', tags: ['UI','Design'], href: '#' },
]


export default function Page(){
  return (
    <main>
      <Header />
      <Hero />
      <section id="projects" className="max-w-4xl mx-auto p-6">
        <h2 className="text-2xl font-semibold mb-4">Selected Projects</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {projects.map(p => (
            <ProjectCard key={p.title} {...p} />
          ))}
        </div>
      </section>

      <section id="about" className="max-w-4xl mx-auto p-6">
        <h2 className="text-2xl font-semibold mb-2">About</h2>
        <p className="text-slate-600">Short professional summary. Replace with your own text.</p>
      </section>

      <section id="contact" className="max-w-4xl mx-auto p-6">
        <h2 className="text-2xl font-semibold mb-2">Contact</h2>
        <p className="text-slate-600">Email: your.email@example.com</p>
      </section>

      <Footer />
    </main>
  )
}