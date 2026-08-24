import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useMotionValue, useSpring } from 'motion/react'
import { usePointerFine, usePrefersReducedMotion } from '../../lib/hooks'

/**
 * Custom cursor for fine-pointer devices only.
 * - A small dot tracks the pointer 1:1; a ring lags with a spring.
 * - Ring grows + shows a label over elements with [data-cursor].
 * - mix-blend-difference keeps it visible on any background / theme.
 * Fully removed on touch devices and when reduced motion is requested.
 */
export default function Cursor() {
  const fine = usePointerFine()
  const reduce = usePrefersReducedMotion()
  const enabled = fine && !reduce

  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const ringX = useSpring(x, { stiffness: 350, damping: 30, mass: 0.5 })
  const ringY = useSpring(y, { stiffness: 350, damping: 30, mass: 0.5 })

  const [active, setActive] = useState(false)
  const [label, setLabel] = useState('')
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (!enabled) return
    document.body.classList.add('has-cursor')

    const move = (e) => {
      x.set(e.clientX)
      y.set(e.clientY)
      if (!visible) setVisible(true)
    }
    const over = (e) => {
      const t = e.target.closest?.('[data-cursor]')
      setActive(!!t)
      setLabel(t?.getAttribute('data-cursor-text') || '')
    }
    const leaveWindow = () => setVisible(false)

    window.addEventListener('pointermove', move, { passive: true })
    window.addEventListener('pointerover', over, { passive: true })
    document.addEventListener('pointerleave', leaveWindow)

    return () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerover', over)
      document.removeEventListener('pointerleave', leaveWindow)
      document.body.classList.remove('has-cursor')
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [enabled])

  if (!enabled) return null

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999] mix-blend-difference" aria-hidden>
      {/* Ring */}
      <motion.div
        style={{ x: ringX, y: ringY, opacity: visible ? 1 : 0 }}
        className="absolute left-0 top-0"
      >
        <motion.div
          animate={{ scale: active ? 2.6 : 1 }}
          transition={{ type: 'spring', stiffness: 300, damping: 22 }}
          className="grid -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-white"
          style={{ width: 40, height: 40 }}
        >
          <AnimatePresence>
            {label && (
              <motion.span
                initial={{ opacity: 0, scale: 0.4 }}
                animate={{ opacity: 1, scale: 0.4 }}
                exit={{ opacity: 0 }}
                className="whitespace-nowrap text-[11px] font-medium uppercase tracking-wider text-white"
              >
                {label}
              </motion.span>
            )}
          </AnimatePresence>
        </motion.div>
      </motion.div>

      {/* Dot */}
      <motion.div
        style={{ x, y, opacity: visible && !active ? 1 : 0 }}
        className="absolute left-0 top-0"
      >
        <div
          className="-translate-x-1/2 -translate-y-1/2 rounded-full bg-white"
          style={{ width: 6, height: 6 }}
        />
      </motion.div>
    </div>
  )
}
