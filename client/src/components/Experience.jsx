import React from 'react'
import { experience } from '../assets/assets'
import { Calendar,MapPin } from 'lucide-react'
const Experience = () => {
  return (
    <section id="experience" className="py-20 px-6 bg-slate-800">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 text-cyan-400">
            Experience
          </h2>
          <div className="space-y-8">
            {experience.map((exp, index) => (
              <div key={index} className="bg-slate-900 p-8 rounded-xl border border-slate-700 hover:border-cyan-500 transition-all duration-300">
                <div className="flex flex-wrap justify-between items-start mb-4">
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-1">{exp.role}</h3>
                    <p className="text-cyan-400 text-lg font-medium">{exp.company}</p>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center space-x-2 text-white/60 mb-1">
                      <Calendar size={16} />
                      <span>{exp.period}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-white/60">
                      <MapPin size={16} />
                      <span>{exp.location}</span>
                    </div>
                  </div>
                </div>
                <p className="text-white/80 leading-relaxed">{exp.description}</p>
                {exp.current && (
                  <div className="mt-4">
                    
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
  )
}

export default Experience