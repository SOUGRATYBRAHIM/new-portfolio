import { motion } from 'motion/react'
import { ease } from '../../lib/motion'

/**
 * Route-level transition wrapper. Used with <AnimatePresence mode="wait">
 * in App so the outgoing page finishes exiting before the next enters.
 */
export default function Page({ children, className = '' }) {
  return (
    <motion.main
      id="main"
      tabIndex={-1}
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0, transition: { duration: 0.6, ease: ease.expo } }}
      exit={{ opacity: 0, y: -14, transition: { duration: 0.4, ease: ease.quart } }}
      className={`outline-none ${className}`}
    >
      {children}
    </motion.main>
  )
}
