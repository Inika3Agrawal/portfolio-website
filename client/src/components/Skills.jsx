import React from 'react'
import { skills } from '../assets/assets';
import { Code,ExternalLink,Database,Settings } from 'lucide-react';
const Skills = () => {
  return (
    <section id="skills" className="py-20 px-6 bg-slate-800">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 text-cyan-400">
            Skills 
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {Object.entries(skills).map(([category, skillList], index) => {
              const icons = {
                "Programming Languages": <Code className="text-cyan-400" size={24} />,
                "Web Technologies": <ExternalLink className="text-purple-400" size={24} />,
                "Database Technologies": <Database className="text-green-400" size={24} />,
                "Developer Tools": <Settings className="text-yellow-400" size={24} />
              };
              
              return (
                <div key={index} className="bg-slate-900 p-6 rounded-xl border border-slate-700">
                  <div className="flex items-center space-x-3 mb-6">
                    {icons[category]}
                    <h3 className="text-xl font-semibold text-white">{category}</h3>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    {skillList.map((skill, skillIndex) => (
                      <div key={skillIndex} className="bg-slate-800 p-3 rounded-lg border border-slate-700 text-white/80 text-center font-medium hover:border-cyan-500 transition-colors">
                        {skill}
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
  )
}

export default Skills