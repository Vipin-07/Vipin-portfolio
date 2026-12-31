import { useEffect, useRef } from 'react'

// A real perspective-projected 3D scene drawn on a lightweight 2D canvas.
// It pauses offscreen, caps pixel density, and renders a still when motion is reduced.
export default function OrbitScene() {
  const ref = useRef(null)
  useEffect(() => {
    const canvas = ref.current, ctx = canvas.getContext('2d')
    if (!ctx) return
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    let w = 0, h = 0, frame = 0, visible = true, time = .5
    let tx = 0, ty = 0, mx = 0, my = 0, prev = 0
    const tau = Math.PI * 2
    const points = Array.from({length: 220}, (_, i) => {
      const y = 1 - 2 * (i + .5) / 220, r = Math.sqrt(1-y*y), a = i * Math.PI * (3-Math.sqrt(5))
      return [r*Math.cos(a), y, r*Math.sin(a)]
    })
    const rings = [0.32, 1.12, 2.2].map((angle, j) => Array.from({length: 97}, (_, i) => {
      const a = i / 96 * tau
      const x = Math.cos(a)*(1.3+j*.13), z = Math.sin(a)*(1.3+j*.13)
      return [x, z*Math.sin(angle), z*Math.cos(angle)]
    }))
    function draw(now = 0) {
      if (!w || !h) return
      const elapsed = prev ? Math.min(50, now-prev) : 16
      prev = now
      if (!media.matches) time += elapsed * .00024
      mx += (tx-mx)*.07; my += (ty-my)*.07
      ctx.clearRect(0,0,w,h)
      const size = Math.min(w,h)*.30, cx=w*.5, cy=h*.48
      function project([x,y,z]) {
        const a=time+mx*.7, b=.25+my*.45
        const xx=x*Math.cos(a)+z*Math.sin(a), zz=-x*Math.sin(a)+z*Math.cos(a)
        const yy=y*Math.cos(b)-zz*Math.sin(b), depth=y*Math.sin(b)+zz*Math.cos(b)
        const f=3.8/(3.8-depth)
        return [cx+xx*size*f,cy+yy*size*f,depth,f]
      }
      const glow=ctx.createRadialGradient(cx,cy,0,cx,cy,size*1.65)
      glow.addColorStop(0,'rgba(40,206,205,.22)'); glow.addColorStop(.48,'rgba(58,96,235,.11)'); glow.addColorStop(1,'rgba(17,25,47,0)')
      ctx.fillStyle=glow; ctx.fillRect(0,0,w,h)
      const projected=points.map(project).sort((a,b)=>a[2]-b[2])
      rings.forEach((ring,j)=>{
        ctx.strokeStyle=['rgba(104,234,216,.48)','rgba(158,169,255,.45)','rgba(247,189,111,.42)'][j]
        ctx.lineWidth=1.1; ctx.beginPath()
        ring.forEach((p,i)=>{ const [x,y]=project(p); i?ctx.lineTo(x,y):ctx.moveTo(x,y) }); ctx.stroke()
        const [x,y]=project(ring[Math.floor((time*22+j*29)%96)])
        ctx.fillStyle=['#9cfce5','#a1afff','#ffcb82'][j]; ctx.beginPath();ctx.arc(x,y,4,0,tau);ctx.fill()
      })
      for(let i=0;i<projected.length;i++){
        const [x,y,z,f]=projected[i]
        for(let j=i+1;j<projected.length;j++){
          const q=projected[j], d=Math.hypot(x-q[0],y-q[1])
          if(d<size*.21 && Math.abs(z-q[2])<.28){
            ctx.strokeStyle='rgba(111,224,218,'+(.11+.08*(z+1))+')';ctx.lineWidth=.65
            ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(q[0],q[1]);ctx.stroke()
          }
        }
        ctx.fillStyle=z>.28?'#a2ffee':'rgba(129,188,242,'+(.30+.24*(z+1))+')'
        ctx.beginPath();ctx.arc(x,y,1.25*f,0,tau);ctx.fill()
      }
      frame=0
      if (visible && !media.matches && !document.hidden) frame=requestAnimationFrame(draw)
    }
    const start=()=>{if(!frame && visible && !document.hidden) {prev=0;frame=requestAnimationFrame(draw)}}
    const stop=()=>{cancelAnimationFrame(frame);frame=0;prev=0}
    const resize=()=>{const r=canvas.getBoundingClientRect(), d=Math.min(devicePixelRatio||1,1.75);w=r.width;h=r.height;canvas.width=Math.round(w*d);canvas.height=Math.round(h*d);ctx.setTransform(d,0,0,d,0,0);stop();start()}
    const ro=new ResizeObserver(resize);ro.observe(canvas)
    const io=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;visible?start():stop()});io.observe(canvas)
    const move=e=>{const r=canvas.getBoundingClientRect();tx=(e.clientX-r.left)/r.width-.5;ty=(e.clientY-r.top)/r.height-.5}
    const leave=()=>{tx=0;ty=0}
    const change=()=>{stop();start()}
    canvas.addEventListener('pointermove',move);canvas.addEventListener('pointerleave',leave)
    media.addEventListener('change',change);document.addEventListener('visibilitychange',change)
    resize()
    return ()=>{stop();ro.disconnect();io.disconnect();canvas.removeEventListener('pointermove',move);canvas.removeEventListener('pointerleave',leave);media.removeEventListener('change',change);document.removeEventListener('visibilitychange',change)}
  }, [])
  return <div className="orbit-shell" aria-hidden="true">
    <div className="orbit-top"><span><i/> SYSTEMS IN MOTION</span><span>VB / 01</span></div>
    <div className="orbit-halo" />
    <canvas ref={ref} className="orbit-canvas" />
    <div className="orbit-chip chip-one">✳ &nbsp; AI / ML</div>
    <div className="orbit-chip chip-two">◈ &nbsp; Full-stack</div>
    <div className="orbit-chip chip-three">▥ &nbsp; Data systems</div>
    <div className="orbit-bottom"><span>DATA → INTELLIGENCE → PRODUCT</span><span>2024–28</span></div>
  </div>
}
