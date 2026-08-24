import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { ease } from '../../lib/motion'
import { usePrefersReducedMotion } from '../../lib/hooks'

/**
 * Image that wipes into view (clip-path) with a scale settle, and can drift
 * with a light scroll parallax. Reduced-motion → renders the image plainly.
 */
export default function RevealImage({
  src,
  alt = '',
  className = '',
  rounded = 'rounded-2xl',
  parallax = false,
  priority = false,
}) {
  const reduce = usePrefersReducedMotion()
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })
  const y = useTransform(scrollYProgress, [0, 1], ['-9%', '9%'])

  return (
    <motion.div
      ref={ref}
      initial={reduce ? false : { clipPath: 'inset(100% 0% 0% 0%)' }}
      whileInView={{ clipPath: 'inset(0% 0% 0% 0%)' }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 1.1, ease: ease.expo }}
      className={`grain relative overflow-hidden bg-surface ${rounded} ${className}`}
    >
      <motion.img
        src={src}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        style={parallax && !reduce ? { y, scale: 1.16 } : undefined}
        initial={reduce || parallax ? false : { scale: 1.3 }}
        whileInView={parallax ? undefined : { scale: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 1.3, ease: ease.expo }}
        className="h-full w-full object-cover"
      />
    </motion.div>
  )
}
