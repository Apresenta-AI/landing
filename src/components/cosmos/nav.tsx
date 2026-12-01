import { useState } from 'react'
import {
  Accessibility,
  ArrowLeft,
  ArrowRight,
  BarChart3,
  Briefcase,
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
import { RUNTIME_URL, deckUrl } from '@/content/landing'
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

/*
 * Barra do topo como a da Wise: na cor do hero, três menus que abrem um painel branco de largura
 * total (cartão com imagem à esquerda + colunas de links com ícones), a página atrás fica
 * desfocada; "Ajuda" e "Entrar" soltos e a pílula cheia à direita. No celular, um painel de tela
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

const JOIN = `${RUNTIME_URL}/aluno`

const MENUS: NavMenu[] = [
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
      title: 'Para qualquer sala',
      body: 'Na aula, na palestra ou na reunião: a mesma ferramenta, do jeito de cada pessoa.',
      href: '#para-quem',
      cta: 'Explorar',
    },
    columns: [
      {
        title: 'Onde usar',
        links: [
          { label: 'Sala de aula', href: '#para-quem', icon: GraduationCap },
          { label: 'Palestras e eventos', href: '#para-quem', icon: Mic },
          { label: 'Empresas e treinamentos', href: '#para-quem', icon: Briefcase },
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
]

const ext = (l: { external?: boolean }) => (l.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})

function LinkRow({ l, onClick }: { l: NavLink; onClick?: () => void }) {
  return (
    <a href={l.href} {...ext(l)} onClick={onClick} className="group/l flex !flex-row min-h-11 items-center !gap-3 rounded-xl !px-0 py-1.5 text-[16px] font-semibold text-[#1b1530]">
      <span className="grid size-7 shrink-0 place-items-center rounded-full bg-[#ece7ff] text-[oklch(0.45_0.22_295)] transition-colors group-hover/l:bg-[oklch(0.55_0.24_295)] group-hover/l:text-white">
        <l.icon className="size-4" aria-hidden="true" />
      </span>
      <span className="underline-offset-4 group-hover/l:underline">{l.label}</span>
      {l.external && <span className="sr-only"> (abre em nova aba)</span>}
    </a>
  )
}

function MenuPanel({ m }: { m: NavMenu }) {
  return (
    <div className="mx-auto grid w-[min(110rem,100%-2.5rem)] grid-cols-[minmax(0,23rem)_1fr] gap-10 py-8">
      <NavigationMenuLink asChild>
        <a href={m.card.href} className="group/c flex !flex-col !gap-0 overflow-hidden rounded-2xl !p-0 border border-[#e6e1f3] bg-white text-[#1b1530] transition-shadow hover:shadow-[0_18px_40px_-20px_rgb(30_20_60/0.35)]">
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
  const [open, setOpen] = useState('')
  const [sheet, setSheet] = useState(false)
  const [sub, setSub] = useState<string | null>(null)
  const active = open !== ''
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
          <a href="#conteudo" className="mr-2 flex shrink-0 items-center gap-2 rounded-full sm:mr-6 sm:gap-2.5" aria-label="Apresenta.ai, início">
            <img src={asset('assets/logo-64.png')} srcSet={`${asset('assets/logo-64.png')} 1x, ${asset('assets/logo-128.png')} 2x`} alt="" className="size-8" />
            <span className={cn('text-[18px] font-bold tracking-[-0.03em] sm:text-[20px]', active ? 'text-[#1b1530]' : 'text-white')}>
              Apresenta<span className={active ? 'text-[oklch(0.55_0.24_295)]' : 'text-[var(--nav-accent)]'}>.ai</span>
            </span>
          </a>

          <NavigationMenu value={open} onValueChange={setOpen} viewport={false} aria-label="Principal" className="static hidden max-w-none flex-none justify-start md:flex">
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
            <Button asChild variant="ghost" className={cn('hidden h-11 rounded-full px-3 text-[16px] font-semibold md:inline-flex', tone)}>
              <a href="#faq">Ajuda</a>
            </Button>
            <Button asChild variant="ghost" className={cn('hidden h-11 rounded-full px-3 text-[16px] font-semibold md:inline-flex', tone)}>
              <a href={JOIN} target="_blank" rel="noopener noreferrer">
                Entrar<span className="sr-only"> numa apresentação (abre em nova aba)</span>
              </a>
            </Button>
            <Button
              asChild
              className={cn(
                'ml-1 h-11 rounded-full px-4 text-[15px] font-semibold whitespace-nowrap sm:px-5 sm:text-[16px]',
                active ? 'bg-[oklch(0.55_0.24_295)] text-white hover:bg-[oklch(0.5_0.24_295)]' : 'bg-[var(--nav-accent)] text-[#0b0a1a] hover:bg-[var(--nav-accent)] hover:brightness-110',
              )}
            >
              <a href="#contato">Quero testar</a>
            </Button>

            {/* celular: painel de tela cheia com submenus, como na Wise */}
            <Sheet open={sheet} onOpenChange={(o) => { setSheet(o); if (!o) setSub(null) }}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="size-11 rounded-full text-white hover:bg-white/10 hover:text-white md:hidden" aria-label="Menu">
                  <Menu className="size-6" aria-hidden="true" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="cosmos flex w-full max-w-none flex-col gap-0 border-0 bg-white p-0 text-[#1b1530] sm:max-w-none [&>button:last-child]:hidden">
                <div className="flex h-[76px] shrink-0 items-center justify-between border-b border-[#ece7ff] px-5">
                  {subMenu ? (
                    <button type="button" onClick={() => setSub(null)} className="-ml-2 inline-flex min-h-11 items-center gap-2 rounded-full px-2 font-semibold">
                      <ArrowLeft className="size-5" aria-hidden="true" /> Voltar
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
                    <Button variant="ghost" size="icon" className="size-11 rounded-full" aria-label="Fechar menu">
                      <X className="size-6" aria-hidden="true" />
                    </Button>
                  </SheetClose>
                </div>
                <SheetTitle className="sr-only">{subMenu ? subMenu.label : 'Menu'}</SheetTitle>
                <nav aria-label="Principal" className="flex-1 overflow-y-auto px-5 py-4">
                  {subMenu ? (
                    <div className="grid gap-6">
                      <p className="text-[22px] font-bold tracking-[-0.02em]">{subMenu.label}</p>
                      {subMenu.columns.map((c) => (
                        <div key={c.title}>
                          <p className="border-b border-[#e6e1f3] pb-2 text-[15px] text-[#5d5875]">{c.title}</p>
                          <ul className="mt-3 grid gap-1">
                            {c.links.map((l) => (
                              <li key={l.label}>
                                <LinkRow l={l} onClick={() => setSheet(false)} />
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <ul className="grid">
                      {MENUS.map((m) => (
                        <li key={m.id}>
                          <button type="button" onClick={() => setSub(m.id)} className="flex min-h-14 w-full items-center justify-between text-[18px] font-semibold">
                            {m.label} <ChevronRight className="size-5" aria-hidden="true" />
                          </button>
                        </li>
                      ))}
                      <li>
                        <a href="#faq" onClick={() => setSheet(false)} className="flex min-h-14 items-center text-[18px] font-semibold">
                          Ajuda
                        </a>
                      </li>
                      <li>
                        <a href={JOIN} target="_blank" rel="noopener noreferrer" className="flex min-h-14 items-center text-[18px] font-semibold">
                          Entrar<span className="sr-only"> numa apresentação (abre em nova aba)</span>
                        </a>
                      </li>
                    </ul>
                  )}
                </nav>
                <div className="shrink-0 border-t border-[#ece7ff] p-5">
                  <Button asChild className="h-12 w-full rounded-full bg-[oklch(0.55_0.24_295)] text-[16px] font-semibold text-white hover:bg-[oklch(0.5_0.24_295)]">
                    <a href="#contato" onClick={() => setSheet(false)}>
                      Quero testar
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
