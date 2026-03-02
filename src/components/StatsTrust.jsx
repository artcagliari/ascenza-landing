import { motion as Motion } from 'framer-motion'
import { useCountUpInView } from '../hooks/useCountUpInView'

const STATS = [
  {
    id: 'investimento',
    value: 58,
    suffix: 'M+',
    label: 'em investimento de mídia gerenciado em operações de performance',
  },
  {
    id: 'landing-pages',
    value: 220,
    suffix: '+',
    label: 'páginas e websites desenvolvidos com foco em conversão',
  },
  {
    id: 'criativos',
    value: 940,
    suffix: '+',
    label: 'variações criativas testadas e validadas em campanha',
  },
]

function CounterCard({ value, suffix, label }) {
  const { ref, value: animatedValue } = useCountUpInView(value, 1300)

  return (
    <Motion.article
      ref={ref}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      className="rounded-sm border border-black/10 p-7"
    >
      <p className="font-serif text-5xl leading-none md:text-6xl">
        {animatedValue}
        {suffix}
      </p>
      <p className="mt-4 max-w-[32ch] text-sm leading-relaxed text-muted md:text-base">
        {label}
      </p>
    </Motion.article>
  )
}

function StatsTrust() {
  return (
    <section>
      <h2 className="max-w-4xl font-serif text-4xl leading-tight md:text-5xl">
        Precisão numérica e confiança operacional para marcas ambiciosas.
      </h2>

      <p className="mt-5 max-w-3xl text-sm leading-relaxed text-muted md:text-base">
        Acompanhamos as métricas que importam para crescimento rentável:
        aquisição, conversão, qualidade de lead e retorno incremental por frente.
      </p>

      <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
        {STATS.map((item) => (
          <CounterCard key={item.id} {...item} />
        ))}
      </div>

      <div className="mt-8 border-t border-black/10 pt-6 text-sm leading-relaxed text-muted md:text-base">
        <p>
          Operação orientada por dados, criação proprietária e ciclos rápidos de
          experimentação para manter resultado sustentável.
        </p>
      </div>
    </section>
  )
}

export default StatsTrust
