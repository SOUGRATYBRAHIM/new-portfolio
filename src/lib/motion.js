// Shared motion language: easings + reusable variants.
// Keeping these central makes the whole site feel like one system.

export const ease = {
  expo: [0.16, 1, 0.3, 1],
  quart: [0.76, 0, 0.24, 1],
  out: [0.22, 1, 0.36, 1],
}

export const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: ease.expo, delay: i * 0.08 },
  }),
}

export const fadeIn = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.9, ease: ease.expo } },
}

export const staggerContainer = {
  hidden: {},
  show: (stagger = 0.08) => ({
    transition: { staggerChildren: stagger, delayChildren: 0.05 },
  }),
}

// Word / line masked reveal — child clip animation
export const lineReveal = {
  hidden: { y: '110%' },
  show: (i = 0) => ({
    y: '0%',
    transition: { duration: 0.9, ease: ease.expo, delay: i * 0.06 },
  }),
}

// Standard in-view config (fires once, a bit before fully in view)
export const inView = { once: true, amount: 0.3, margin: '0px 0px -10% 0px' }
