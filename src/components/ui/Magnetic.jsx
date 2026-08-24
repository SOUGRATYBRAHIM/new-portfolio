import { useRef } from 'react'
import { motion, useMotionValue, useSpring } from 'motion/react'
import { usePointerFine, usePrefersReducedMotion } from '../../lib/hooks'

/**
 * Magnetic wrapper — the child drifts toward the cursor while hovered,
 * then springs back. Disabled on touch / reduced-motion (renders inert).
 */
export default function Magnetic({ children, strength = 0.4, className = '' }) {
  const ref = useRef(null)
  const fine = usePointerFine()
  const reduce = usePrefersReducedMotion()

  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 220, damping: 18, mass: 0.35 })
  const sy = useSpring(y, { stiffness: 220, damping: 18, mass: 0.35 })

  const enabled = fine && !reduce

  const onMove = (e) => {
    if (!enabled || !ref.current) return
    const r = ref.current.getBoundingClientRect()
    x.set((e.clientX - (r.left + r.width / 2)) * strength)
    y.set((e.clientY - (r.top + r.height / 2)) * strength)
  }
  const reset = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={reset}
      style={enabled ? { x: sx, y: sy } : undefined}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.div>
  )
}
