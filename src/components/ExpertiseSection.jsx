const EXPERTISE_ITEMS = [
  {
    title: 'Diagnóstico de Tráfego',
    text: 'Auditoria de campanhas, funis e estrutura de conta para identificar desperdícios e oportunidades imediatas de escala.',
    points: ['Mapeamento de CAC por canal', 'Plano de testes em 30 dias', 'Matriz de público e oferta'],
  },
  {
    title: 'Arquitetura de Conversão',
    text: 'Criamos páginas com narrativa comercial, hierarquia visual clara e performance técnica para reduzir fricção no funil.',
    points: ['UX de alta legibilidade', 'Copy orientada a objeções', 'Core Web Vitals otimizados'],
  },
  {
    title: 'Motor Criativo e Video',
    text: 'Produção contínua de vídeos e criativos para manter volume de testes e frescor de mensagem em escala.',
    points: ['Roteiro e direção criativa', 'Adaptações por formato e canal', 'Iteração rápida por resultado'],
  },
  {
    title: 'Inteligência de Crescimento',
    text: 'Consolidamos dados de aquisição e conversão para decidir onde investir, pausar e acelerar com segurança.',
    points: ['Leitura semanal de dados', 'Priorização de alavancas', 'Roadmap de crescimento trimestral'],
  },
]

function ExpertiseSection() {
  return (
    <section>
      <h2 className="max-w-4xl font-serif text-4xl leading-tight md:text-5xl">
        O que a Ascenza executa na prática, todos os meses.
      </h2>

      <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2">
        {EXPERTISE_ITEMS.map((item) => (
          <article key={item.title} className="rounded-sm border border-black/10 p-7">
            <h3 className="font-serif text-3xl leading-tight">{item.title}</h3>
            <p className="mt-4 text-sm leading-relaxed text-muted md:text-base">{item.text}</p>
            <ul className="mt-5 space-y-2 text-sm text-graphite/90 md:text-base">
              {item.points.map((point) => (
                <li key={point} className="flex items-start gap-2">
                  <span className="mt-[0.5em] h-1.5 w-1.5 rounded-full bg-graphite/70" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
}

export default ExpertiseSection
