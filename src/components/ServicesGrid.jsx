const SERVICES = [
  {
    id: 'trafego',
    title: 'Tráfego de Performance',
    summary: 'Mídia paga com previsibilidade, controle de CAC e escala progressiva.',
    details:
      'Planejamento full-funnel, segmentação inteligente, criativos em rotação e otimizações diárias para ampliar ROAS com segurança.',
    span: 'md:col-span-7',
  },
  {
    id: 'sites',
    title: 'Criação de Sites',
    summary: 'Landing pages e websites desenhados para converter com velocidade.',
    details:
      'Arquitetura de informação, copy de resposta direta, UX editorial e desempenho técnico para transformar visitas em oportunidades reais.',
    span: 'md:col-span-5',
  },
  {
    id: 'video',
    title: 'Video Maker',
    summary: 'Narrativas audiovisuais para awareness, consideração e conversão.',
    details:
      'Roteiro, direção e edição com padrão premium, adaptados para campanhas de alta intensidade em múltiplos canais.',
    span: 'md:col-span-5',
  },
  {
    id: 'criativos',
    title: 'Criativos',
    summary: 'Direção criativa guiada por dados e contexto de marca.',
    details:
      'Biblioteca de conceitos, variações por ângulo de oferta e iterações rápidas para sustentar eficiência criativa em escala.',
    span: 'md:col-span-7',
  },
]

function ServiceCard({ title, summary, details, span }) {
  return (
    <article
      tabIndex={0}
      className={`group relative min-h-[280px] overflow-hidden rounded-sm border border-black/10 bg-white p-7 outline-none md:min-h-[320px] focus-visible:ring-2 focus-visible:ring-graphite ${span}`}
    >
      <div className="relative z-10 flex h-full flex-col justify-between transition-opacity duration-300 group-hover:opacity-0 group-focus-within:opacity-0">
        <h3 className="max-w-sm font-serif text-3xl leading-tight md:text-4xl">
          {title}
        </h3>
        <p className="mt-6 max-w-md text-sm leading-relaxed text-muted md:text-base">
          {summary}
        </p>
      </div>

      <div className="pointer-events-none absolute inset-0 z-20 bg-graphite p-7 text-white opacity-0 transition duration-400 ease-out group-hover:opacity-100 group-focus-within:opacity-100">
        <p className="text-xs uppercase tracking-[0.2em] text-white/60">Escopo</p>
        <p className="mt-5 max-w-md text-sm leading-relaxed text-white/90 md:text-base">
          {details}
        </p>
      </div>
    </article>
  )
}

function ServicesGrid() {
  return (
    <div>
      <h2 className="max-w-3xl font-serif text-4xl leading-tight md:text-5xl">
        Estratégia integrada para transformar atenção em crescimento real.
      </h2>

      <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-12">
        {SERVICES.map((service) => (
          <ServiceCard key={service.id} {...service} />
        ))}
      </div>

      <p className="mt-8 max-w-3xl text-sm leading-relaxed text-muted md:text-base">
        Cada frente opera de forma integrada para evitar perda de eficiência entre
        aquisição, experiência de página e mensagem criativa.
      </p>
    </div>
  )
}

export default ServicesGrid
