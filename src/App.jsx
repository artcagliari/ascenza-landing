import { Suspense, lazy } from 'react'
import { AnimatePresence, motion as Motion, useReducedMotion } from 'framer-motion'
import Footer from './components/Footer'
import Hero from './components/Hero'
import Navbar from './components/Navbar'
import SectionReveal from './components/SectionReveal'

const ServicesGrid = lazy(() => import('./components/ServicesGrid'))
const ExpertiseSection = lazy(() => import('./components/ExpertiseSection'))
const MethodologyScroll = lazy(() => import('./components/MethodologyScroll'))
const StatsTrust = lazy(() => import('./components/StatsTrust'))
const FAQSection = lazy(() => import('./components/FAQSection'))

function SectionFallback() {
  return (
    <div
      className="mx-auto w-full max-w-6xl animate-pulse px-gutter py-20"
      aria-hidden="true"
    >
      <div className="h-6 w-40 rounded bg-black/10" />
      <div className="mt-6 h-28 rounded bg-black/5" />
    </div>
  )
}

function App() {
  const reduceMotion = useReducedMotion()

  return (
    <div className="bg-paper font-sans text-graphite">
      <a
        href="#conteudo-principal"
        className="sr-only focus:not-sr-only focus:absolute focus:left-3 focus:top-3 focus:z-[100] focus:rounded-md focus:bg-graphite focus:px-4 focus:py-2 focus:text-white"
      >
        Pular para o conteúdo principal
      </a>

      <Navbar />

      <AnimatePresence mode="wait">
        <Motion.main
          id="conteudo-principal"
          key="ascenza-main"
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={reduceMotion ? {} : { opacity: 1 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="pt-20"
        >
          <Hero />

          <Suspense fallback={<SectionFallback />}>
            <SectionReveal id="servicos" eyebrow="Serviços">
              <ServicesGrid />
            </SectionReveal>
          </Suspense>

          <Suspense fallback={<SectionFallback />}>
            <SectionReveal id="metodologia" eyebrow="Método">
              <MethodologyScroll />
            </SectionReveal>
          </Suspense>

          <Suspense fallback={<SectionFallback />}>
            <SectionReveal id="atuacao" eyebrow="Atuação Mensal">
              <ExpertiseSection />
            </SectionReveal>
          </Suspense>

          <Suspense fallback={<SectionFallback />}>
            <SectionReveal id="dados" eyebrow="Dados e Confiança">
              <StatsTrust />
            </SectionReveal>
          </Suspense>

          <Suspense fallback={<SectionFallback />}>
            <SectionReveal id="faq" eyebrow="FAQ Estrategico">
              <FAQSection />
            </SectionReveal>
          </Suspense>

          <Footer />
        </Motion.main>
      </AnimatePresence>
    </div>
  )
}

export default App
