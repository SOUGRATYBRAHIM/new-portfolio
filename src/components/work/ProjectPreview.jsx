import { memo } from 'react'
import { motion } from 'motion/react'

/**
 * Floating preview image that follows the cursor across the whole project
 * index. Position (x/y) and rotation are shared motion values driven by
 * ProjectList; this component only renders + cross-fades the active poster.
 * Purely decorative → aria-hidden + pointer-events-none.
 */
function ProjectPreview({ projects, activeIndex, x, y, rotate }) {
  const active = activeIndex !== null

  return (
    <motion.div
      aria-hidden
      style={{ x, y }}
      className="pointer-events-none fixed left-0 top-0 z-30 will-change-transform"
    >
      {/* centering wrapper (static transform, no conflict with motion transforms) */}
      <div className="-translate-x-1/2 -translate-y-1/2">
        <motion.div
          style={{ rotate }}
          animate={{ opacity: active ? 1 : 0, scale: active ? 1 : 0.55 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="grain relative aspect-[4/5] w-[clamp(190px,17vw,270px)] overflow-hidden rounded-2xl border border-white/10 shadow-2xl will-change-transform"
        >
          {projects.map((p, i) => (
            <img
              key={p.slug}
              src={p.cover}
              alt=""
              loading="lazy"
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ease-out"
              style={{ opacity: activeIndex === i ? 1 : 0 }}
            />
          ))}
        </motion.div>
      </div>
    </motion.div>
  )
}

export default memo(ProjectPreview)
