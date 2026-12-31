import { Mail, Github, Linkedin, Download, ArrowUpRight } from 'lucide-react'
import { profile } from '../data/portfolioData.js'
import { asset } from '../lib/asset.js'
import Kicker from './Kicker.jsx'
import AIAssistant from './AIAssistant.jsx'

export default function Contact(){
 return <section id="contact" className="section-standard">
  <div className="max-w-wrap mx-auto px-6 md:px-8 contact-clear-layout">
   <div>
    <Kicker>Contact</Kicker><h2 className="section-heading">Let’s connect.</h2>
    <p className="section-description">I’m open to internships in software engineering, AI/ML and data analytics. I’d be glad to discuss your project or team.</p>
    <a href={`mailto:${profile.email}`} className="primary-button"><Mail size={16}/> Send an email</a>
   </div>
   <div className="contact-clear-links">
    <a href={`mailto:${profile.email}`}><Mail size={19}/><span><strong>Email</strong><small>{profile.email}</small></span><ArrowUpRight size={16}/></a>
    <a href={profile.github} target="_blank" rel="noreferrer"><Github size={19}/><span><strong>GitHub</strong><small>{profile.githubHandle}</small></span><ArrowUpRight size={16}/></a>
    <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={19}/><span><strong>LinkedIn</strong><small>Vipin Bhardwaj</small></span><ArrowUpRight size={16}/></a>
    <a href={asset(profile.resume)} target="_blank" rel="noreferrer"><Download size={19}/><span><strong>Résumé</strong><small>View or download PDF</small></span><ArrowUpRight size={16}/></a>
    <AIAssistant/>
   </div>
  </div>
 </section>
}
