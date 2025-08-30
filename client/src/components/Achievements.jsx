import React from 'react'
import { Award,GraduationCap } from 'lucide-react'
const Achievements = () => {
  return (
     <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 text-cyan-400">
            Achievements & Certifications
          </h2>
          <div className="space-y-6">
            <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
              <div className="flex items-center space-x-3 mb-4">
                <Award className="text-yellow-400" size={24} />
                <h3 className="text-xl font-semibold text-white">Academic Achievements</h3>
              </div>
              <ul className="space-y-2 text-white/80">
                <li>• Won awards in various olympiads at school and district level</li>
                <li>• Cleared National Talent Search Examination Stage-1 (2020)</li>
              </ul>
            </div>
            
            <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
              <div className="flex items-center space-x-3 mb-4">
                <GraduationCap className="text-cyan-400" size={24} />
                <h3 className="text-xl font-semibold text-white">Certifications</h3>
              </div>
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold text-white">EricssonEdge Academia Program</h4>
                  <p className="text-white/70">Top 500 Global Talents (Jan 2025 – Jun 2025)</p>
                  <p className="text-white/60 text-sm">6-month industry program covering 5G, AI, Automation, and Telecommunications</p>
                </div>
                <div>
                  <h4 className="font-semibold text-white">Artificial Intelligence Training</h4>
                  <p className="text-white/70">Bolt IoT - One month intensive program</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
  )
}

export default Achievements