import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { FiArrowDown, FiArrowUpRight } from 'react-icons/fi'
import { profile } from '../../data/profile'
import { ease } from '../../lib/motion'
import { usePrefersReducedMotion } from '../../lib/hooks'
import { useGoToSection } from '../../lib/nav'
import Magnetic from '../ui/Magnetic'
import { RevealText } from '../ui/Reveal'

/* Masked line that slides up from below — hoisted to module scope so it keeps a
   stable identity across Hero re-renders (react-hooks/static-components). */
function HeadlineLine({ children, i, reduce, className = '' }) {
  return (
    <span className="block overflow-hidden">
      <motion.span
        className={`block will-change-transform ${className}`}
        initial={reduce ? false : { y: '110%' }}
        animate={{ y: '0%' }}
        transition={{ duration: 1, ease: ease.expo, delay: 0.2 + i * 0.09 }}
      >
        {children}
      </motion.span>
    </span>
  )
}

export default function Hero() {
  const ref = useRef(null)
  const reduce = usePrefersReducedMotion()
  const go = useGoToSection()

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '22%'])
  const opacity = useTransform(scrollYProgress, [0, 0.75], [1, 0])

  return (
    <section
      ref={ref}
      id="top"
      className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden pt-28"
    >
      {/* Decorative accent glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-[10%] top-[8%] h-[55vh] w-[55vh] rounded-full bg-accent/15 blur-[130px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -left-[8%] bottom-[6%] h-[40vh] w-[40vh] rounded-full bg-accent/5 blur-[120px]"
      />

      <motion.div style={reduce ? undefined : { y, opacity }} className="frame w-full">
        {/* Meta row */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: ease.expo }}
          className="mb-8 flex flex-wrap items-center justify-between gap-4 text-sm md:mb-12"
        >
          <span className="inline-flex items-center gap-2.5 text-ink-2">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            {profile.availability}
          </span>
          <span className="hidden text-ink-2 sm:inline">{profile.location}</span>
        </motion.div>

        {/* Headline */}
        <h1 className="display text-[clamp(2.6rem,10.5vw,10rem)] font-bold leading-[0.9] tracking-tighter">
          <HeadlineLine i={0} reduce={reduce}>Design‑minded</HeadlineLine>
          <HeadlineLine i={1} reduce={reduce}>developer building</HeadlineLine>
          <HeadlineLine i={2} reduce={reduce} className="text-ink-2">
            for web, mobile
          </HeadlineLine>
          <HeadlineLine i={3} reduce={reduce} className="text-accent">
            &amp; the cloud.
          </HeadlineLine>
        </h1>

        {/* Sub row */}
        <div className="mt-10 flex flex-col gap-8 md:mt-14 md:flex-row md:items-end md:justify-between">
          <RevealText
            text={profile.tagline}
            delay={0.6}
            className="max-w-md text-lg text-ink-2 md:text-xl"
          />

          <div className="flex flex-wrap items-center gap-3">
            <Magnetic strength={0.35}>
              <button
                type="button"
                onClick={() => go('work')}
                data-cursor
                data-cursor-text="see"
                className="group inline-flex items-center gap-3 rounded-full bg-ink px-6 py-3.5 font-medium text-bg transition-colors hover:bg-accent hover:text-accent-ink"
              >
                View work
                <FiArrowDown className="transition-transform group-hover:translate-y-1" />
              </button>
            </Magnetic>
            <Magnetic strength={0.35}>
              <button
                type="button"
                onClick={() => go('contact')}
                data-cursor
                className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-3.5 font-medium text-ink transition-colors hover:border-ink/40"
              >
                Let’s talk <FiArrowUpRight />
              </button>
            </Magnetic>
          </div>
        </div>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        initial={reduce ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 1 }}
        className="frame pointer-events-none absolute inset-x-0 bottom-6 flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-ink-2"
      >
        <span className="relative h-10 w-px overflow-hidden bg-line">
          <motion.span
            animate={reduce ? undefined : { y: ['-100%', '100%'] }}
            transition={{ duration: 1.8, ease: 'easeInOut', repeat: Infinity }}
            className="absolute inset-0 block bg-accent"
          />
        </span>
        Scroll
      </motion.div>
    </section>
  )
}
