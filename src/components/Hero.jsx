import { motion } from 'framer-motion'
import { ArrowRight, Download, Github, Linkedin, Mail, ArrowUpRight, GraduationCap, Code2, Layers3, MapPin } from 'lucide-react'
import OrbitScene from './OrbitScene.jsx'
import { profile } from '../data/portfolioData.js'
import { asset } from '../lib/asset.js'

const quickLinks = [
  {label:'01 / FEATURED BUILD',title:'Campus ERP',description:'Full-stack academic management',href:'#campus-erp',icon:Layers3,accent:'mint'},
  {label:'02 / LIVE PROJECT',title:'AlgoVerse',description:'Interactive DSA learning platform',href:profile.algoverse,icon:Code2,accent:'blue',external:true},
  {label:'03 / EXPERIENCE',title:'Internship journey',description:'IBM SkillsBuild · Codomax · NASSCOM',href:'#experience',icon:GraduationCap,accent:'gold'}
]
export default function Hero() {
  return <section id="home" className="bento-hero">
    <div className="max-w-wrap mx-auto px-6 md:px-8">
      <div className="bento-deck">
        <motion.div className="bento-intro" initial={{opacity:0,y:18}} animate={{opacity:1,y:0}} transition={{duration:.55}}>
          <div className="bento-intro-top"><span className="bento-label"><span className="bento-status-dot"/> AVAILABLE FOR INTERNSHIPS</span><span className="bento-index">PORTFOLIO / 2026</span></div>
          <div className="bento-title">
            <span className="bento-overline">DESIGN · CODE · BUILD</span>
            <h1>Vipin<br/><span>Bhardwaj<span className="name-mark">.</span></span></h1>
            <p className="bento-role">Computer science &amp; AI undergraduate <span> / </span> Developer</p>
            <p className="bento-description">I build thoughtful software, from academic management systems and full-stack learning tools to AI applications and reproducible data analysis.</p>
          </div>
          <div className="bento-hero-actions"><a className="bento-primary" href="#projects">Explore projects <ArrowRight size={18}/></a><a className="bento-outline" href={asset(profile.resume)} target="_blank" rel="noreferrer"><Download size={16}/> Résumé</a></div>
          <div className="bento-social">
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={19}/></a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={19}/></a>
            <a href={`mailto:${profile.email}`} aria-label="Email"><Mail size={19}/></a>
            <span><MapPin size={13}/> Haryana, India · Class of 2028</span>
          </div>
        </motion.div>
        <div className="bento-side">
          <motion.div className="bento-persona" initial={{opacity:0,y:14}} animate={{opacity:1,y:0}} transition={{duration:.55,delay:.1}}>
            <div className="bento-portrait"><img src={asset(profile.avatar)} alt={profile.name}/><i/></div>
            <div><span className="bento-label">CURRENTLY STUDYING</span><strong>Sanskaram University</strong><p>B.Tech CSE (AI) · 2024–2028</p></div>
            <a href="#about" aria-label="About Vipin"><ArrowUpRight size={19}/></a>
          </motion.div>
          <motion.div className="bento-orbit" initial={{opacity:0,scale:.97}} animate={{opacity:1,scale:1}} transition={{duration:.7,delay:.16}}><OrbitScene/></motion.div>
        </div>
        {quickLinks.map(({label,title,description,href,icon:Icon,accent,external},i)=>
          <motion.a key={title} href={href} target={external?'_blank':undefined} rel={external?'noreferrer':undefined} className={`bento-quick ${accent}`} initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} transition={{duration:.5,delay:.12+i*.08}}>
            <div className="bento-quick-top"><span>{label}</span><ArrowUpRight size={16}/></div><div className="bento-quick-main"><Icon size={25}/><div><strong>{title}</strong><p>{description}</p></div></div>
          </motion.a>)}
      </div>
      <div className="bento-proof">
        {[['05','Featured projects'],['03','Internship programmes'],['1,000','Synthetic sales records analyzed'],['2028','Expected graduation']].map(([n,label])=><div key={label}><strong>{n}</strong><span>{label}</span></div>)}
      </div>
    </div>
  </section>
}
