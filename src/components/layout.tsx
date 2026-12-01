import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { MotionConfig } from 'motion/react'
import { CosmosNav } from './cosmos/nav'
import { Footer } from './sections/footer'
import { ScrollProgress } from './magicui/scroll-progress'
import { applySeo } from '@/lib/seo'
import { useLang, useMsgs } from '@/i18n'

const SKIP = { pt: 'Pular para o conteúdo', en: 'Skip to content', es: 'Saltar al contenido' }

function ScrollManager() {
  const { pathname, hash, key } = useLocation()
  const { locale } = useLang()
  useEffect(() => {
    applySeo(pathname, locale)
  }, [pathname, locale])
  useEffect(() => {
    if (hash) {
      const id = hash.slice(1)
      const t = setTimeout(() => {
        const el = document.getElementById(id)
        if (!el) return
        el.scrollIntoView({ behavior: 'smooth', block: 'start' })
        // o foco acompanha a rolagem: o próximo Tab continua na seção, não volta ao topo (2.4.3)
        if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1')
        el.focus({ preventScroll: true })
      }, 60)
      return () => clearTimeout(t)
    }
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [pathname, hash, key])
  return null
}

export function Layout() {
  const skip = useMsgs(SKIP)
  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#conteudo"
        className="sr-only z-[60] rounded-full bg-card px-4 py-2 font-semibold shadow-card focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        {skip}
      </a>
      <ScrollProgress />
      <ScrollManager />
      <div className="relative flex min-h-svh flex-col">
        {/* o menu fica antes do <main> (landmark banner; o "Pular para o conteúdo" passa por ele) e
            flutua sobre o topo da página, que já reserva a altura dele */}
        <div className="absolute inset-x-0 top-0 z-40">
          <CosmosNav />
        </div>
        <main id="conteudo" tabIndex={-1} className="flex-1 focus:outline-none">
          <Outlet />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  )
}
