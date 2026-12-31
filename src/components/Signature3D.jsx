import { useEffect, useRef, useState } from 'react'

export default function Signature3D() {
  const mount = useRef(null)
  const [ready, setReady] = useState(false)
  useEffect(() => {
    let cancelled = false, cleanup = () => {}
    const el = mount.current
    if (!el) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    async function init() {
      let renderer, scene
      const geometries = [], materials = [], textures = []
      try {
        // Avoid loading the full WebGL engine on a browser without hardware support.
        const probe = document.createElement('canvas');
        const test = probe.getContext('webgl2', { failIfMajorPerformanceCaveat: false });
        if (!test) return;
        test.getExtension('WEBGL_lose_context')?.loseContext();
        const T = await import('three')
        if (cancelled) return
        renderer = new T.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' })
        renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.6))
        renderer.setClearColor(0x000000, 0)
        renderer.toneMapping = T.ACESFilmicToneMapping
        renderer.toneMappingExposure = 1.16
        renderer.outputColorSpace = T.SRGBColorSpace
        el.appendChild(renderer.domElement)
        renderer.domElement.setAttribute('aria-hidden','true')
        renderer.domElement.className='signature-canvas'
        scene = new T.Scene()
        const camera = new T.PerspectiveCamera(39, 1, .1, 100)
        camera.position.set(0, .1, 9.8)
        camera.lookAt(0,0,0)
        const group = new T.Group()
        scene.add(group)
        // Original vector letterforms, extruded and bevelled into a solid sculpture.
        const v = new T.Shape()
        v.moveTo(-2.35,1.22);v.lineTo(-1.65,1.22);v.lineTo(-.99,-.55)
        v.lineTo(-.34,1.22);v.lineTo(.34,1.22);v.lineTo(-.70,-1.22)
        v.lineTo(-1.29,-1.22);v.closePath()
        const b = new T.Shape()
        b.moveTo(.49,-1.22);b.lineTo(.49,1.22);b.lineTo(1.46,1.22)
        b.bezierCurveTo(2.12,1.22,2.42,.91,2.42,.55)
        b.bezierCurveTo(2.42,.24,2.22,.08,2.04,.02)
        b.bezierCurveTo(2.35,-.08,2.55,-.27,2.55,-.59)
        b.bezierCurveTo(2.55,-.99,2.20,-1.22,1.54,-1.22)
        b.lineTo(.49,-1.22);b.closePath()
        const hole1 = new T.Path()
        hole1.moveTo(1.15,.70);hole1.lineTo(1.49,.70);hole1.bezierCurveTo(1.72,.70,1.80,.60,1.80,.47);hole1.bezierCurveTo(1.80,.34,1.69,.25,1.48,.25);hole1.lineTo(1.15,.25);hole1.closePath()
        const hole2 = new T.Path()
        hole2.moveTo(1.15,-.22);hole2.lineTo(1.54,-.22);hole2.bezierCurveTo(1.79,-.22,1.91,-.32,1.91,-.47);hole2.bezierCurveTo(1.91,-.64,1.76,-.72,1.54,-.72);hole2.lineTo(1.15,-.72);hole2.closePath()
        b.holes.push(hole1,hole2)
        // Procedural studio light panels: no downloaded model or external texture.
        const envCanvas = document.createElement('canvas')
        envCanvas.width=512;envCanvas.height=256
        const c=envCanvas.getContext('2d')
        c.fillStyle='#15223c';c.fillRect(0,0,512,256)
        const g=c.createLinearGradient(0,0,0,256)
        g.addColorStop(0,'#9fbbdd');g.addColorStop(.35,'#455570');g.addColorStop(.7,'#10162b');g.addColorStop(1,'#080a15')
        c.fillStyle=g;c.fillRect(0,0,512,256)
        c.fillStyle='#e6efff';c.fillRect(39,35,90,91)
        c.fillStyle='#ffe3bb';c.fillRect(278,50,65,140)
        c.fillStyle='#9ab4ff';c.fillRect(417,26,45,130)
        const env = new T.CanvasTexture(envCanvas)
        env.colorSpace=T.SRGBColorSpace;env.mapping=T.EquirectangularReflectionMapping
        scene.environment=env;textures.push(env)
        const face = new T.MeshStandardMaterial({color:0xc7daed,metalness:.74,roughness:.23,envMapIntensity:1.45})
        const side = new T.MeshStandardMaterial({color:0x89b4e0,metalness:.83,roughness:.28,envMapIntensity:1.5})
        materials.push(face,side)
        for (const shape of [v,b]){
          const geometry=new T.ExtrudeGeometry(shape,{depth:.40,bevelEnabled:true,bevelThickness:.07,bevelSize:.065,bevelSegments:4,curveSegments:18})
          geometry.translate(-.06,0,-.2)
          geometries.push(geometry)
          group.add(new T.Mesh(geometry,[face,side]))
        }
        const ornament = new T.Group()
        scene.add(ornament)
        const ringMaterial = new T.MeshStandardMaterial({ color:0xe8c994,metalness:.73,roughness:.35,transparent:true,opacity:.68,envMapIntensity:1.5 })
        const coolRing = new T.MeshStandardMaterial({color:0x98bfe9,metalness:.5,roughness:.46,transparent:true,opacity:.32})
        materials.push(ringMaterial,coolRing)
        for(let j=0;j<2;j++){
          const geometry=new T.TorusGeometry(j?3.08:2.95,j?.01:.018,8,120)
          geometries.push(geometry)
          const ring=new T.Mesh(geometry,j?coolRing:ringMaterial)
          ring.rotation.set(j?.98:.18,j?.1:.46,j?.12:-.36)
          ornament.add(ring)
        }
        const dotMat=new T.MeshStandardMaterial({color:0xffe0ac,emissive:0xd9ab61,emissiveIntensity:.65,roughness:.25,metalness:.4})
        materials.push(dotMat)
        const dotGeo=new T.SphereGeometry(.051,14,12);geometries.push(dotGeo)
        for(let j=0;j<12;j++){
          const angle=(j/12)*Math.PI*2
          const dot = new T.Mesh(dotGeo,dotMat)
          dot.position.set(Math.cos(angle)*3.1,Math.sin(angle)*3.1,-.5)
          dot.scale.setScalar(j%3===0?1.0:.55);ornament.add(dot)
        }
        scene.add(new T.AmbientLight(0xbdd4ff,.67))
        const key=new T.DirectionalLight(0xe6efff,3.6);key.position.set(-4,5,6);scene.add(key)
        const rim=new T.DirectionalLight(0xffc788,3.2);rim.position.set(5,1,-3);scene.add(rim)
        const fill=new T.DirectionalLight(0x8aa9ff,1.9);fill.position.set(-4,-3,3);scene.add(fill)
        let raf=0, visible=true, time=0, prev=0, mx=0,my=0,tx=0,ty=0
        function draw(now=0){
          raf=0
          if(cancelled||!visible||document.hidden)return
          const dt=prev?Math.min(40,now-prev):16;prev=now
          if(!reduced.matches)time+=dt/1000
          mx+=(tx-mx)*.065;my+=(ty-my)*.065
          group.rotation.y=-.24+Math.sin(time*.62)*.19+mx*.62
          group.rotation.x=.08+Math.cos(time*.53)*.075+my*.35
          group.rotation.z=-.035+Math.sin(time*.45)*.026
          group.position.y=Math.sin(time*.85)*.095
          ornament.rotation.z=time*.055
          ornament.rotation.x=.1+Math.sin(time*.3)*.13
          renderer.render(scene,camera)
          if(!reduced.matches)raf=requestAnimationFrame(draw)
        }
        const stop=()=>{cancelAnimationFrame(raf);raf=0;prev=0}
        const start=()=>{if(!raf&&visible&&!document.hidden&&!cancelled)raf=requestAnimationFrame(draw)}
        const resize=()=>{const r=el.getBoundingClientRect();if(!r.width||!r.height)return;renderer.setSize(r.width,r.height);camera.aspect=r.width/r.height;camera.position.z=camera.aspect<.88?11.4:9.8;camera.updateProjectionMatrix();stop();start()}
        const ro=new ResizeObserver(resize);ro.observe(el)
        const io=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;visible?start():stop()});io.observe(el)
        const onMove=e=>{if(reduced.matches)return;const r=el.getBoundingClientRect();tx=(e.clientX-r.left)/r.width-.5;ty=(e.clientY-r.top)/r.height-.5}
        const onLeave=()=>{tx=ty=0}
        const change=()=>{stop();start()}
        const onLost=e=>{e.preventDefault();stop();setReady(false)}
        renderer.domElement.addEventListener('webglcontextlost',onLost);renderer.domElement.addEventListener('webglcontextrestored',()=>{setReady(true);resize()})
        el.addEventListener('pointermove',onMove);el.addEventListener('pointerleave',onLeave)
        reduced.addEventListener('change',change);document.addEventListener('visibilitychange',change)
        cleanup=()=>{stop();ro.disconnect();io.disconnect();el.removeEventListener('pointermove',onMove);el.removeEventListener('pointerleave',onLeave);reduced.removeEventListener('change',change);document.removeEventListener('visibilitychange',change);geometries.forEach(g=>g.dispose());materials.forEach(m=>m.dispose());textures.forEach(t=>t.dispose());renderer.dispose();renderer.domElement.remove()}
        resize();setReady(true)
      }catch(error){
        renderer?.dispose();renderer?.domElement?.remove()
        geometries.forEach(g=>g.dispose());materials.forEach(m=>m.dispose());textures.forEach(t=>t.dispose())
        if(!cancelled)setReady(false)
      }
    }
    init()
    return()=>{cancelled=true;cleanup()}
  },[])
  const move = e => {
    if(window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const r=e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--signature-rx', ((e.clientY-r.top)/r.height-.5)*-28+'deg')
    e.currentTarget.style.setProperty('--signature-ry', ((e.clientX-r.left)/r.width-.5)*34+'deg')
  }
  const leave=e=>{e.currentTarget.style.removeProperty('--signature-rx');e.currentTarget.style.removeProperty('--signature-ry')}
  return <div className="signature-stage" aria-hidden="true" onPointerMove={move} onPointerLeave={leave}>
    <div className="signature-light"/>
    <div className="signature-fallback" style={{opacity:ready?0:1}}><div className="signature-css-float"><div className="signature-css-object">{Array.from({length:18},(_,i)=><span key={i} className="signature-depth" style={{transform:'translateZ('+(-i*1.8)+'px)',color:'hsl(215 35% '+(43-i*.8)+'%)'}}>VB</span>)}<span className="signature-metal-face">VB</span></div></div><div className="signature-css-spark spark-a"/><div className="signature-css-spark spark-b"/></div>
    <div ref={mount} className={`signature-render ${ready?'is-ready':''}`}/>
    <div className="signature-note"><span>01 · PERSONAL SIGNATURE</span><span>{ready ? 'REALTIME WEBGL / 3D' : 'CURSOR RESPONSIVE / CSS 3D'}</span></div>
  </div>
}
