import { useState } from 'react'
import ERPArchitecture from './ERPArchitecture.jsx'
import { motion } from 'framer-motion'
import { GraduationCap, Users, ShieldCheck, CalendarCheck, BookOpen, ClipboardList, LockKeyhole, Database, ArrowRight, Server, LayoutDashboard, DoorOpen, Wallet, FileCheck, Mail } from 'lucide-react'

const roles = [
  { name:'Student', icon:GraduationCap, title:'A single academic workspace', description:'View your own academic information and submit requests.', modules:[['Attendance',CalendarCheck],['Assignments',ClipboardList],['Results',FileCheck],['Study resources',BookOpen],['Fee records',Wallet],['Gate pass',DoorOpen]] },
  { name:'Faculty', icon:Users, title:'Teaching and course management', description:'Manage coursework and academic records for assigned classes.', modules:[['Course allocations',BookOpen],['Mark attendance',CalendarCheck],['Publish assignments',ClipboardList],['Publish results',FileCheck],['Study resources',Database],['HOD gate-pass review',DoorOpen]] },
  { name:'Administration', icon:ShieldCheck, title:'Role-based academic operations', description:'Manage accounts, academics and administrative workflows.', modules:[['Account management',Users],['Course approval',BookOpen],['Academic records',Database],['Fee records',Wallet],['Results',FileCheck],['Administration',LayoutDashboard]] }
]
export default function CampusERP(){
  const [selected,setSelected]=useState(0)
  const role=roles[selected]
  return <motion.article id="campus-erp" className="erp-feature" initial={{opacity:0,y:18}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.12}} transition={{duration:.55}}>
    <div className="erp-copy">
      <div className="erp-label"><span/> FEATURED PROJECT · 01</div>
      <h3>Campus ERP<span>Academic management, reimagined.</span></h3>
      <p>A personal full-stack academic-management project built for evaluation at Sanskaram University. It brings student, faculty and administration workflows into one role-based portal.</p>
      <div className="erp-points">
        <div><ShieldCheck/><span><strong>Role-based access</strong><small>Authenticated, server-side authorization</small></span></div>
        <div><DoorOpen/><span><strong>HOD gate-pass workflow</strong><small>Request → approve or deny → status</small></span></div>
        <div><Server/><span><strong>Cloud deployment</strong><small>Spring Boot API, React UI, PostgreSQL</small></span></div>
      </div>
      <div className="erp-stack">{['Java','Spring Boot','React','PostgreSQL','Docker','HTTPS'].map(t=><span key={t}>{t}</span>)}</div>
      <a href="#contact" className="erp-contact"><Mail size={16}/> Request a project walkthrough <ArrowRight size={16}/></a>
      <p className="erp-private"><LockKeyhole size={15}/> Private repository · No public access to university records. Evaluation project, not an official university release.</p>
    </div>
    <div className="erp-preview">
      <div className="erp-window">
        <div className="erp-window-top"><div className="erp-dots"><i/><i/><i/></div><span>Campus ERP / workflow preview</span><LockKeyhole size={13}/></div>
        <div className="erp-preview-content">
          <div className="erp-preview-eyebrow">INTERACTIVE CONCEPT · NO LIVE DATA</div>
          <div className="erp-role-switch" aria-label="Select ERP workspace">
            {roles.map((item,i)=><button key={item.name} type="button" aria-pressed={selected===i} onClick={()=>setSelected(i)}><item.icon size={16}/>{item.name}</button>)}
          </div>
          <motion.div key={role.name} initial={{opacity:0,y:7}} animate={{opacity:1,y:0}} transition={{duration:.24}}>
            <h4>{role.title}</h4><p>{role.description}</p>
            <div className="erp-module-grid">{role.modules.map(([name,Icon])=><div key={name}><Icon size={19}/><span>{name}</span></div>)}</div>
          </motion.div>
          <div className="erp-flow"><span>React UI</span><ArrowRight size={15}/><span>Secure API</span><ArrowRight size={15}/><span>PostgreSQL</span></div>
        </div>
      </div>
      <div className="erp-depth-layer"/>
    </div>
    <ERPArchitecture />
  </motion.article>
}
