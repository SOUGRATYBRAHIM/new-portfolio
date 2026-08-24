import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { profile } from '../../data/profile'
import { ease, inView } from '../../lib/motion'
import { usePrefersReducedMotion } from '../../lib/hooks'
import ScrollHighlight from '../ui/ScrollHighlight'

export default function About() {
  const ref = useRef(null)
  const reduce = usePrefersReducedMotion()

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })
  const statsY = useTransform(scrollYProgress, [0, 1], ['12%', '-12%'])

  const statement = profile.about.join(' ')

  return (
    <section ref={ref} id="about" className="frame scroll-mt-24 py-24 md:py-40">
      <div className="grid gap-10 md:grid-cols-12 md:gap-8">
        {/* Sticky label */}
        <div className="md:col-span-3">
          <p className="eyebrow md:sticky md:top-28">
            <span className="mr-3 text-accent">✳</span>About
          </p>
        </div>

        {/* Main column */}
        <div className="md:col-span-9">
          {reduce ? (
            <p className="font-display text-[clamp(1.6rem,4.4vw,3.4rem)] font-medium leading-[1.15] tracking-tight">
              {statement}
            </p>
          ) : (
            <ScrollHighlight
              text={statement}
              className="font-display text-[clamp(1.6rem,4.4vw,3.4rem)] font-medium leading-[1.15] tracking-tight"
            />
          )}

          <div className="mt-14 grid gap-10 md:mt-20 md:grid-cols-2 md:gap-14">
            <motion.p
              initial={reduce ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={inView}
              transition={{ duration: 0.9, ease: ease.expo }}
              className="text-lg leading-relaxed text-ink-2"
            >
              {profile.aboutDetail}
            </motion.p>

            {/* Parallax stats */}
            <motion.dl
              style={reduce ? undefined : { y: statsY }}
              className="flex flex-col divide-y divide-line border-y border-line"
            >
              {profile.stats.map((s, i) => (
                <motion.div
                  key={s.label}
                  initial={reduce ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={inView}
                  transition={{ duration: 0.7, ease: ease.expo, delay: i * 0.1 }}
                  className="flex items-baseline justify-between gap-6 py-5"
                >
                  <dt className="display text-4xl tracking-tight md:text-5xl">
                    {s.value}
                  </dt>
                  <dd className="max-w-[55%] text-right text-sm text-ink-2">
                    {s.label}
                  </dd>
                </motion.div>
              ))}
            </motion.dl>
          </div>
        </div>
      </div>
    </section>
  )
}
