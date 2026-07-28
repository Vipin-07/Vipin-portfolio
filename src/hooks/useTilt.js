import { useEffect, useRef } from 'react'

// Attach to a card ref: on desktop pointer devices, the card tilts subtly
// toward the cursor (perspective rotate), springing flat on leave.
// Same restraint as useMagnetic — one small 3D cue, not a gimmick per card.
export function useTilt(strength = 6) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const fine = window.matchMedia('(pointer: fine)').matches
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!fine || reduced) return

    const onMove = (e) => {
      const r = el.getBoundingClientRect()
      const px = (e.clientX - r.left) / r.width - 0.5
      const py = (e.clientY - r.top) / r.height - 0.5
      el.style.transform = `perspective(800px) rotateX(${-py * strength}deg) rotateY(${px * strength}deg) translateY(-2px)`
    }
    const onLeave = () => {
      el.style.transform = 'perspective(800px) rotateX(0) rotateY(0) translateY(0)'
    }

    el.addEventListener('mousemove', onMove)
    el.addEventListener('mouseleave', onLeave)
    return () => {
      el.removeEventListener('mousemove', onMove)
      el.removeEventListener('mouseleave', onLeave)
    }
  }, [strength])

  return ref
}
