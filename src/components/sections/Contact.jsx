import { motion } from 'motion/react'
import { FiArrowUpRight, FiDownload } from 'react-icons/fi'
import { profile } from '../../data/profile'
import { socials } from '../../data/socials'
import { ease, inView } from '../../lib/motion'
import { usePrefersReducedMotion } from '../../lib/hooks'
import Magnetic from '../ui/Magnetic'

const CTA_LINES = ["Let's build", 'something', 'great.']

export default function Contact() {
  const reduce = usePrefersReducedMotion()
  const socialLinks = socials.filter((s) => s.name !== 'Email')

  return (
    <section
      id="contact"
      className="frame scroll-mt-24 py-24 md:py-40"
    >
      <p className="eyebrow mb-8">
        <span className="mr-3 text-accent">✳</span>Contact
      </p>

      {/* Big CTA */}
      <h2 className="display text-[clamp(2.8rem,13vw,12rem)] font-bold leading-[0.86] tracking-tighter">
        {CTA_LINES.map((line, i) => (
          <span key={line} className="block overflow-hidden">
            <motion.span
              className={`block will-change-transform ${i === 2 ? 'text-accent' : ''}`}
              initial={reduce ? false : { y: '110%' }}
              whileInView={{ y: '0%' }}
              viewport={{ once: true, margin: '0px 0px -15% 0px' }}
              transition={{ duration: 1, ease: ease.expo, delay: i * 0.08 }}
            >
              {line}
            </motion.span>
          </span>
        ))}
      </h2>

      {/* Giant email link */}
      <div className="mt-12 md:mt-16">
        <Magnetic strength={0.25}>
          <a
            href={`mailto:${profile.email}`}
            data-cursor
            data-cursor-text="email"
            className="group inline-flex items-center gap-3 text-[clamp(1.5rem,5vw,3.5rem)] font-display tracking-tight transition-colors hover:text-accent md:gap-6"
          >
            <span className="border-b border-line pb-2 transition-colors group-hover:border-accent">
              {profile.email}
            </span>
            <FiArrowUpRight className="shrink-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-2 group-hover:-translate-y-2" />
          </a>
        </Magnetic>
      </div>

      {/* Lower grid: socials + CV / meta */}
      <div className="mt-20 grid gap-12 border-t border-line pt-12 md:mt-28 md:grid-cols-12 md:gap-8">
        {/* Socials */}
        <div className="md:col-span-7">
          <p className="eyebrow mb-6">Elsewhere</p>
          <ul>
            {socialLinks.map((s, i) => (
              <motion.li
                key={s.name}
                initial={reduce ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={inView}
                transition={{ duration: 0.6, ease: ease.expo, delay: i * 0.06 }}
                className="border-b border-line"
              >
                <a
                  href={s.url}
                  target="_blank"
                  rel="noreferrer noopener"
                  data-cursor
                  className="group flex items-center gap-4 py-4"
                >
                  <s.Icon className="text-xl text-ink-2 transition-colors duration-300 group-hover:text-accent" />
                  <span className="text-xl transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-2 md:text-2xl">
                    {s.name}
                  </span>
                  <span className="ml-auto hidden text-sm text-ink-2 transition-opacity duration-300 group-hover:text-ink sm:inline">
                    {s.handle}
                  </span>
                  <FiArrowUpRight className="text-ink-2 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:rotate-45 group-hover:text-accent" />
                </a>
              </motion.li>
            ))}
          </ul>
        </div>

        {/* CV + meta */}
        <div className="flex flex-col gap-8 md:col-span-5 md:items-end md:text-right">
          <div>
            <p className="eyebrow mb-4">Résumé</p>
            <Magnetic strength={0.3}>
              <a
                href={profile.cv}
                download
                data-cursor
                data-cursor-text="get"
                className="group inline-flex items-center gap-3 rounded-full bg-ink px-6 py-3.5 font-medium text-bg transition-colors hover:bg-accent hover:text-accent-ink"
              >
                <FiDownload className="transition-transform group-hover:translate-y-0.5" />
                Download CV
              </a>
            </Magnetic>
          </div>

          <div className="mt-auto">
            <p className="eyebrow mb-3">Status</p>
            <p className="inline-flex items-center gap-2.5 text-ink-2">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
              </span>
              {profile.availability}
            </p>
            <p className="mt-2 text-ink-2">{profile.location}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
