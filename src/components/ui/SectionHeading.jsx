import { RevealText } from './Reveal'
import { motion } from 'motion/react'
import { ease } from '../../lib/motion'

/**
 * Consistent editorial section header: eyebrow + big title on the left,
 * index number on the right, divided by a line that draws in on scroll.
 */
export default function SectionHeading({ index, eyebrow, title, className = '' }) {
  return (
    <div className={`relative ${className}`}>
      <div className="flex items-end justify-between gap-6 pb-6">
        <div>
          {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
          <RevealText
            as="h2"
            text={title}
            className="display text-[clamp(2rem,6vw,4.5rem)] leading-[0.95] tracking-tighter"
          />
        </div>
        {index && (
          <span className="mb-2 shrink-0 font-mono text-sm text-ink-2">{index}</span>
        )}
      </div>
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: ease.expo }}
        className="h-px origin-left bg-line"
      />
    </div>
  )
}
