import { AnimatePresence, motion } from 'motion/react'
import { FiMoon, FiSun } from 'react-icons/fi'
import { useTheme } from '../../lib/ThemeContext'
import { ease } from '../../lib/motion'

export default function ThemeToggle({ className = '' }) {
  const { theme, toggle } = useTheme()
  const isDark = theme === 'dark'

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} theme`}
      data-cursor
      className={`relative grid h-10 w-10 place-items-center overflow-hidden rounded-full border border-line/80 text-ink transition-colors hover:border-ink/40 hover:text-accent ${className}`}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={theme}
          initial={{ y: 16, opacity: 0, rotate: -40 }}
          animate={{ y: 0, opacity: 1, rotate: 0 }}
          exit={{ y: -16, opacity: 0, rotate: 40 }}
          transition={{ duration: 0.35, ease: ease.expo }}
          className="grid place-items-center"
        >
          {isDark ? <FiSun size={17} /> : <FiMoon size={17} />}
        </motion.span>
      </AnimatePresence>
    </button>
  )
}
