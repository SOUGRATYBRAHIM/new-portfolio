import { useEffect } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { FiArrowUpRight, FiDownload } from 'react-icons/fi'
import { NAV_ITEMS, useGoToSection } from '../../lib/nav'
import { useScrollLock } from '../../lib/SmoothScroll'
import { ease } from '../../lib/motion'
import { profile } from '../../data/profile'
import { socials } from '../../data/socials'

const panel = {
  hidden: { y: '-100%' },
  show: { y: '0%', transition: { duration: 0.7, ease: ease.expo } },
  exit: { y: '-100%', transition: { duration: 0.55, ease: ease.quart } },
}
const list = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06, delayChildren: 0.18 } },
  exit: { transition: { staggerChildren: 0.03, staggerDirection: -1 } },
}
const line = {
  hidden: { y: '115%' },
  show: { y: '0%', transition: { duration: 0.7, ease: ease.expo } },
  exit: { y: '115%', transition: { duration: 0.35, ease: ease.quart } },
}

export default function MobileMenu({ open, onClose }) {
  const go = useGoToSection()
  const lock = useScrollLock()

  useEffect(() => {
    lock(open)
    return () => lock(false)
  }, [open, lock])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  const handle = (id) => {
    onClose()
    // let the close begin, then scroll
    setTimeout(() => go(id), 60)
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          variants={panel}
          initial="hidden"
          animate="show"
          exit="exit"
          className="fixed inset-0 z-[90] flex flex-col bg-bg text-ink md:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
        >
          <div className="grain pointer-events-none absolute inset-0 opacity-70" />
          <div className="relative flex flex-1 flex-col px-6 pb-8 pt-24">
            <motion.nav variants={list} initial="hidden" animate="show" exit="exit" className="flex-1">
              <ul className="flex flex-col gap-1">
                {NAV_ITEMS.map((item, i) => (
                  <li key={item.id} className="overflow-hidden">
                    <motion.button
                      variants={line}
                      type="button"
                      onClick={() => handle(item.id)}
                      className="flex w-full items-baseline gap-4 py-1 text-left font-display text-[15vw] font-bold leading-[1.02] tracking-tighter text-ink transition-colors hover:text-accent"
                    >
                      <span className="font-mono text-sm font-normal tracking-widest text-ink-2">
                        0{i + 1}
                      </span>
                      {item.label}
                    </motion.button>
                  </li>
                ))}
              </ul>
            </motion.nav>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0, transition: { delay: 0.5, duration: 0.6, ease: ease.expo } }}
              exit={{ opacity: 0 }}
              className="mt-8 flex flex-col gap-6 border-t border-line pt-6"
            >
              <a
                href={profile.cv}
                download
                className="flex items-center justify-between rounded-full bg-accent px-5 py-3 font-medium text-accent-ink"
              >
                Download CV <FiDownload />
              </a>
              <div className="flex flex-wrap gap-x-5 gap-y-2">
                {socials.map((s) => (
                  <a
                    key={s.name}
                    href={s.url}
                    target="_blank"
                    rel="noreferrer"
                    className="group inline-flex items-center gap-1.5 text-sm text-ink-2 transition-colors hover:text-ink"
                  >
                    <s.Icon size={15} />
                    {s.name}
                    <FiArrowUpRight className="opacity-0 transition-opacity group-hover:opacity-100" size={12} />
                  </a>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
