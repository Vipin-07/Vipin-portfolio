import { motion } from 'framer-motion'
import { ArrowDown, ArrowUpRight, Download, Github, Linkedin, Mail } from 'lucide-react'
import Signature3D from './Signature3D.jsx'
import { profile } from '../data/portfolioData.js'
import { asset } from '../lib/asset.js'

export default function Hero() {
 return <section id="home" className="cinema-hero">
  <div className="cinema-grain" aria-hidden="true"/>
  <div className="cinema-crosshairs" aria-hidden="true"><span/><span/><span/></div>
  <div className="cinema-grid max-w-wrap mx-auto px-6 md:px-8">
   <div className="cinema-content">
    <motion.div className="cinema-availability" initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} transition={{duration:.65,delay:.45}}>
      <span className="cinema-pulse"/> OPEN TO TECHNICAL INTERNSHIPS
    </motion.div>
    <motion.p className="cinema-kicker" initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} transition={{duration:.7,delay:.55}}>SOFTWARE ENGINEERING / AI / DATA</motion.p>
    <motion.h1 initial={{opacity:0,y:24}} animate={{opacity:1,y:0}} transition={{duration:.85,delay:.62,ease:[.2,.75,.3,1]}}>Vipin<br/><span>Bhardwaj<span className="cinema-period">.</span></span></motion.h1>
    <motion.p className="cinema-statement" initial={{opacity:0,y:13}} animate={{opacity:1,y:0}} transition={{duration:.65,delay:.75}}>Engineering ideas into <em>real digital systems.</em></motion.p>
    <motion.p className="cinema-description" initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{duration:.65,delay:.82}}>B.Tech CSE (AI) undergraduate at Sanskaram University. I build practical full-stack applications, AI prototypes and insightful data projects.</motion.p>
    <motion.div className="cinema-actions" initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{duration:.65,delay:.92}}>
      <a href="#projects" className="cinema-primary">Discover my work <ArrowUpRight size={19}/></a>
      <a href={asset(profile.resume)} target="_blank" rel="noreferrer" className="cinema-secondary"><Download size={17}/> Download résumé</a>
    </motion.div>
    <motion.div className="cinema-socials" initial={{opacity:0}} animate={{opacity:1}} transition={{duration:.65,delay:1.02}}>
      <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={17}/></a>
      <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={17}/></a>
      <a href={`mailto:${profile.email}`} aria-label="Email"><Mail size={17}/></a>
      <span>India · Class of 2028</span>
    </motion.div>
   </div>
   <motion.div className="cinema-visual" initial={{opacity:0,scale:.87}} animate={{opacity:1,scale:1}} transition={{duration:1.3,delay:.32,ease:[.18,.7,.25,1]}}>
     <Signature3D/>
     <div className="cinema-id"><img src={asset(profile.avatar)} alt={profile.name}/><div><strong>Vipin Bhardwaj</strong><span>Developer · B.Tech CSE (AI)</span></div></div>
   </motion.div>
  </div>
  <motion.div className="cinema-footer max-w-wrap mx-auto px-6 md:px-8" initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} transition={{duration:.7,delay:1.1}}>
   <a className="cinema-scroll" href="#projects"><span><ArrowDown size={19}/></span> SCROLL TO EXPLORE</a>
   <div className="cinema-proof"><div><strong>05</strong><span>Featured projects</span></div><div><strong>03</strong><span>Internship programmes</span></div><div><strong>2028</strong><span>Expected graduation</span></div></div>
   <a className="cinema-feature" href="#campus-erp"><small>FEATURED BUILD</small><strong>Campus ERP <ArrowUpRight size={14}/></strong></a>
  </motion.div>
 </section>
}
