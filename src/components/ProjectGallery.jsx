import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowLeft, ArrowRight, ArrowUpRight, ExternalLink, FileSearch } from 'lucide-react'
import { projects } from '../data/portfolioData.js'
import { asset } from '../lib/asset.js'
import TiltCard from './TiltCard.jsx'

export default function ProjectGallery({ onCaseStudy }) {
  const [selected,setSelected]=useState(0)
  const p=projects[selected]
  const step=(n)=>setSelected((i)=>(i+n+projects.length)%projects.length)
  return <div className="work-gallery" aria-label="Interactive project gallery">
    <div className="work-gallery-head"><div><div className="gallery-kicker">SELECTED PUBLIC WORK</div><h3>Explore the project studio.</h3></div>
      <div className="gallery-controls"><button onClick={()=>step(-1)} aria-label="Previous project"><ArrowLeft size={19}/></button><span>{String(selected+1).padStart(2,'0')} / {String(projects.length).padStart(2,'0')}</span><button onClick={()=>step(1)} aria-label="Next project"><ArrowRight size={19}/></button></div>
    </div>
    <div className="gallery-stage">
      <AnimatePresence mode="wait" initial={false}>
        <motion.div key={p.id} className="gallery-featured" initial={{opacity:0,y:15}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-8}} transition={{duration:.25}}>
          <div className="gallery-visual">
            <TiltCard strength={8} className="gallery-image"><img src={asset(p.image)} alt={p.title+' illustrative interface preview'} decoding="async"/><span>INTERFACE CONCEPT</span></TiltCard>
            <div className="gallery-visual-back" aria-hidden="true"/>
          </div>
          <div className="gallery-details">
            <span className="gallery-project-type">{p.flag}</span>
            <h4>{p.title}</h4><p className="gallery-subtitle">{p.subtitle}</p>
            <p>{p.description}</p>
            <ul>{p.highlights.map(h=><li key={h}>{h}</li>)}</ul>
            <div className="gallery-tags">{p.tags.map(t=><span key={t}>{t}</span>)}</div>
            <div className="gallery-action">
              <button onClick={()=>onCaseStudy(p)}><FileSearch size={17}/> Case study</button>
              <a href={p.repoUrl} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={15}/></a>
              {p.liveUrl&&<a href={p.liveUrl} target="_blank" rel="noreferrer">Live demo <ExternalLink size={15}/></a>}
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
    <div className="gallery-tabs" aria-label="Choose a project">
      {projects.map((item,i)=><button key={item.id} aria-pressed={i===selected} onClick={()=>setSelected(i)} className="gallery-tab">
        <img src={asset(item.image)} alt="" loading="lazy" decoding="async"/><span><small>{String(i+1).padStart(2,'0')}</small>{item.title}</span><ArrowUpRight size={15}/>
      </button>)}
    </div>
  </div>
}
