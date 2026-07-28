import { useEffect, useRef, useState } from 'react'

export default function CursorGlow() {
  const glowRef = useRef(null)
  const dotRef = useRef(null)
  const [enabled, setEnabled] = useState(false)

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    setEnabled(fine && !reduced)
  }, [])

  useEffect(() => {
    if (!enabled) return
    const glow = glowRef.current
    const dot = dotRef.current

    const onMove = (e) => {
      glow.style.opacity = '1'
      glow.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`
      dot.style.opacity = '1'
      dot.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`
    }
    const onLeave = () => {
      glow.style.opacity = '0'
      dot.style.opacity = '0'
    }
    const onOver = (e) => {
      const interactive = e.target.closest('a, button, input, [role="button"]')
      dot.classList.toggle('hovering', Boolean(interactive))
    }

    window.addEventListener('mousemove', onMove)
    window.addEventListener('mouseover', onOver)
    document.addEventListener('mouseleave', onLeave)
    return () => {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseover', onOver)
      document.removeEventListener('mouseleave', onLeave)
    }
  }, [enabled])

  if (!enabled) return null

  return (
    <>
      <div
        ref={glowRef}
        className="fixed top-0 left-0 w-[380px] h-[380px] -translate-x-1/2 -translate-y-1/2 rounded-full pointer-events-none z-[5] opacity-0 transition-opacity duration-300"
        style={{ background: 'radial-gradient(circle, rgb(var(--c-teal) / 0.07) 0%, transparent 70%)' }}
      />
      <div ref={dotRef} className="cursor-dot" />
    </>
  )
}
