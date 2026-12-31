import { useState } from 'react'
import { motion } from 'framer-motion'
import { Monitor, ShieldCheck, Server, Database, ChevronRight, LockKeyhole } from 'lucide-react'
const stages=[
 {title:'Client interface',tech:'React',icon:Monitor,description:'Separate student, faculty and administration workspaces collect inputs and display permitted academic information.'},
 {title:'Access layer',tech:'HTTPS · authorization',icon:ShieldCheck,description:'Identity and role checks protect server-side routes. A user can only perform actions permitted by the configured role.'},
 {title:'Application logic',tech:'Java · Spring Boot',icon:Server,description:'The backend validates academic submissions and manages attendance, assignments, results, fee records and HOD gate-pass decisions.'},
 {title:'Persistence',tech:'PostgreSQL',icon:Database,description:'Academic records are stored centrally on the server and are not embedded in this portfolio. No database connection is made by this preview.'},
]
export default function ERPArchitecture(){
 const [selected,setSelected]=useState(0)
 const stage=stages[selected]
 return <div className="erp-architecture">
  <div className="architecture-head"><span><LockKeyhole size={15}/> ENGINEERING WALKTHROUGH</span><strong>From a request to a protected record.</strong></div>
  <div className="architecture-track" aria-label="Explore each architecture layer">
    {stages.map((s,i)=><div key={s.title} className="architecture-step"><button aria-pressed={i===selected} onClick={()=>setSelected(i)}><s.icon size={23}/><strong>{s.title}</strong><small>{s.tech}</small></button>{i<stages.length-1&&<ChevronRight aria-hidden="true" size={17}/>}</div>)}
  </div>
  <motion.div key={stage.title} initial={{opacity:0,y:5}} animate={{opacity:1,y:0}} className="architecture-detail"><strong>{stage.title}</strong><p>{stage.description}</p></motion.div>
 </div>
}
