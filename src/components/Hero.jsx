import { motion as Motion, useReducedMotion } from 'framer-motion'

const HERO_WORDS = [
  'Marketing',
  'de',
  'Performance',
  'para',
  'marcas',
  'que',
  'não',
  'aceitam',
  'mediocridade.',
]

const parentVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.07,
      delayChildren: 0.2,
    },
  },
}

const wordVariants = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1],
    },
  },
}

function Hero() {
  const reduceMotion = useReducedMotion()

  return (
    <section
      className="mx-auto flex min-h-[84vh] w-full max-w-6xl flex-col justify-center px-gutter pb-section pt-24"
      aria-labelledby="hero-title"
    >
      <p className="mb-8 text-xs uppercase tracking-[0.24em] text-graphite/55">
        Ascenza - Tráfego, Sites, Video Maker, Criativos
      </p>

      <Motion.h1
        id="hero-title"
        className="max-w-5xl font-serif text-[clamp(2.7rem,8.5vw,7rem)] leading-[0.95] tracking-tight text-graphite"
        variants={parentVariants}
        initial={reduceMotion ? false : 'hidden'}
        animate={reduceMotion ? 'show' : 'show'}
      >
        {HERO_WORDS.map((word) => (
          <Motion.span
            key={word}
            variants={wordVariants}
            className="mr-[0.22em] inline-block"
          >
            {word}
          </Motion.span>
        ))}
      </Motion.h1>

      <Motion.p
        initial={reduceMotion ? false : { opacity: 0, y: 16 }}
        animate={reduceMotion ? {} : { opacity: 1, y: 0 }}
        transition={{ delay: 0.55, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="mt-10 max-w-2xl text-base leading-relaxed text-muted md:text-lg"
      >
        Crescimento exige rigor. A Ascenza integra tráfego, sites de conversão,
        video maker e criativos em uma única operação para transformar investimento
        em receita previsível.
      </Motion.p>

      <Motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 12 }}
        animate={reduceMotion ? {} : { opacity: 1, y: 0 }}
        transition={{ delay: 0.75, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="mt-10 flex flex-wrap gap-4"
      >
        <a
          href="https://wa.me/5554996656386?text=Ol%C3%A1%2C%20quero%20agendar%20um%20diagn%C3%B3stico%20estrat%C3%A9gico."
          className="rounded bg-graphite px-6 py-3 text-sm font-medium text-white transition hover:bg-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-graphite focus-visible:ring-offset-2"
        >
          Contate-nos: (54) 99665-6386
        </a>
        <a
          href="#servicos"
          className="rounded border border-graphite/20 px-6 py-3 text-sm font-medium text-graphite transition hover:border-graphite/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-graphite focus-visible:ring-offset-2"
        >
          Explorar serviços
        </a>
      </Motion.div>
    </section>
  )
}

export default Hero
