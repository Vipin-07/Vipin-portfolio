import { MotionConfig } from 'framer-motion'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Skills from './components/Skills.jsx'
import Projects from './components/Projects.jsx'
import Experience from './components/Experience.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'

export default function App(){
 return <MotionConfig reducedMotion="user">
  <div className="min-h-screen">
   <a href="#main-content" className="skip-link">Skip to content</a>
   <Navbar/>
   <main id="main-content"><Hero/><Projects/><About/><Skills/><Experience/><Contact/></main>
   <Footer/>
  </div>
 </MotionConfig>
}
