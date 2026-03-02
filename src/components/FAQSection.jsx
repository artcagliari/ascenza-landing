import { useState } from 'react'
import { motion as Motion } from 'framer-motion'

const FAQ_ITEMS = [
  {
    id: 'prazo',
    question: 'Em quanto tempo a operação começa a gerar sinais claros?',
    answer:
      'Nas primeiras 2 a 4 semanas, entregamos diagnóstico, estrutura inicial e ciclos de teste. Sinais robustos de escala normalmente aparecem entre 45 e 90 dias, dependendo do histórico e do ticket médio.',
  },
  {
    id: 'time',
    question: 'Vocês atuam como extensão do time interno?',
    answer:
      'Sim. A Ascenza opera como squad externo de performance, criação e tecnologia, com rituais de alinhamento, visibilidade de prioridades e acompanhamento de metas semanais.',
  },
  {
    id: 'escopo',
    question: 'Quais entregáveis estão no escopo mensal?',
    answer:
      'Gestão de mídia paga, criação/otimização de páginas, produção de vídeos, iteração de criativos e recomendações de crescimento baseadas em dados de funil.',
  },
  {
    id: 'perfil',
    question: 'Para que tipo de empresa esse modelo faz mais sentido?',
    answer:
      'Marcas com ambição de crescimento consistente e estrutura para executar rápido, especialmente operações que já investem em mídia e querem elevar conversão e previsibilidade.',
  },
]

function FAQSection() {
  const [openId, setOpenId] = useState(FAQ_ITEMS[0].id)

  return (
    <section>
      <h2 className="max-w-4xl font-serif text-4xl leading-tight md:text-5xl">
        Perguntas que decisores fazem antes de escalar.
      </h2>

      <div className="mt-12 divide-y divide-black/10 border-y border-black/10">
        {FAQ_ITEMS.map((item) => {
          const isOpen = item.id === openId

          return (
            <article key={item.id} className="py-5">
              <button
                type="button"
                onClick={() => setOpenId(isOpen ? '' : item.id)}
                className="flex w-full items-start justify-between gap-6 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-graphite"
                aria-expanded={isOpen}
                aria-controls={`${item.id}-content`}
              >
                <span className="font-serif text-2xl leading-tight md:text-3xl">
                  {item.question}
                </span>
                <span className="mt-2 text-xs uppercase tracking-[0.18em] text-graphite/60">
                  {isOpen ? 'fechar' : 'abrir'}
                </span>
              </button>

              <Motion.div
                id={`${item.id}-content`}
                initial={false}
                animate={{
                  height: isOpen ? 'auto' : 0,
                  opacity: isOpen ? 1 : 0,
                  marginTop: isOpen ? 16 : 0,
                }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="overflow-hidden"
              >
                <p className="max-w-4xl text-sm leading-relaxed text-muted md:text-base">
                  {item.answer}
                </p>
              </Motion.div>
            </article>
          )
        })}
      </div>
    </section>
  )
}

export default FAQSection
