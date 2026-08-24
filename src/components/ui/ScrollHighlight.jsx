import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'

/**
 * Scroll-linked word highlight: words fade from dim → full as the block
 * travels through the viewport (the classic editorial "fill in" reveal).
 * Each word owns one useTransform so hook order stays stable.
 *
 * Reduced-motion callers should render plain text instead of this component.
 */
function Word({ children, progress, range }) {
  const opacity = useTransform(progress, range, [0.18, 1])
  return (
    <span className="relative mr-[0.22em] inline-block">
      <motion.span
        style={{ opacity }}
        aria-hidden
        className="inline-block will-change-[opacity]"
      >
        {children}
      </motion.span>
    </span>
  )
}

export default function ScrollHighlight({ text, as: Tag = 'p', className = '' }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.9', 'start 0.35'],
  })

  const words = String(text).split(' ')
  const MTag = motion[Tag]

  return (
    <MTag ref={ref} className={className}>
      {/* readable text for assistive tech; the animated words are aria-hidden */}
      <span className="sr-only">{text}</span>
      {words.map((w, i) => {
        const start = i / words.length
        const end = start + 1 / words.length
        return (
          <Word key={i} progress={scrollYProgress} range={[start, end]}>
            {w}
          </Word>
        )
      })}
    </MTag>
  )
}
