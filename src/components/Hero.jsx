import { ArrowRight, Download, Github, Linkedin, Mail, GraduationCap } from 'lucide-react'
import { profile } from '../data/portfolioData.js'
import { asset } from '../lib/asset.js'

export default function Hero() {
 return <section id="home" className="professional-hero">
  <div className="max-w-wrap mx-auto px-6 md:px-8">
   <div className="professional-hero-grid">
    <div className="professional-intro">
      <div className="availability-label"><span/> Available for internships</div>
      <p className="intro-eyebrow">Hello, I’m</p>
      <h1>Vipin Bhardwaj</h1>
      <p className="intro-role">Computer Science &amp; AI Undergraduate</p>
      <p className="intro-description">I build useful software and explore data analytics, artificial intelligence and full-stack development. My projects combine technical fundamentals with practical problem-solving.</p>
      <div className="intro-education"><GraduationCap size={18}/><span>Sanskaram University · B.Tech CSE (AI), 2024–2028</span></div>
      <div className="intro-actions">
        <a href="#projects" className="primary-button">View my projects <ArrowRight size={16}/></a>
        <a href={asset(profile.resume)} target="_blank" rel="noreferrer" className="secondary-button"><Download size={16}/> Download résumé</a>
      </div>
      <div className="intro-links">
        <a href={profile.github} target="_blank" rel="noreferrer"><Github size={17}/> GitHub</a>
        <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17}/> LinkedIn</a>
        <a href={`mailto:${profile.email}`}><Mail size={17}/> Email</a>
      </div>
    </div>
    <figure className="professional-photo">
      <div className="portrait-frame"><img src={asset(profile.avatar)} alt="Vipin Bhardwaj" fetchPriority="high"/></div>
      <figcaption><strong>Vipin Bhardwaj</strong><span>Haryana, India · Class of 2028</span></figcaption>
    </figure>
   </div>
   <div className="intro-facts" aria-label="Portfolio at a glance">
      {[['5','Featured projects'],['3','Internship programmes'],['8','Credentials and programmes'],['2028','Expected graduation']].map(([number,label])=><div key={label}><strong>{number}</strong><span>{label}</span></div>)}
   </div>
  </div>
 </section>
}
