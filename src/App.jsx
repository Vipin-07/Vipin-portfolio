import { MotionConfig } from 'framer-motion'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Skills from './components/Skills.jsx'
import Projects from './components/Projects.jsx'
import Experience from './components/Experience.jsx'
import CTA from './components/CTA.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import AIAssistant from './components/AIAssistant.jsx'
import GradientOrbs from './components/GradientOrbs.jsx'
import CursorGlow from './components/CursorGlow.jsx'
import Preloader from './components/Preloader.jsx'
import ScrollProgress from './components/ScrollProgress.jsx'
import BackToTop from './components/BackToTop.jsx'

export default function App() {
  return (
    <MotionConfig reducedMotion="user"><div className="min-h-screen">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <Preloader />
      <ScrollProgress />
      <GradientOrbs />
      <CursorGlow />
      <Navbar />
      <main id="main-content">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <CTA />
        <Contact />
      </main>
      <Footer />
      <AIAssistant />
      <BackToTop />
    </div></MotionConfig>
  )
}
