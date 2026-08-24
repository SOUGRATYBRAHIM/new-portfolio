import { useRef } from 'react'
import { motion, useScroll, useSpring } from 'motion/react'
import { experience } from '../../data/experience'
import { ease, inView } from '../../lib/motion'
import { usePrefersReducedMotion } from '../../lib/hooks'
import { RevealText } from '../ui/Reveal'

export default function Experience() {
  const reduce = usePrefersReducedMotion()
  const ref = useRef(null)

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.65', 'end 0.85'],
  })
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    mass: 0.4,
  })

  return (
    <section id="experience" className="frame scroll-mt-24 py-24 md:py-36">
      <div className="grid gap-12 md:grid-cols-12 md:gap-8">
        {/* Sticky intro */}
        <div className="md:col-span-4">
          <div className="md:sticky md:top-28">
            <p className="eyebrow mb-5">Experience</p>
            <RevealText
              as="h2"
              text="The path so far"
              className="display text-[clamp(2rem,5vw,3.4rem)] leading-[0.95] tracking-tighter"
            />
            <p className="mt-6 max-w-xs leading-relaxed text-ink-2">
              A few years turning ideas into shipped products — across studios,
              startups and my own practice.
            </p>
          </div>
        </div>

        {/* Timeline */}
        <div ref={ref} className="relative md:col-span-8">
          {/* line track + animated progress fill */}
          <div className="absolute bottom-3 left-0 top-3 w-px bg-line" aria-hidden />
          <motion.div
            style={reduce ? { scaleY: 1 } : { scaleY }}
            className="absolute bottom-3 left-0 top-3 w-px origin-top bg-accent"
            aria-hidden
          />

          <ol className="space-y-12 md:space-y-16">
            {experience.map((job, i) => (
              <motion.li
                key={job.period + job.company}
                initial={reduce ? false : { opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={inView}
                transition={{ duration: 0.8, ease: ease.expo }}
                className="relative pl-8 md:pl-12"
              >
                {/* node */}
                <span
                  className={`absolute left-0 top-3 flex h-3 w-3 -translate-x-[5.5px] items-center justify-center rounded-full border-2 border-bg ${
                    i === 0 ? 'bg-accent' : 'bg-ink-2'
                  }`}
                >
                  {i === 0 && !reduce && (
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-70" />
                  )}
                </span>

                <p className="font-mono text-xs uppercase tracking-[0.2em] text-ink-2">
                  {job.period}
                </p>
                <h3 className="mt-2 text-2xl md:text-3xl">
                  {job.role} <span className="text-ink-2">· {job.company}</span>
                </h3>
                <p className="mt-3 max-w-xl leading-relaxed text-ink-2">
                  {job.summary}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {job.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-line px-3 py-1 text-xs text-ink-2"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
