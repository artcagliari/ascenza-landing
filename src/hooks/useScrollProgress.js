import { useScroll, useSpring } from 'framer-motion'

export function useScrollProgress() {
  const { scrollYProgress } = useScroll()

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 28,
    mass: 0.25,
  })

  return smoothProgress
}
