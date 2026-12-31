import { motion } from 'framer-motion'
import { ArrowRight, Download, Github, Linkedin, Mail, ArrowUpRight } from 'lucide-react'
import OrbitScene from './OrbitScene.jsx'
import { profile } from '../data/portfolioData.js'
import { asset } from '../lib/asset.js'

export default function Hero() {
  return <section id="home" className="hero-immersive">
    <div className="hero-grid max-w-wrap mx-auto px-6 md:px-8">
      <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:.7}}>
        <div className="hero-status"><span/> OPEN TO INTERNSHIPS · CLASS OF 2028</div>
        <p className="hero-eyebrow">HELLO, I'M VIPIN BHARDWAJ</p>
        <h1>Building intelligent<br/> <span>digital systems.</span></h1>
        <p className="hero-description">B.Tech CSE (Artificial Intelligence) student at Sanskaram University. I build full-stack applications, turn complex data into clear insights, and explore machine learning through hands-on projects.</p>
        <div className="hero-actions">
          <a href="#projects" className="hero-primary">Explore my work <ArrowRight size={18}/></a>
          <a href={asset(profile.resume)} target="_blank" rel="noreferrer" className="hero-secondary"><Download size={17}/> Résumé</a>
        </div>
        <div className="hero-socials">
          <a href={profile.github} aria-label="GitHub" target="_blank" rel="noreferrer"><Github size={18}/></a>
          <a href={profile.linkedin} aria-label="LinkedIn" target="_blank" rel="noreferrer"><Linkedin size={18}/></a>
          <a href={`mailto:${profile.email}`} aria-label="Email"><Mail size={18}/></a>
          <a href="#campus-erp" className="hero-feature-link">Featured: Campus ERP <ArrowUpRight size={14}/></a>
        </div>
      </motion.div>
      <motion.div initial={{opacity:0,scale:.94}} animate={{opacity:1,scale:1}} transition={{duration:.85,delay:.12}}><OrbitScene/></motion.div>
    </div>
    <div className="hero-metrics max-w-wrap mx-auto px-6 md:px-8">
      {[['05','Featured projects'],['03','Internship programmes'],['1,000','Synthetic records analyzed'],['2028','Expected graduation']].map(([n,label])=><div key={label}><strong>{n}</strong><span>{label}</span></div>)}
    </div>
  </section>
}
