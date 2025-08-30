import React from 'react'
import { Mail, Phone, ExternalLink, Award, Code, Database, Settings, Calendar, MapPin, GraduationCap,Github,Linkedin } from 'lucide-react';
import resume from '../assets/resume.pdf'
const Hero = () => {
    return (
        <section id="home" className="min-h-screen flex items-center justify-center px-6 pt-20 ">
            <div className={`text-center transition-all duration-1000 `}>
                {/* ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'} */}
            <div className="mb-8">
                <div className="w-32 h-32 mx-auto mb-6 rounded-full bg-cyan-500 p-1">
                    <div className="w-full h-full rounded-full bg-slate-900 flex items-center justify-center">
                        <span className="text-4xl font-bold text-white">IA</span>
                    </div>
                </div>
                <h1 className="text-5xl md:text-7xl font-bold mb-4 text-slate-900">
                    Inika Agrawal
                </h1>
                <p className="text-xl md:text-2xl text-cyan-400 mb-2">Computer Science Engineering Student</p>
                <p className="text-lg text-slate-900/60 mb-8">B.Tech • Netaji Subhas University of Technology</p>
                <div className="flex justify-center space-x-4 mb-8">
                    <a href="mailto:inika.agrawal.ug22@nsut.ac.in" className="flex items-center space-x-2 text-cyan-400 hover:text-cyan-300 transition-colors">
                        <Mail size={18} />
                        <span>Email</span>
                    </a>
                    <a href="tel:8851354220" className="flex items-center space-x-2 text-purple-400 hover:text-purple-300 transition-colors">
                        <Phone size={18} />
                        <span>Phone</span>
                    </a>
                    <a href="https://github.com/Inika3Agrawal" target="_blank" rel="noopener noreferrer" className="flex items-center space-x-2 text-gray-700 hover:text-gray-400 transition-colors">
                        <Github size={18} />
                        <span>GitHub</span>
                    </a>
                    <a href="https://www.linkedin.com/in/inika-agrawal-09b78624a?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" target="_blank" rel="noopener noreferrer" className="flex items-center space-x-2 text-blue-400 hover:text-blue-300 transition-colors">
                        <Linkedin size={18} />
                        <span>LinkedIn</span>
                    </a>
                    <a href={resume} target='_blank' className="flex items-center space-x-2 text-green-400 hover:text-green-300 transition-colors">
                        <ExternalLink size={18} />
                        <span>Resume</span>
                    </a>
                </div>
                <button
                    //   onClick={() => scrollToSection('projects')}
                    className="bg-cyan-500 hover:bg-cyan-600 text-white px-8 py-3 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-cyan-500/25"
                >
                    View My Work
                </button>
            </div>
            </div>
        </section>
    )
}

export default Hero