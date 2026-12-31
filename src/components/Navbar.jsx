import { useEffect, useState } from 'react'
import { Menu, X, Download } from 'lucide-react'
import { profile } from '../data/portfolioData.js'
import { asset } from '../lib/asset.js'
import ThemeToggle from './ThemeToggle.jsx'

const links=[['#projects','Projects'],['#about','About'],['#skills','Skills'],['#experience','Experience'],['#contact','Contact']]
export default function Navbar(){
 const [open,setOpen]=useState(false)
 const [active,setActive]=useState('')
 useEffect(()=>{
   const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)setActive('#'+e.target.id)}),{rootMargin:'-30% 0px -55% 0px'})
   for(const [id] of links){const el=document.querySelector(id);if(el)observer.observe(el)}
   return()=>observer.disconnect()
 },[])
 useEffect(()=>{const key=e=>{if(e.key==='Escape')setOpen(false)};window.addEventListener('keydown',key);return()=>window.removeEventListener('keydown',key)},[])
 return <header className="professional-nav">
  <nav className="max-w-wrap mx-auto px-6 md:px-8 professional-nav-inner" aria-label="Main navigation">
    <a href="#home" className="professional-brand" onClick={()=>setOpen(false)}>Vipin Bhardwaj</a>
    <div className="professional-nav-links">{links.map(([href,label])=><a key={href} href={href} aria-current={active===href?'location':undefined}>{label}</a>)}</div>
    <div className="professional-nav-actions">
      <ThemeToggle/>
      <a href={asset(profile.resume)} target="_blank" rel="noreferrer" className="nav-resume"><Download size={15}/> Résumé</a>
      <button type="button" className="nav-menu-button" onClick={()=>setOpen(!open)} aria-label="Toggle menu" aria-expanded={open}>{open?<X size={22}/>:<Menu size={22}/>}</button>
    </div>
  </nav>
  {open&&<div className="professional-mobile-menu">{links.map(([href,label])=><a key={href} href={href} onClick={()=>setOpen(false)}>{label}</a>)}<a href={asset(profile.resume)} target="_blank" rel="noreferrer"><Download size={15}/> Download résumé</a></div>}
 </header>
}
