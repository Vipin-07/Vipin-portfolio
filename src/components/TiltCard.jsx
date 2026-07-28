import { motion } from 'framer-motion'
import { useTilt } from '../hooks/useTilt.js'

// Wraps a single card in a tilt-aware motion element. Exists so cards
// rendered inside .map() can each own a useTilt() instance without
// breaking the rules of hooks (the hook lives in this component, not in
// the loop callback itself).
export default function TiltCard({ as = 'div', strength = 6, className = '', children, ...rest }) {
  const ref = useTilt(strength)
  const MotionTag = motion[as] || motion.div
  return (
    <MotionTag ref={ref} className={className} {...rest}>
      {children}
    </MotionTag>
  )
}
