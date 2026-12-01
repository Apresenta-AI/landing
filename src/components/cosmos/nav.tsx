import { forwardRef, useEffect, useRef, useState, type ComponentPropsWithoutRef } from 'react'
import {
  Accessibility,
  ArrowLeft,
  ArrowRight,
  BarChart3,
  ChevronRight,
  GraduationCap,
  Hand,
  HelpCircle,
  Menu,
  MessageCircleQuestion,
  Mic,
  Presentation,
  Smartphone,
  X,
  type LucideIcon,
} from 'lucide-react'
import { asset } from '@/lib/asset'
import { cn } from '@/lib/utils'
import { deckUrl } from '@/content/landing'
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from '@/components/ui/navigation-menu'
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { Button } from '@/components/ui/button'
import { LanguageSwitcher, useMsgs } from '@/i18n'

/*
 * Barra do topo como a da Wise: na cor do hero, três menus que abrem um painel branco de largura
 * total (cartão com imagem à esquerda + colunas de links com ícones), a página atrás fica
 * desfocada; "Ajuda" solto e a pílula cheia à direita. No celular, um painel de tela
 * cheia com itens que abrem submenus e o botão principal fixo embaixo.
 * Feito com o Navigation Menu e o Sheet do shadcn/ui.
 */

interface NavLink {
  label: string
  href: string
  icon: LucideIcon
  external?: boolean
}
interface NavMenu {
  id: string
  label: string
  card: { image: string; title: string; body: string; href: string; cta: string }
  columns: { title: string; links: NavLink[] }[]
}


const MENUS_MSGS: { pt: NavMenu[]; en: NavMenu[]; es: NavMenu[] } = {
  pt: [
    {
      id: 'recursos',
      label: 'Recursos',
      card: {
        image: 'assets/hero/oficina-adt-06.jpg',
        title: 'Apresentações que conversam',
        body: 'A plateia responde, pergunta e acompanha pelo próprio celular, sem app e sem login.',
        href: '#recursos',
        cta: 'Explorar',
      },
      columns: [
        {
          title: 'Para quem assiste',
          links: [
            { label: 'Enquetes e quiz ao vivo', href: '#recursos', icon: BarChart3 },
            { label: 'Perguntas sem se expor', href: '#recursos', icon: MessageCircleQuestion },
            { label: 'Explicar mais devagar', href: '#recursos', icon: Hand },
            { label: 'Leitor de tela e baixa visão', href: '#acessibilidade', icon: Accessibility },
          ],
        },
        {
          title: 'Para quem apresenta',
          links: [
            { label: 'Passe os slides pelo celular', href: '#recursos', icon: Smartphone },
            { label: 'Veja uma apresentação real', href: deckUrl('apresenta'), icon: Presentation, external: true },
          ],
        },
      ],
    },
    {
      id: 'para-quem',
      label: 'Para quem',
      card: {
        image: 'assets/hero/oficina-adt-01.jpg',
        title: 'Dois modos',
        body: 'Modo aula para a turma que você conhece, modo palestra para uma plateia de centenas.',
        href: '#para-quem',
        cta: 'Explorar',
      },
      columns: [
        {
          title: 'Modos',
          links: [
            { label: 'Modo aula', href: '#para-quem', icon: GraduationCap },
            { label: 'Modo palestra', href: '#para-quem', icon: Mic },
          ],
        },
      ],
    },
    {
      id: 'exemplos',
      label: 'Exemplos',
      card: {
        image: 'assets/hero/electron-02.jpg',
        title: 'Apresentações reais',
        body: 'Abra uma apresentação que já foi para a frente de uma plateia e participe pelo celular.',
        href: '#exemplos',
        cta: 'Ver exemplos',
      },
      columns: [
        {
          title: 'Abrir uma apresentação',
          links: [
            { label: 'Digital Learning Week Rio 2026', href: deckUrl('dlw-rio'), icon: Presentation, external: true },
            { label: 'Oficina ADT Studio', href: deckUrl('oficina-adt'), icon: Presentation, external: true },
            { label: 'Seminário Electron (IFAL)', href: deckUrl('electron'), icon: Presentation, external: true },
          ],
        },
        {
          title: 'Mais',
          links: [{ label: 'Perguntas frequentes', href: '#faq', icon: HelpCircle }],
        },
      ],
    },
  ],
  en: [
    {
      id: 'recursos',
      label: 'Features',
      card: {
        image: 'assets/hero/oficina-adt-06.jpg',
        title: 'Presentations that talk back',
        body: 'The audience answers, asks and follows along on their own phone, with no app and no login.',
        href: '#recursos',
        cta: 'Explore',
      },
      columns: [
        {
          title: 'For the audience',
          links: [
            { label: 'Live polls and quizzes', href: '#recursos', icon: BarChart3 },
            { label: 'Ask without being exposed', href: '#recursos', icon: MessageCircleQuestion },
            { label: 'Ask to slow down', href: '#recursos', icon: Hand },
            { label: 'Screen reader and low vision', href: '#acessibilidade', icon: Accessibility },
          ],
        },
        {
          title: 'For the presenter',
          links: [
            { label: 'Change slides from your phone', href: '#recursos', icon: Smartphone },
            { label: 'See a real presentation', href: deckUrl('apresenta'), icon: Presentation, external: true },
          ],
        },
      ],
    },
    {
      id: 'para-quem',
      label: "Who it's for",
      card: {
        image: 'assets/hero/oficina-adt-01.jpg',
        title: 'Two modes',
        body: 'Class mode for a group you know, talk mode for an audience of hundreds.',
        href: '#para-quem',
        cta: 'Explore',
      },
      columns: [
        {
          title: 'Modes',
          links: [
            { label: 'Class mode', href: '#para-quem', icon: GraduationCap },
            { label: 'Talk mode', href: '#para-quem', icon: Mic },
          ],
        },
      ],
    },
    {
      id: 'exemplos',
      label: 'Examples',
      card: {
        image: 'assets/hero/electron-02.jpg',
        title: 'Real presentations',
        body: 'Open a presentation that has already faced an audience and join in from your phone.',
        href: '#exemplos',
        cta: 'See examples',
      },
      columns: [
        {
          title: 'Open a presentation',
          links: [
            { label: 'Digital Learning Week Rio 2026', href: deckUrl('dlw-rio'), icon: Presentation, external: true },
            { label: 'ADT Studio Workshop', href: deckUrl('oficina-adt'), icon: Presentation, external: true },
            { label: 'Electron Seminar (IFAL)', href: deckUrl('electron'), icon: Presentation, external: true },
          ],
        },
        {
          title: 'More',
          links: [{ label: 'FAQ', href: '#faq', icon: HelpCircle }],
        },
      ],
    },
  ],
  es: [
    {
      id: 'recursos',
      label: 'Funciones',
      card: {
        image: 'assets/hero/oficina-adt-06.jpg',
        title: 'Presentaciones que conversan',
        body: 'El público responde, pregunta y sigue todo desde su propio celular, sin app y sin login.',
        href: '#recursos',
        cta: 'Explorar',
      },
      columns: [
        {
          title: 'Para quien asiste',
          links: [
            { label: 'Encuestas y quiz en vivo', href: '#recursos', icon: BarChart3 },
            { label: 'Preguntar sin exponerse', href: '#recursos', icon: MessageCircleQuestion },
            { label: 'Pedir que vaya más despacio', href: '#recursos', icon: Hand },
            { label: 'Lector de pantalla y baja visión', href: '#acessibilidade', icon: Accessibility },
          ],
        },
        {
          title: 'Para quien presenta',
          links: [
            { label: 'Pasa las diapositivas desde el celular', href: '#recursos', icon: Smartphone },
            { label: 'Mira una presentación real', href: deckUrl('apresenta'), icon: Presentation, external: true },
          ],
        },
      ],
    },
    {
      id: 'para-quem',
      label: 'Para quién',
      card: {
        image: 'assets/hero/oficina-adt-01.jpg',
        title: 'Dos modos',
        body: 'Modo clase para el grupo que conoces, modo charla para un público de cientos.',
        href: '#para-quem',
        cta: 'Explorar',
      },
      columns: [
        {
          title: 'Modos',
          links: [
            { label: 'Modo clase', href: '#para-quem', icon: GraduationCap },
            { label: 'Modo charla', href: '#para-quem', icon: Mic },
          ],
        },
      ],
    },
    {
      id: 'exemplos',
      label: 'Ejemplos',
      card: {
        image: 'assets/hero/electron-02.jpg',
        title: 'Presentaciones reales',
        body: 'Abre una presentación que ya estuvo frente a un público y participa desde el celular.',
        href: '#exemplos',
        cta: 'Ver ejemplos',
      },
      columns: [
        {
          title: 'Abrir una presentación',
          links: [
            { label: 'Digital Learning Week Rio 2026', href: deckUrl('dlw-rio'), icon: Presentation, external: true },
            { label: 'Taller ADT Studio', href: deckUrl('oficina-adt'), icon: Presentation, external: true },
            { label: 'Seminario Electron (IFAL)', href: deckUrl('electron'), icon: Presentation, external: true },
          ],
        },
        {
          title: 'Más',
          links: [{ label: 'Preguntas frecuentes', href: '#faq', icon: HelpCircle }],
        },
      ],
    },
  ],
}

const MSGS = {
  pt: { help: 'Ajuda', cta: 'Quero testar', menu: 'Menu', closeMenu: 'Fechar menu', back: 'Voltar', home: 'Apresenta.ai, início', main: 'Principal', newTab: ' (abre em nova aba)' },
  en: { help: 'Help', cta: 'Try it', menu: 'Menu', closeMenu: 'Close menu', back: 'Back', home: 'Apresenta.ai, home', main: 'Main', newTab: ' (opens in a new tab)' },
  es: { help: 'Ayuda', cta: 'Quiero probar', menu: 'Menú', closeMenu: 'Cerrar menú', back: 'Volver', home: 'Apresenta.ai, inicio', main: 'Principal', newTab: ' (se abre en una pestaña nueva)' },
}

const ext = (l: { external?: boolean }) => (l.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})

const FOCUS = 'focus-visible:!outline-solid focus-visible:!outline-2 focus-visible:!outline-offset-2 focus-visible:!outline-[oklch(0.5_0.24_295)]'

/**
 * Um link de menu. Repassa as props e a ref que o NavigationMenuLink do Radix injeta (asChild):
 * sem elas o Radix não registra o link na navegação por setas e quebra ao focar.
 */
const LinkRow = forwardRef<HTMLAnchorElement, { l: NavLink } & ComponentPropsWithoutRef<'a'>>(function LinkRow({ l, className, ...props }, ref) {
  const t = useMsgs(MSGS)
  return (
    <a
      ref={ref}
      href={l.href}
      {...ext(l)}
      {...props}
      className={cn('group/l flex !flex-row min-h-11 items-center !gap-3 rounded-xl !px-0 py-1.5 text-[16px] font-semibold text-[#1b1530]', FOCUS, className)}
    >
      <span className="grid size-7 shrink-0 place-items-center rounded-full bg-[#ece7ff] text-[oklch(0.45_0.22_295)] transition-colors group-hover/l:bg-[oklch(0.55_0.24_295)] group-hover/l:text-white">
        <l.icon className="size-4" aria-hidden="true" />
      </span>
      <span className="underline-offset-4 group-hover/l:underline">{l.label}</span>
      {l.external && <span className="sr-only">{t.newTab}</span>}
    </a>
  )
})

function MenuPanel({ m }: { m: NavMenu }) {
  return (
    <div className="mx-auto grid w-[min(110rem,100%-2.5rem)] grid-cols-[minmax(0,23rem)_1fr] gap-10 py-8">
      <NavigationMenuLink asChild>
        <a href={m.card.href} className={cn(FOCUS, "group/c flex !flex-col !gap-0 overflow-hidden rounded-2xl !p-0 border border-[#e6e1f3] bg-white text-[#1b1530] transition-shadow hover:shadow-[0_18px_40px_-20px_rgb(30_20_60/0.35)]")}>
          <img src={asset(m.card.image)} alt="" className="aspect-[16/9] w-full object-cover" />
          <span className="flex flex-col gap-2 p-5">
            <span className="text-[1.6rem] leading-none font-extrabold tracking-[-0.03em] uppercase">{m.card.title}</span>
            <span className="text-[15px] leading-relaxed text-[#4a4560]">{m.card.body}</span>
            <span className="mt-2 inline-flex items-center gap-1.5 font-semibold">
              {m.card.cta} <ArrowRight className="size-4 transition-transform group-hover/c:translate-x-0.5" aria-hidden="true" />
            </span>
          </span>
        </a>
      </NavigationMenuLink>
      <div className="grid auto-cols-[minmax(0,16rem)] grid-flow-col gap-10">
        {m.columns.map((c) => (
          <div key={c.title}>
            <p className="border-b border-[#e6e1f3] pb-3 text-[15px] text-[#5d5875]">{c.title}</p>
            <ul className="mt-4 grid gap-1">
              {c.links.map((l) => (
                <li key={l.label}>
                  <NavigationMenuLink asChild>
                    <LinkRow l={l} />
                  </NavigationMenuLink>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  )
}

export function CosmosNav() {
  const MENUS = useMsgs(MENUS_MSGS)
  const t = useMsgs(MSGS)
  const [open, setOpen] = useState('')
  const [sheet, setSheet] = useState(false)
  const [sub, setSub] = useState<string | null>(null)
  const active = open !== ''
  // menu da página aberto e a pessoa rola: fecha (senão as seções de baixo cobrem o painel)
  useEffect(() => {
    if (!active) return
    const y0 = window.scrollY
    const on = () => Math.abs(window.scrollY - y0) > 40 && setOpen('')
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [active])
  // celular: entrar/sair de um submenu leva o foco para "Voltar" ou de volta ao item que abriu
  const backRef = useRef<HTMLButtonElement>(null)
  const lastSub = useRef<string | null>(null)
  const listRef = useRef<HTMLUListElement>(null)
  useEffect(() => {
    if (!sheet) return
    if (sub) backRef.current?.focus()
    else if (lastSub.current) listRef.current?.querySelector<HTMLButtonElement>(`[data-sub="${lastSub.current}"]`)?.focus()
    lastSub.current = sub
  }, [sub, sheet])
  // celular: um link do painel fecha o painel e o foco vai para a seção (não volta ao botão Menu,
  // o que também desfazia a rolagem até a seção)
  const target = useRef<string | null>(null)
  const go = (href: string) => () => {
    target.current = href.startsWith('#') ? href : null
    setSheet(false)
    setSub(null)
  }
  const tone = active
    ? 'text-[#1b1530] hover:bg-[#ece7ff] focus-visible:bg-[#ece7ff] data-[state=open]:bg-[#ece7ff]'
    : 'text-[var(--nav-accent)] hover:bg-white/10 hover:text-white focus-visible:bg-white/10 data-[state=open]:bg-white/10'
  const subMenu = MENUS.find((m) => m.id === sub)
  return (
    <>
      {/* a página atrás do menu aberto fica escura e desfocada, como na Wise */}
      <div
        aria-hidden="true"
        className={cn('pointer-events-none fixed inset-0 z-20 bg-[#0b0a1a]/35 backdrop-blur-[6px] transition-opacity duration-200 motion-reduce:transition-none', active ? 'opacity-100' : 'opacity-0')}
      />
      <header className={cn('relative z-30 transition-colors duration-200 [--nav-accent:oklch(0.86_0.09_295)] motion-reduce:transition-none', active && 'bg-white')}>
        <div className="mx-auto flex h-[clamp(76px,5vw,104px)] w-[min(110rem,100%-2.5rem)] items-center gap-2">
          <a href="#conteudo" className="mr-2 flex shrink-0 items-center gap-2 rounded-full sm:mr-6 sm:gap-2.5" aria-label={t.home}>
            <img src={asset('assets/logo-64.png')} srcSet={`${asset('assets/logo-64.png')} 1x, ${asset('assets/logo-128.png')} 2x`} alt="" className="size-8" />
            <span className={cn('text-[18px] font-bold tracking-[-0.03em] sm:text-[20px]', active ? 'text-[#1b1530]' : 'text-white')}>
              Apresenta<span className={active ? 'text-[oklch(0.55_0.24_295)]' : 'text-[var(--nav-accent)]'}>.ai</span>
            </span>
          </a>

          <NavigationMenu value={open} onValueChange={setOpen} viewport={false} aria-label={t.main} className="static hidden max-w-none flex-none justify-start lg:flex">
            <NavigationMenuList className="justify-start">
              {MENUS.map((m) => (
                <NavigationMenuItem key={m.id} value={m.id} className="static">
                  <NavigationMenuTrigger className={cn('h-11 rounded-full bg-transparent px-3 text-[16px] font-semibold [&>svg]:hidden', tone)}>
                    {m.label}
                  </NavigationMenuTrigger>
                  <NavigationMenuContent className="!fixed !inset-x-0 !top-[clamp(76px,5vw,104px)] !mt-0 !w-auto !rounded-none !border-0 !border-t !border-[#ece7ff] !bg-white !p-0 !shadow-[0_24px_40px_-24px_rgb(11_10_26/0.5)]">
                    <MenuPanel m={m} />
                  </NavigationMenuContent>
                </NavigationMenuItem>
              ))}
            </NavigationMenuList>
          </NavigationMenu>

          <div className="ml-auto flex items-center gap-1">
            <LanguageSwitcher tone={active ? 'light' : 'dark'} className="hidden lg:inline-flex" />
            <Button asChild variant="ghost" className={cn('hidden h-11 rounded-full px-3 text-[16px] font-semibold lg:inline-flex', tone)}>
              <a href="#faq">{t.help}</a>
            </Button>
            <Button
              asChild
              className={cn(
                'ml-1 h-11 rounded-full px-4 text-[15px] font-semibold whitespace-nowrap max-[359px]:hidden sm:px-5 sm:text-[16px]',
                active ? 'bg-[oklch(0.55_0.24_295)] text-white hover:bg-[oklch(0.5_0.24_295)]' : 'bg-[var(--nav-accent)] text-[#0b0a1a] hover:bg-[var(--nav-accent)] hover:brightness-110',
              )}
            >
              <a href="#contato">{t.cta}</a>
            </Button>

            {/* celular: painel de tela cheia com submenus, como na Wise */}
            <Sheet open={sheet} onOpenChange={(o) => { setSheet(o); if (!o) setSub(null) }}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="size-11 rounded-full text-white hover:bg-white/10 hover:text-white lg:hidden" aria-label={t.menu}>
                  <Menu className="size-6" aria-hidden="true" />
                </Button>
              </SheetTrigger>
              <SheetContent
                side="right"
                onCloseAutoFocus={(e) => {
                  const href = target.current
                  target.current = null
                  if (!href) return
                  e.preventDefault()
                  const el = document.querySelector<HTMLElement>(href)
                  if (!el) return
                  if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1')
                  el.scrollIntoView()
                  el.focus({ preventScroll: true })
                }}
                className="cosmos flex w-full max-w-none flex-col gap-0 border-0 bg-white p-0 text-[#1b1530] sm:max-w-none [&>button:last-child]:hidden">
                <div className="flex h-[76px] shrink-0 items-center justify-between border-b border-[#ece7ff] px-5">
                  {subMenu ? (
                    <button ref={backRef} type="button" onClick={() => setSub(null)} className="-ml-2 inline-flex min-h-11 items-center gap-2 rounded-full px-2 font-semibold">
                      <ArrowLeft className="size-5" aria-hidden="true" /> {t.back}
                    </button>
                  ) : (
                    <span className="flex items-center gap-2 text-[18px] font-bold tracking-[-0.03em]">
                      <img src={asset('assets/logo-64.png')} alt="" className="size-7" />
                      <span>
                        Apresenta<span className="text-[oklch(0.55_0.24_295)]">.ai</span>
                      </span>
                    </span>
                  )}
                  <SheetClose asChild>
                    <Button variant="ghost" size="icon" className="size-11 rounded-full" aria-label={t.closeMenu}>
                      <X className="size-6" aria-hidden="true" />
                    </Button>
                  </SheetClose>
                </div>
                <SheetTitle className="sr-only">{subMenu ? subMenu.label : t.menu}</SheetTitle>
                <nav aria-label={t.main} className="flex-1 overflow-y-auto px-5 py-4">
                  {subMenu ? (
                    <div className="grid gap-6">
                      <h2 className="text-[22px] font-bold tracking-[-0.02em]">{subMenu.label}</h2>
                      {subMenu.columns.map((c) => (
                        <div key={c.title}>
                          <p className="border-b border-[#e6e1f3] pb-2 text-[15px] text-[#5d5875]">{c.title}</p>
                          <ul className="mt-3 grid gap-1">
                            {c.links.map((l) => (
                              <li key={l.label}>
                                <LinkRow l={l} onClick={l.external ? undefined : go(l.href)} />
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <ul ref={listRef} className="grid">
                      {MENUS.map((m) => (
                        <li key={m.id}>
                          <button type="button" data-sub={m.id} onClick={() => setSub(m.id)} className="flex min-h-14 w-full items-center justify-between text-[18px] font-semibold">
                            {m.label} <ChevronRight className="size-5" aria-hidden="true" />
                          </button>
                        </li>
                      ))}
                      <li>
                        <a href="#faq" onClick={go('#faq')} className="flex min-h-14 items-center text-[18px] font-semibold">
                          {t.help}
                        </a>
                      </li>
                      <li className="flex min-h-14 items-center">
                        <LanguageSwitcher tone="light" className="-ml-3" />
                      </li>
                    </ul>
                  )}
                </nav>
                <div className="shrink-0 border-t border-[#ece7ff] p-5">
                  <Button asChild className="h-12 w-full rounded-full bg-[oklch(0.55_0.24_295)] text-[16px] font-semibold text-white hover:bg-[oklch(0.5_0.24_295)]">
                    <a href="#contato" onClick={go('#contato')}>
                      {t.cta}
                    </a>
                  </Button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>
    </>
  )
}
