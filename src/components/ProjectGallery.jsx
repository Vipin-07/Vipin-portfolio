import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight, ExternalLink, FileSearch, LayoutGrid, Code2, BrainCircuit, BarChart3 } from 'lucide-react'
import { projects } from '../data/portfolioData.js'
import { asset } from '../lib/asset.js'


const filters = [
  {name:'All projects', icon:LayoutGrid, ids:projects.map(p=>p.id)},
  {name:'Full-stack', icon:Code2, ids:['algoverse']},
  {name:'AI / ML', icon:BrainCircuit, ids:['aria','cnn']},
  {name:'Data analytics', icon:BarChart3, ids:['sales']}
]
const colors={algoverse:'mint',aria:'lilac',sales:'gold',cnn:'blue'}
export default function ProjectGallery({ onCaseStudy }) {
 const [filter,setFilter]=useState(0)
 const visible=projects.filter(p=>filters[filter].ids.includes(p.id))
 return <div className="work-bento" aria-label="Project showcase">
  <div className="work-bento-heading"><div><div className="section-eyebrow">PUBLIC PROJECTS</div><h3>More projects</h3><p>Explore the technologies, case studies and repositories.</p></div>
   <div className="work-filter" aria-label="Filter projects">{filters.map(({name,icon:Icon},i)=><button key={name} aria-pressed={filter===i} onClick={()=>setFilter(i)}><Icon size={15}/>{name}</button>)}</div>
  </div>
  <div className={'work-bento-grid '+(visible.length===1?'single':'')} aria-live="polite">
   <AnimatePresence initial={false} mode="sync">
    {visible.map(p=><motion.div key={p.id} initial={{opacity:0,y:5}} animate={{opacity:1,y:0}} exit={{opacity:0}} transition={{duration:.25}} className="work-bento-item">
     <article className={`work-card ${colors[p.id]}`}>
      <div className="work-card-head"><span className="work-card-type">{p.flag}</span><span className="work-card-metric">{p.metric.value} <small>{p.metric.label}</small></span></div>
      <button className="work-art" onClick={()=>onCaseStudy(p)} aria-label={'Open '+p.title+' case study'}><img src={asset(p.image)} alt={p.title+' illustrative interface'}/><span><FileSearch size={14}/> Explore case study</span></button>
      <div className="work-card-content">
       <h4>{p.title}</h4><p className="work-tagline">{p.subtitle}</p><p>{p.description}</p>
       <div className="work-card-tags">{p.tags.map(t=><span key={t}>{t}</span>)}</div>
       <div className="work-card-actions">
        <button onClick={()=>onCaseStudy(p)} aria-label={'Case study for '+p.title}>Case study <FileSearch size={15}/></button>
        <a href={p.repoUrl} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={15}/></a>
        {p.liveUrl&&<a href={p.liveUrl} target="_blank" rel="noreferrer">Live demo <ExternalLink size={15}/></a>}
       </div>
      </div>
     </article>
    </motion.div>)}
   </AnimatePresence>
  </div>
 </div>
}
