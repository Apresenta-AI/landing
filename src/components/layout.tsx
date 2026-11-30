import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { MotionConfig } from 'motion/react'
import { Header } from './sections/header'
import { Footer } from './sections/footer'
import { ScrollProgress } from './magicui/scroll-progress'
import { ReleasesProvider } from '@/hooks/releases-context'
import { applySeo } from '@/lib/seo'

function ScrollManager() {
  const { pathname, hash, key } = useLocation()
  useEffect(() => {
    applySeo(pathname)
  }, [pathname])
  useEffect(() => {
    if (hash) {
      const id = hash.slice(1)
      const t = setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }, 60)
      return () => clearTimeout(t)
    }
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [pathname, hash, key])
  return null
}

export function Layout() {
  return (
    <MotionConfig reducedMotion="user">
    <ReleasesProvider>
      <a
        href="#conteudo"
        className="sr-only z-[60] rounded-full bg-card px-4 py-2 font-semibold shadow-card focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Pular para o conteúdo
      </a>
      <ScrollProgress />
      <ScrollManager />
      <Header />
      <div className="flex min-h-svh flex-col">
        <main id="conteudo" tabIndex={-1} className="flex-1 focus:outline-none">
          <Outlet />
        </main>
        <Footer />
      </div>
    </ReleasesProvider>
    </MotionConfig>
  )
}
