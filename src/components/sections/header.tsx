import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Github, Menu, X } from 'lucide-react'
import { ThemeToggle } from '@/components/theme-toggle'
import { Logo } from '@/components/logo'
import { cn } from '@/lib/utils'
import { site } from '@/content'

/**
 * Barra do topo no estilo do site do ADT Studio: largura total, 72px, transparente
 * sobre o hero e branca com desfoque e linha fina depois de rolar. Some ao rolar
 * para baixo e volta ao rolar para cima (nunca some com foco dentro dela).
 */
export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const ref = useRef<HTMLElement>(null)
  const orgUrl = `https://github.com/${site.repo.owner}`

  const { search } = useLocation()
  // História com rolagem (#historia): barra sempre visível e sólida, o palco começa embaixo dela.
  // Página cosmos: sobre o hero escuro ([data-header-dark]) a barra fica transparente com texto claro.
  const [story, setStory] = useState(false)
  const [overDark, setOverDark] = useState(false)

  useEffect(() => {
    let last = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      const isStory = !!document.getElementById('historia')
      const darkEl = document.querySelector('[data-header-dark]')
      setStory(isStory)
      setOverDark(!!darkEl && darkEl.getBoundingClientRect().bottom > 72)
      setScrolled(y > 8)
      const focusInside = ref.current?.contains(document.activeElement)
      if (!isStory && y > 240 && y > last + 4 && !focusInside) setHidden(true)
      else if (y < last - 4 || y <= 240) setHidden(false)
      last = y
    }
    const t = setTimeout(onScroll, 50)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      clearTimeout(t)
      window.removeEventListener('scroll', onScroll)
    }
  }, [pathname, search])

  useEffect(() => setOpen(false), [pathname])

  const onDark = overDark && !open
  const solid = !onDark && (scrolled || open || story)
  const fg = onDark ? 'text-white' : 'text-foreground'
  return (
    <header
      ref={ref}
      onFocusCapture={() => setHidden(false)}
      className={cn(
        'fixed inset-x-0 top-0 z-50 [html[data-fixed-theme]_&]:hidden transition-[transform,opacity] duration-300 ease-out motion-reduce:transition-none',
        hidden && !open ? '-translate-y-full opacity-0' : 'translate-y-0 opacity-100',
      )}
    >
      <div
        className={cn(
          'border-b transition-[background-color,border-color] duration-300 motion-reduce:transition-none',
          solid ? 'border-border bg-background/85 backdrop-blur-xl' : onDark && scrolled ? 'border-white/10 bg-[#0b0a1a]/60 backdrop-blur-xl' : 'border-transparent bg-transparent',
        )}
      >
        <div className="mx-auto flex h-[72px] max-w-[75rem] items-center px-5 sm:px-8">
          <Link to="/" aria-label="Apresenta.ai, início" className="mr-8 flex shrink-0 items-center gap-2.5 rounded-full">
            <Logo className="size-8" />
            <span className={cn('font-display text-[19px] font-extrabold tracking-tight', fg)}>
              Apresenta<span className={onDark ? 'text-[oklch(0.83_0.15_65)]' : 'text-brand'}>.ai</span>
            </span>
          </Link>

          <nav aria-label="Principal" className="hidden items-center gap-0.5 md:flex">
            {site.nav.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                className={cn('inline-flex h-10 items-center rounded-full px-3.5 text-[15px] font-bold transition-colors', fg, onDark ? 'hover:text-white/80' : 'hover:text-link')}
              >
                {n.label}
              </Link>
            ))}
          </nav>

          <div className="ml-auto flex items-center gap-1">
            <a
              href={orgUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={cn('hidden h-10 items-center gap-2 rounded-full px-3 text-[15px] font-bold transition-colors sm:inline-flex', fg, onDark ? 'hover:bg-white/10' : 'hover:bg-muted')}
            >
              <Github className="size-[18px]" aria-hidden="true" />
              GitHub
              <span className="sr-only"> (nova aba)</span>
            </a>
            <span className={cn('[html[data-fixed-theme]_&]:hidden', onDark && 'text-white [&_button:hover]:bg-white/10 [&_button:hover]:text-white')}>
              <ThemeToggle />
            </span>
            <Link
              to="/#contato"
              className="ml-1 inline-flex h-11 items-center rounded-full bg-primary px-3.5 text-[14px] font-bold whitespace-nowrap text-primary-foreground shadow-[0_6px_16px_-8px_rgb(255_169_77/0.9)] transition-colors hover:bg-primary-hover sm:px-5 sm:text-[15px]"
            >
              <span className="min-[400px]:hidden">Testar</span>
              <span className="max-[399px]:hidden">Quero testar</span>
            </Link>
            <button
              type="button"
              className={cn('ml-1 inline-flex size-10 items-center justify-center rounded-full md:hidden', fg, onDark ? 'hover:bg-white/10' : 'hover:bg-muted')}
              aria-label="Menu"
              aria-expanded={open}
              aria-controls="menu-celular"
              onClick={() => setOpen((o) => !o)}
            >
              {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
            </button>
          </div>
        </div>

        {open && (
          <nav id="menu-celular" aria-label="Principal" className="border-t border-border px-5 pt-2 pb-4 md:hidden">
            {site.nav.map((n) => (
              <Link key={n.to} to={n.to} className="flex min-h-12 items-center text-[17px] font-bold text-foreground">
                {n.label}
              </Link>
            ))}
            <a href={orgUrl} target="_blank" rel="noopener noreferrer" className="flex min-h-12 items-center gap-2 text-[17px] font-bold text-foreground">
              <Github className="size-5" aria-hidden="true" /> GitHub
            </a>
          </nav>
        )}
      </div>
    </header>
  )
}
