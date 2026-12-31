import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

export default function Preloader() {
  const [show, setShow] = useState(false)
  const [reduced, setReduced] = useState(false)

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    setReduced(reducedMotion)
    if (reducedMotion) return // skip entirely — no timed sequence to sit through

    const seen = window.sessionStorage.getItem('intro-seen')
    if (seen) return

    setShow(true)
    const t = setTimeout(() => {
      setShow(false)
      window.sessionStorage.setItem('intro-seen', '1')
    }, 1400)
    return () => clearTimeout(t)
  }, [])

  if (reduced) return null

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
          className="fixed inset-0 z-[300] flex items-center justify-center bg-paper"
        >
          <div className="flex flex-col items-center gap-4">
            <svg width="140" height="70" viewBox="0 0 140 70" aria-hidden="true">
              {[[10, 50], [28, 32], [46, 45], [64, 20], [82, 38], [100, 14], [118, 26]].map(([x, y], i) => (
                <motion.circle
                  key={i}
                  cx={x}
                  cy={y}
                  r={3.5}
                  fill="rgb(var(--c-coral))"
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 0.9, scale: 1 }}
                  transition={{ delay: i * 0.05, duration: 0.3 }}
                />
              ))}
              <motion.path
                d="M10,48 C30,40 45,40 64,22 C82,32 100,16 118,24"
                fill="none"
                stroke="rgb(var(--c-navy))"
                strokeWidth="2.5"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ delay: 0.45, duration: 0.7, ease: 'easeInOut' }}
              />
            </svg>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 0.3 }}
              className="font-mono text-[12px] text-inkdim tracking-wide"
            >
              loading insight…
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
