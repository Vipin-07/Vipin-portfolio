import { motion } from 'framer-motion'

// Soft, slow-moving gradient orbs sitting behind the whole page. Fixed and
// pointer-events-none so it never interferes with content; respects
// prefers-reduced-motion via the global CSS override in index.css.
export default function GradientOrbs() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      <motion.div
        className="absolute w-[520px] h-[520px] rounded-full blur-[110px] opacity-[0.16]"
        style={{ background: 'radial-gradient(circle, #1F8A85, transparent 70%)', top: '-8%', left: '-6%' }}
        animate={{ x: [0, 40, 0], y: [0, 30, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute w-[600px] h-[600px] rounded-full blur-[130px] opacity-[0.14]"
        style={{ background: 'radial-gradient(circle, #E8A33D, transparent 70%)', top: '10%', right: '-10%' }}
        animate={{ x: [0, -30, 0], y: [0, 40, 0] }}
        transition={{ duration: 26, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute w-[460px] h-[460px] rounded-full blur-[110px] opacity-[0.12]"
        style={{ background: 'radial-gradient(circle, #D9614F, transparent 70%)', bottom: '-10%', left: '20%' }}
        animate={{ x: [0, 25, 0], y: [0, -25, 0] }}
        transition={{ duration: 24, repeat: Infinity, ease: 'easeInOut' }}
      />
    </div>
  )
}
