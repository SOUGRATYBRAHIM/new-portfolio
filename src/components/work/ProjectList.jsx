import { useState } from 'react'
import {
  useMotionValue,
  useSpring,
  useVelocity,
  useTransform,
} from 'motion/react'
import { usePointerFine, usePrefersReducedMotion } from '../../lib/hooks'
import ProjectItem from './ProjectItem'
import ProjectPreview from './ProjectPreview'

/**
 * The editorial project index. Owns the shared cursor-follow state so a
 * single floating preview image trails the pointer with spring inertia and
 * velocity-based rotation. The follow layer is only mounted for fine
 * pointers (desktop) and when motion is allowed.
 *
 * Reusable: pass any array of { slug, index, title, category, year, cover }.
 */
export default function ProjectList({ projects }) {
  const fine = usePointerFine()
  const reduce = usePrefersReducedMotion()
  const enabled = fine && !reduce

  const [active, setActive] = useState(null) // hovered index | null

  // Raw cursor position → spring for smooth inertia lag.
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const x = useSpring(mx, { stiffness: 160, damping: 22, mass: 0.5 })
  const y = useSpring(my, { stiffness: 160, damping: 22, mass: 0.5 })

  // Horizontal velocity → tilt, then spring the tilt so it eases back to rest.
  const velX = useVelocity(x)
  const rotateRaw = useTransform(velX, [-1400, 1400], [-16, 16], { clamp: true })
  const rotate = useSpring(rotateRaw, { stiffness: 130, damping: 14, mass: 0.4 })

  const onMove = (e) => {
    if (!enabled) return
    mx.set(e.clientX)
    my.set(e.clientY)
  }

  return (
    <div
      onPointerMove={onMove}
      onPointerLeave={() => setActive(null)}
      className="relative"
    >
      <ul className="w-full">
        {projects.map((p, i) => (
          <ProjectItem
            key={p.slug}
            project={p}
            onEnter={() => enabled && setActive(i)}
            dimmed={enabled && active !== null && active !== i}
          />
        ))}
      </ul>

      {enabled && (
        <ProjectPreview
          projects={projects}
          activeIndex={active}
          x={x}
          y={y}
          rotate={rotate}
        />
      )}
    </div>
  )
}
