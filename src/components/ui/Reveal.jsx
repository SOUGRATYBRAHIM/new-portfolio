import { Fragment } from 'react'
import { motion } from 'motion/react'
import { ease } from '../../lib/motion'
import { usePrefersReducedMotion } from '../../lib/hooks'

/**
 * Word-by-word masked reveal. Splits on spaces, clips each word and
 * slides it up into view when scrolled into frame. Reduced-motion safe.
 */
export function RevealText({
  text,
  as: Tag = 'p',
  className = '',
  stagger = 0.035,
  delay = 0,
  duration = 0.7,
}) {
  const reduce = usePrefersReducedMotion()
  if (reduce) return <Tag className={className}>{text}</Tag>

  const words = String(text).split(' ')
  return (
    <Tag className={className} aria-label={text}>
      {words.map((w, i) => (
        <Fragment key={i}>
          <span aria-hidden className="inline-block overflow-hidden align-bottom">
            <motion.span
              className="inline-block will-change-transform"
              initial={{ y: '115%' }}
              whileInView={{ y: '0%' }}
              viewport={{ once: true, margin: '0px 0px -12% 0px' }}
              transition={{ duration, ease: ease.expo, delay: delay + i * stagger }}
            >
              {w}
            </motion.span>
          </span>
          {i < words.length - 1 ? ' ' : ''}
        </Fragment>
      ))}
    </Tag>
  )
}

/**
 * Line-by-line reveal for arrays of strings (hero / about big type).
 * Each line clips + rises independently, staggered.
 */
export function RevealLines({
  lines,
  as: Tag = 'span',
  lineClassName = '',
  className = '',
  stagger = 0.09,
  delay = 0,
  duration = 0.9,
}) {
  const reduce = usePrefersReducedMotion()
  if (reduce) {
    return (
      <Tag className={className}>
        {lines.map((l, i) => (
          <span key={i} className={`block ${lineClassName}`}>
            {l}
          </span>
        ))}
      </Tag>
    )
  }
  return (
    <Tag className={className}>
      {lines.map((l, i) => (
        <span key={i} className="block overflow-hidden">
          <motion.span
            className={`block will-change-transform ${lineClassName}`}
            initial={{ y: '110%' }}
            whileInView={{ y: '0%' }}
            viewport={{ once: true, margin: '0px 0px -10% 0px' }}
            transition={{ duration, ease: ease.expo, delay: delay + i * stagger }}
          >
            {l}
          </motion.span>
        </span>
      ))}
    </Tag>
  )
}

export default RevealText
