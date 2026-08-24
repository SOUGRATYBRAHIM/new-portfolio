import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { motion, useMotionValueEvent, useScroll } from 'motion/react'
import { FiDownload } from 'react-icons/fi'
import { NAV_ITEMS, useGoToSection, useSectionSpy } from '../../lib/nav'
import { useSmoothScroll } from '../../lib/SmoothScroll'
import { profile } from '../../data/profile'
import { ease } from '../../lib/motion'
import Magnetic from '../ui/Magnetic'
import ThemeToggle from '../ui/ThemeToggle'
import MobileMenu from './MobileMenu'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()
  const api = useSmoothScroll()
  const go = useGoToSection()
  const isHome = location.pathname === '/'
  const active = useSectionSpy(
    NAV_ITEMS.map((n) => n.id),
    isHome,
  )

  const { scrollY } = useScroll()
  useMotionValueEvent(scrollY, 'change', (v) => setScrolled(v > 40))

  const goHome = () => {
    if (isHome) api?.scrollTo ? api.scrollTo(0) : window.scrollTo({ top: 0, behavior: 'smooth' })
    else navigate('/')
  }

  return (
    <>
      <motion.header
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: ease.expo, delay: 0.1 }}
        className="fixed inset-x-0 top-0 z-[80]"
      >
        <div
          className={`frame flex items-center justify-between transition-all duration-500 ${
            scrolled ? 'py-3' : 'py-5'
          }`}
        >
          {/* Backdrop that fades in on scroll */}
          <div
            className={`pointer-events-none absolute inset-0 -z-10 border-b transition-all duration-500 ${
              scrolled
                ? 'border-line/70 bg-bg/70 backdrop-blur-xl'
                : 'border-transparent bg-transparent'
            }`}
          />

          {/* Brand */}
          <Magnetic strength={0.5}>
            <Link
              to="/"
              onClick={(e) => {
                if (isHome) {
                  e.preventDefault()
                  goHome()
                }
              }}
              data-cursor
              className="group flex items-center gap-2 font-display text-xl font-bold tracking-tight text-ink"
            >
              <span className="text-accent">✳</span>
              <span>{profile.brand}</span>
              <span className="hidden text-ink-2 sm:inline">— Creative Dev</span>
            </Link>
          </Magnetic>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-1 md:flex">
            {NAV_ITEMS.map((item) => {
              const isActive = isHome && active === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => go(item.id)}
                  data-cursor
                  className={`relative rounded-full px-4 py-2 text-sm transition-colors ${
                    isActive ? 'text-ink' : 'text-ink-2 hover:text-ink'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-full bg-ink/5 ring-1 ring-line"
                    />
                  )}
                  {item.label}
                </button>
              )
            })}
          </nav>

          {/* Right cluster */}
          <div className="flex items-center gap-2 sm:gap-3">
            <ThemeToggle />
            <Magnetic strength={0.4} className="hidden md:inline-block">
              <a
                href={profile.cv}
                download
                data-cursor
                className="inline-flex items-center gap-2 rounded-full border border-line bg-ink px-4 py-2 text-sm font-medium text-bg transition-colors hover:bg-accent hover:text-accent-ink"
              >
                CV <FiDownload size={14} />
              </a>
            </Magnetic>

            {/* Hamburger (mobile) */}
            <button
              type="button"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
              className="relative z-[95] grid h-10 w-10 place-items-center rounded-full border border-line md:hidden"
            >
              <span className="relative block h-3 w-5">
                <motion.span
                  animate={open ? { rotate: 45, y: 5 } : { rotate: 0, y: 0 }}
                  className="absolute left-0 top-0 block h-[1.5px] w-5 bg-ink"
                />
                <motion.span
                  animate={open ? { opacity: 0 } : { opacity: 1 }}
                  className="absolute left-0 top-[5.5px] block h-[1.5px] w-5 bg-ink"
                />
                <motion.span
                  animate={open ? { rotate: -45, y: -5 } : { rotate: 0, y: 0 }}
                  className="absolute bottom-0 left-0 block h-[1.5px] w-5 bg-ink"
                />
              </span>
            </button>
          </div>
        </div>
      </motion.header>

      <MobileMenu open={open} onClose={() => setOpen(false)} />
    </>
  )
}
