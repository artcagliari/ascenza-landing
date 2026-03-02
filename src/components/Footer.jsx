function Footer() {
  return (
    <footer className="mt-14 bg-graphite text-white">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-gutter py-16 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-serif text-4xl leading-none md:text-5xl">Ascenza</p>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-white/75 md:text-base">
            Marketing de performance com execução integrada em tráfego, sites,
            video maker e criativos para marcas que querem crescer com controle.
          </p>
        </div>

        <div className="text-sm leading-relaxed text-white/80 md:text-right">
          <p>Operação full-service para crescimento contínuo.</p>
          <a
            href="https://wa.me/5554996656386?text=Ol%C3%A1%2C%20quero%20falar%20com%20a%20Ascenza."
            className="mt-2 inline-block rounded border border-white/30 px-4 py-2 text-xs font-medium uppercase tracking-[0.16em] text-white transition hover:border-white/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-graphite"
          >
            Contate-nos: (54) 99665-6386
          </a>
        </div>
      </div>
    </footer>
  )
}

export default Footer
