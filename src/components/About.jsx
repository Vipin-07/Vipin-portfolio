import { GraduationCap, MapPin } from 'lucide-react'
import { profile } from '../data/portfolioData.js'
import Kicker from './Kicker.jsx'

export default function About(){
 return <section id="about" className="section-standard">
   <div className="max-w-wrap mx-auto px-6 md:px-8">
    <Kicker>About me</Kicker><h2 className="section-heading">Curiosity, learning and practical engineering.</h2>
    <div className="about-layout">
      <div className="about-copy">
        <p>I’m a B.Tech Computer Science Engineering (Artificial Intelligence) student at Sanskaram University. I enjoy building software that solves practical problems and learning how data and AI can improve everyday systems.</p>
        <p>My work includes Campus ERP, a role-based academic management project; AlgoVerse, an interactive platform for learning algorithms; a bilingual AI voice assistant; a reproducible analytics workflow; and a computer vision experiment.</p>
        <p>I have completed internship programmes in web development, data analytics and AI. I’m looking for opportunities to contribute to a team, improve my engineering skills and build reliable products.</p>
      </div>
      <aside className="about-education">
        <div><GraduationCap size={22}/><span><strong>{profile.university}</strong><small>{profile.degree}</small><small>{profile.eduYears}</small></span></div>
        <div><MapPin size={21}/><span><strong>Based in India</strong><small>Open to relevant technical internships and collaboration.</small></span></div>
      </aside>
    </div>
   </div>
 </section>
}
