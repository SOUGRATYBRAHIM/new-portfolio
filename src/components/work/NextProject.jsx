import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useMotionValue, useSpring } from 'motion/react'
import { FiArrowRight } from 'react-icons/fi'
import { usePointerFine, usePrefersReducedMotion } from '../../lib/hooks'
import { ease } from '../../lib/motion'

/**
 * Large interactive "Next project" transition block. On desktop the next
 * project's cover trails the cursor behind the giant title; clicking it
 * routes onward and the global AnimatePresence handles the page transition.
 */
export default function NextProject({ project }) {
  const fine = usePointerFine()
  const reduce = usePrefersReducedMotion()
  const enabled = fine && !reduce
  const [hover, setHover] = useState(false)
  const ref = useRef(null)

  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const x = useSpring(mx, { stiffness: 140, damping: 20, mass: 0.5 })
  const y = useSpring(my, { stiffness: 140, damping: 20, mass: 0.5 })

  const onMove = (e) => {
    if (!enabled || !ref.current) return
    const r = ref.current.getBoundingClientRect()
    mx.set(e.clientX - r.left)
    my.set(e.clientY - r.top)
  }

  return (
    <section className="relative border-t border-line">
      <Link
        ref={ref}
        to={`/projects/${project.slug}`}
        onPointerMove={onMove}
        onPointerEnter={() => setHover(true)}
        onPointerLeave={() => setHover(false)}
        data-cursor
        data-cursor-text="next"
        aria-label={`Next project: ${project.title}`}
        className="group relative flex min-h-[48vh] flex-col items-center justify-center overflow-hidden px-6 py-24 text-center md:min-h-[62vh]"
      >
        {/* cursor-follow cover (behind the title) */}
        {enabled && (
          <motion.div
            aria-hidden
            style={{ x, y }}
            className="pointer-events-none absolute left-0 top-0 z-0"
          >
            <motion.div
              className="-translate-x-1/2 -translate-y-1/2"
              animate={{ opacity: hover ? 1 : 0, scale: hover ? 1 : 0.7 }}
              transition={{ duration: 0.5, ease: ease.expo }}
            >
              <div className="grain aspect-[4/5] w-[clamp(150px,15vw,230px)] overflow-hidden rounded-xl opacity-90">
                <img
                  src={project.cover}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>
            </motion.div>
          </motion.div>
        )}

        <div className="relative z-10 flex flex-col items-center">
          <p className="eyebrow mb-6">Next project</p>
          <h2 className="display text-[clamp(2.5rem,11vw,9rem)] font-bold leading-[0.9] tracking-tighter transition-colors duration-500 group-hover:text-accent">
            {project.title}
          </h2>
          <span className="mt-6 text-ink-2">{project.category}</span>
          <span className="mt-8 inline-flex h-14 w-14 items-center justify-center rounded-full border border-line transition-colors duration-500 group-hover:border-accent group-hover:bg-accent group-hover:text-accent-ink">
            <FiArrowRight className="text-xl transition-transform duration-500 group-hover:translate-x-1" />
          </span>
        </div>
      </Link>
    </section>
  )
}
