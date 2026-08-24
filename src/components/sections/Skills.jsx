import { motion } from 'motion/react'
import { skillGroups, marqueeSkills } from '../../data/skills'
import { ease, inView } from '../../lib/motion'
import { usePrefersReducedMotion } from '../../lib/hooks'
import SectionHeading from '../ui/SectionHeading'
import Marquee from '../ui/Marquee'

/* One seamless unit of the giant typographic marquee. */
function MarqueeUnit() {
  return (
    <div className="flex items-center whitespace-nowrap">
      {marqueeSkills.map((name, i) => (
        <span key={`${name}-${i}`} className="flex items-center">
          <span className="mx-6 select-none text-accent md:mx-10">✳</span>
          <span
            className={
              i % 2 === 1
                ? 'text-transparent [-webkit-text-stroke:1.2px_rgb(var(--ink)/0.7)]'
                : 'text-ink'
            }
          >
            {name}
          </span>
        </span>
      ))}
    </div>
  )
}

export default function Skills() {
  const reduce = usePrefersReducedMotion()

  return (
    <section id="skills" className="scroll-mt-24 py-24 md:py-36">
      <div className="frame">
        <SectionHeading
          eyebrow="Capabilities"
          title="The toolkit"
          index="(05)"
          className="mb-12 md:mb-16"
        />
      </div>

      {/* Giant typographic marquee — two opposing rows */}
      <div className="flex flex-col gap-2 border-y border-line py-8 md:gap-4 md:py-12">
        <Marquee duration={38} className="display text-[clamp(2.2rem,7vw,5.5rem)] leading-none tracking-tight">
          <MarqueeUnit />
        </Marquee>
        <Marquee duration={46} reverse className="display text-[clamp(2.2rem,7vw,5.5rem)] leading-none tracking-tight opacity-40">
          <MarqueeUnit />
        </Marquee>
      </div>

      {/* Grouped, hover-reactive stack */}
      <div className="frame mt-16 md:mt-24">
        {skillGroups.map((group, gi) => (
          <div
            key={group.title}
            className="grid gap-5 border-t border-line py-8 md:grid-cols-12 md:gap-8 md:py-10"
          >
            <div className="md:col-span-3">
              <motion.h3
                initial={reduce ? false : { opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={inView}
                transition={{ duration: 0.6, ease: ease.expo }}
                className="flex items-baseline gap-3 text-xl"
              >
                <span className="font-mono text-xs text-ink-2">
                  {String(gi + 1).padStart(2, '0')}
                </span>
                {group.title}
              </motion.h3>
            </div>

            <div className="flex flex-wrap gap-2.5 md:col-span-9 md:gap-3">
              {group.items.map(({ name, Icon }, i) => (
                <motion.span
                  key={name}
                  initial={reduce ? false : { opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={inView}
                  transition={{ duration: 0.5, ease: ease.expo, delay: i * 0.04 }}
                  data-cursor
                  className="group/skill inline-flex cursor-default items-center gap-2.5 rounded-full border border-line px-4 py-2.5 text-sm transition-colors duration-300 hover:border-accent/60 hover:bg-accent/5"
                >
                  <Icon className="text-base text-ink-2 transition-colors duration-300 group-hover/skill:text-accent" />
                  {name}
                </motion.span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
