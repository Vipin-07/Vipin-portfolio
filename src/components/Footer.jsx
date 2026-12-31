import { Github, Linkedin, Mail } from 'lucide-react'
import { profile } from '../data/portfolioData.js'

export default function Footer(){
 return <footer className="professional-footer"><div className="max-w-wrap mx-auto px-6 md:px-8">
  <div><strong>{profile.name}</strong><p>Software engineering · AI/ML · Data analytics</p></div>
  <span>© {new Date().getFullYear()} Vipin Bhardwaj</span>
  <div className="footer-socials"><a href={profile.github} aria-label="GitHub" target="_blank" rel="noreferrer"><Github size={18}/></a><a href={profile.linkedin} aria-label="LinkedIn" target="_blank" rel="noreferrer"><Linkedin size={18}/></a><a href={`mailto:${profile.email}`} aria-label="Email"><Mail size={18}/></a></div>
 </div></footer>
}
