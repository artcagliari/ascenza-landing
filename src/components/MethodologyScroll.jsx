import { motion as Motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'

const STEPS = [
  {
    number: '01',
    title: 'Diagnóstico e Estratégia',
    text: 'Mapeamos oferta, margem, audiência e jornadas para construir um plano de crescimento com prioridades claras.',
    deliverables:
      'Entregáveis: auditoria de funil, mapa de oportunidades, plano de canais e tese de crescimento.',
  },
  {
    number: '02',
    title: 'Produção e Execução Multicanal',
    text: 'Ativamos páginas, criativos, vídeos e campanhas com consistência editorial e velocidade de iteração.',
    deliverables:
      'Entregáveis: páginas de conversão, sprint criativo, estrutura de campanhas e rotinas semanais de otimização.',
  },
  {
    number: '03',
    title: 'Otimização e Escala',
    text: 'Ajustamos cada alavanca com base em dados de conversão para expandir volume sem perder eficiência.',
    deliverables:
      'Entregáveis: leitura de cohort, replanejamento de investimento, previsão de metas e tese de escala.',
  },
]

function StepItem({ step, index, total, progress }) {
  const center = total === 1 ? 0.5 : index / (total - 1)
  const opacity = useTransform(
    progress,
    [Math.max(0, center - 0.22), center, Math.min(1, center + 0.22)],
    [0.28, 1, 0.28],
  )
  const scale = useTransform(
    progress,
    [Math.max(0, center - 0.2), center, Math.min(1, center + 0.2)],
    [1, 1.08, 1],
  )

  return (
    <div className="grid gap-5 border-t border-black/10 py-8 md:grid-cols-[140px_1fr] md:gap-8">
      <Motion.p
        style={{ opacity, scale }}
        className="font-serif text-5xl leading-none text-graphite md:text-6xl"
      >
        {step.number}
      </Motion.p>

      <Motion.div style={{ opacity }} className="space-y-3">
        <h3 className="font-serif text-3xl leading-tight md:text-4xl">{step.title}</h3>
        <p className="max-w-2xl text-sm leading-relaxed text-muted md:text-base">
          {step.text}
        </p>
        <p className="max-w-2xl text-xs uppercase tracking-[0.14em] text-graphite/60 md:text-sm">
          {step.deliverables}
        </p>
      </Motion.div>
    </div>
  )
}

function MethodologyScroll() {
  const sectionRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 75%', 'end 35%'],
  })

  return (
    <section ref={sectionRef}>
      <h2 className="max-w-4xl font-serif text-4xl leading-tight md:text-5xl">
        Método proprietário para combinar performance, narração e escala.
      </h2>

      <div className="mt-12">
        {STEPS.map((step, index) => (
          <StepItem
            key={step.number}
            step={step}
            index={index}
            total={STEPS.length}
            progress={scrollYProgress}
          />
        ))}
      </div>
    </section>
  )
}

export default MethodologyScroll
