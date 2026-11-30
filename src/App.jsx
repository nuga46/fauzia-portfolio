import { MotionConfig } from 'motion/react'
import { LightboxProvider } from './components/Lightbox.jsx'
import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Education from './components/Education.jsx'
import Experience from './components/Experience.jsx'
import Projects from './components/Projects.jsx'
import Design from './components/Design.jsx'
import Organization from './components/Organization.jsx'
import Skills from './components/Skills.jsx'
import Certifications from './components/Certifications.jsx'
import Contact from './components/Contact.jsx'
import WhatsAppFloat from './components/WhatsAppFloat.jsx'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <LightboxProvider>
        <Nav />
        <main>
          <Hero />
          <About />
          <Experience />
          <Projects />
          <Design />
          <Education />
          <Organization />
          <Skills />
          <Certifications />
          <Contact />
        </main>
        <WhatsAppFloat />
      </LightboxProvider>
    </MotionConfig>
  )
}
