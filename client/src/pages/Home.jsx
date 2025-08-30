import React from 'react'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import About from '../components/About'
import Education from '../components/Education'
import Experience from '../components/Experience'
import Projects from '../components/Projects'
import Skills from '../components/Skills'
import Achievements from '../components/Achievements'
import Contacts from '../components/Contacts'
import Footer from '../components/Footer'
const Home = () => {
  return (
    <>
    <Navbar/>
    <Hero/>
    <About/>
    <Education/>
     <Experience/>
    <Projects/>
    <Skills/>
    <Achievements/>
    <Contacts/>
    <Footer/>
    </>
  )
}

export default Home