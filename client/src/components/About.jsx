import React from 'react'

const About = () => {
  return (
    <section id="about" className="py-15 px-6 bg-slate-800">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 text-cyan-400">
            About
          </h2>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            
              <p className="text-white/80 text-lg leading-relaxed">
                Final year B.Tech Computer Science and Engineering student with strong skills in Data Structures & Algorithms, C++, Python,
React, and Database Management Systems. Experienced in developing full-stack web applications and implementing machine
learning–based image classification through academic and personal projects. 
              </p>
              <p className="text-white/80 text-lg leading-relaxed">
                My journey includes hands-on experience through internships at leading organizations like BEL and 
                First Partner Consulting, where I've worked on real-world projects ranging from radar management 
                systems to audit websites.Eager to contribute to the development of scalable,
efficient, and user-centric software solutions.
              </p>
           
           
          </div>
        </div>
      </section>
  )
}

export default About