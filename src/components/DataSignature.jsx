import { motion } from 'framer-motion'
import { useMemo } from 'react'

// A deliberate signature element (not decoration): scattered "raw data" points
// resolve into a smooth trend line + regression band, animated once on load.
// This is a literal illustration of the tagline "turning raw datasets into decisions."
export default function DataSignature() {
  const points = useMemo(() => {
    const seeded = [
      [20, 210], [55, 160], [40, 240], [90, 130], [110, 200],
      [140, 110], [160, 175], [190, 95], [210, 150], [235, 80],
      [260, 130], [285, 60], [310, 105], [335, 45], [360, 90],
    ]
    return seeded
  }, [])

  const trendD = 'M20,205 C90,175 140,150 190,120 C240,90 300,70 360,50'

  return (
    <div className="relative w-full aspect-[4/3] max-w-[420px]">
      <svg viewBox="0 0 380 260" className="w-full h-full" role="img" aria-label="Illustration of raw data points resolving into a trend line">
        {/* graph axes */}
        <line x1="18" y1="10" x2="18" y2="240" stroke="#DDE3E1" strokeWidth="1.5" />
        <line x1="18" y1="240" x2="370" y2="240" stroke="#DDE3E1" strokeWidth="1.5" />

        {/* confidence band around the trend */}
        <motion.path
          d="M20,225 C90,195 140,170 190,140 C240,110 300,90 360,70 L360,30 C300,50 240,70 190,100 C140,130 90,155 20,185 Z"
          fill="#1F8A85"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.08 }}
          transition={{ delay: 1.1, duration: 0.8 }}
        />

        {/* raw scattered points, fade in first */}
        {points.map(([x, y], i) => (
          <motion.circle
            key={i}
            cx={x}
            cy={y}
            r={4}
            fill="#D9614F"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 0.85, scale: 1 }}
            transition={{ delay: 0.03 * i, duration: 0.35, ease: 'easeOut' }}
          />
        ))}

        {/* the trend line resolves after the points settle */}
        <motion.path
          d={trendD}
          fill="none"
          stroke="#12203D"
          strokeWidth="3"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ delay: 0.75, duration: 1.1, ease: 'easeInOut' }}
        />
        <motion.circle
          cx={360}
          cy={50}
          r={5.5}
          fill="#E8A33D"
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.8, duration: 0.4 }}
        />
      </svg>
      <div className="absolute -bottom-2 left-4 font-mono text-[11px] text-inkdim">
        raw signal → fitted trend
      </div>
    </div>
  )
}
