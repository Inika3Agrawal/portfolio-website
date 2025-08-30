import React from 'react'
import { Mail,Phone } from 'lucide-react'
const Contacts = () => {
  return (
   <section id="contact" className="py-20 px-6 bg-slate-800">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-12 text-cyan-400">
            Get In Touch
          </h2>
         
          <div className="flex flex-wrap justify-center gap-6">
            <a
              href="mailto:inika.agrawal.ug22@nsut.ac.in"
              className="flex items-center space-x-3 bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 px-6 py-3 rounded-full border border-cyan-500 transition-all duration-300 hover:transform hover:scale-105"
            >
              <Mail size={20} />
              <span>Email Me</span>
            </a>
            <a
              href="tel:8851354220"
              className="flex items-center space-x-3 bg-purple-500/20 hover:bg-purple-500/30 text-purple-300 px-6 py-3 rounded-full border border-purple-500 transition-all duration-300 hover:transform hover:scale-105"
            >
              <Phone size={20} />
              <span>Call Me</span>
            </a>
          </div>
        </div>
      </section>
  )
}

export default Contacts