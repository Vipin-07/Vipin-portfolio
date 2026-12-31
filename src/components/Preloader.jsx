import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

export default function Preloader() {
  const [show,setShow]=useState(()=>typeof window!=='undefined'&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches&&!window.sessionStorage.getItem('cinematic-intro-seen')&&!window.location.hash)
  const dismiss=()=>{setShow(false);window.sessionStorage.setItem('cinematic-intro-seen','1')}
  useEffect(()=>{
    if(!show)return
    const timer=setTimeout(dismiss,1150)
    const key=e=>{if(e.key==='Escape')dismiss()}
    window.addEventListener('keydown',key)
    return()=>{clearTimeout(timer);window.removeEventListener('keydown',key)}
  },[show])
  return <AnimatePresence>{show&&<motion.div className="cinematic-intro" initial={{opacity:1}} exit={{opacity:0,clipPath:'inset(0 0 100% 0)'}} transition={{duration:.65,ease:[.76,0,.24,1]}}>
    <div className="intro-center">
      <motion.div className="intro-monogram" initial={{opacity:0,scale:.85,filter:'blur(10px)'}} animate={{opacity:1,scale:1,filter:'blur(0px)'}} transition={{duration:.55}}>VB<span>.</span></motion.div>
      <motion.div className="intro-line" initial={{scaleX:0}} animate={{scaleX:1}} transition={{duration:.65,delay:.18}}/>
      <motion.p initial={{opacity:0,y:6}} animate={{opacity:1,y:0}} transition={{duration:.4,delay:.35}}>VIPIN BHARDWAJ <span>·</span> DIGITAL PORTFOLIO</motion.p>
    </div>
    <button type="button" onClick={dismiss} className="intro-skip">Skip intro <span>↗</span></button>
  </motion.div>}</AnimatePresence>
}
