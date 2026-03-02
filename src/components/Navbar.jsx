import { motion as Motion } from 'framer-motion'
import { useScrollProgress } from '../hooks/useScrollProgress'

const NAV_LINKS = [
  { href: '#servicos', label: 'Serviços' },
  { href: '#metodologia', label: 'Método' },
  { href: '#atuacao', label: 'Atuação' },
  { href: '#dados', label: 'Dados' },
  { href: '#faq', label: 'FAQ' },
]

function Navbar() {
  const scrollProgress = useScrollProgress()

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-black/5 bg-white/80 backdrop-blur-md">
      <Motion.div
        aria-hidden="true"
        className="h-[2px] origin-left bg-graphite"
        style={{ scaleX: scrollProgress }}
      />

      <nav
        aria-label="Navegação principal"
        className="mx-auto flex h-[68px] w-full max-w-6xl items-center justify-between px-gutter"
      >
        <a
          href="#conteudo-principal"
          className="font-serif text-2xl tracking-editorial text-graphite"
        >
          Ascenza
        </a>

        <ul className="flex items-center gap-5 text-sm font-medium text-graphite/80">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="rounded px-2 py-1 transition hover:text-graphite focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-graphite"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li className="hidden sm:block">
            <a
              href="https://wa.me/5554996656386?text=Ol%C3%A1%2C%20quero%20falar%20com%20a%20Ascenza."
              className="rounded border border-graphite/20 px-3 py-1.5 text-xs uppercase tracking-[0.14em] text-graphite transition hover:border-graphite/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-graphite"
            >
              Contate-nos
            </a>
          </li>
        </ul>
      </nav>
    </header>
  )
}

export default Navbar
