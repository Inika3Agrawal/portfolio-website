import React from 'react'
import { projects } from '../assets/assets'
const Projects = () => {
  return (
           <section id="projects" className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 text-cyan-400">
            Projects
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <div key={index} className="bg-slate-800 p-8 rounded-xl border border-slate-700 hover:border-purple-500 transition-all duration-300 hover:transform hover:scale-105">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-xl font-bold text-white">{project.title}</h3>
                  <span className="px-3 py-1 text-xs rounded-full bg-purple-500/20 text-purple-300 border border-purple-500">
                    {project.category}
                  </span>
                </div>
                <p className="text-white/70 mb-6 leading-relaxed">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech, techIndex) => (
                    <span key={techIndex} className="px-3 py-1 text-sm rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500">
                      {tech}
                    </span>
                  ))}
                </div>
                <button className='block mx-auto mt-7 text-slate-900 bg-orange-400 py-1.5 px-3 rounded font-semibold cursor-pointer '>View</button>
              </div>
            ))}
          </div>
        </div>
      </section>

      
  )
}

export default Projects