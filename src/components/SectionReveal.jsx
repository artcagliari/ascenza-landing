import { motion as Motion, useReducedMotion } from 'framer-motion'

function SectionReveal({ id, eyebrow, children }) {
  const reduceMotion = useReducedMotion()

  return (
    <Motion.section
      id={id}
      initial={reduceMotion ? false : { opacity: 0, x: 24 }}
      whileInView={reduceMotion ? {} : { opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
      className="mx-auto w-full max-w-6xl px-gutter pb-section"
    >
      <div className="mb-10 border-t border-black/10 pt-8">
        <p className="text-xs uppercase tracking-[0.2em] text-graphite/55">
          {eyebrow}
        </p>
      </div>
      {children}
    </Motion.section>
  )
}

export default SectionReveal
