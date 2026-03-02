import { useEffect, useRef, useState } from 'react'
import { useInView } from 'framer-motion'

export function useCountUpInView(target, duration = 1200) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-12% 0px' })
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (!isInView) return

    let frameId
    const start = performance.now()

    const tick = (time) => {
      const elapsed = time - start
      const progress = Math.min(elapsed / duration, 1)
      const nextValue = Math.round(target * progress)
      setValue(nextValue)

      if (progress < 1) {
        frameId = requestAnimationFrame(tick)
      }
    }

    frameId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frameId)
  }, [duration, isInView, target])

  return { ref, value }
}
