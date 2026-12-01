import { type ReactNode, useLayoutEffect, useState } from 'react'
import { useReducedMotion } from 'motion/react'
import { CylinderCarousel } from '@/components/motion/cylinder-carousel'
import { StarsBackground } from '@/components/ui/stars-background'
import { ShootingStars } from '@/components/ui/shooting-stars'
import { NavigationMenu, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, navigationMenuTriggerStyle } from '@/components/ui/navigation-menu'
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { Button } from '@/components/ui/button'
import {
  Accessibility,
  ArrowRight,
  BarChart3,
  Check,
  ExternalLink,
  EyeOff,
  Gauge,
  Hand,
  Languages,
  Menu,
  MessageCircleQuestion,
  Pause,
  Play,
  QrCode,
  Smartphone,
  Sparkles,
  Users,
} from 'lucide-react'
import { asset } from '@/lib/asset'
import { cn } from '@/lib/utils'
import { RUNTIME_URL, deckUrl, examples, faq, hero, numbers } from '@/content/landing'
import { site } from '@/content'
import { useGithubUsers } from '@/hooks/use-github-users'
import { ContactForm, Faq } from '@/components/landing/contact'
import { DaySky, Glows, Horizon, Nebula, Puff, RingedPlanet, Space, Sparkle, Stars } from './space'
import { HistoriaTour, RoomStill } from './historia'
import { useHomeVariants } from '@/lab/home-lab'
import type { RoomId } from '@/components/landing/story/data'

/*
 * Página inicial "cosmos": estrutura no estilo da Gamma (hero centralizado com faixa de slides,
 * linhas de recurso alternadas com painel escuro, cartões por público, números, FAQ, CTA final),
 * com o tema "espaço" do app no lugar do céu. A página é um céu só, com duas passagens:
 * noite (hero) → amanhecer → dia (recursos, públicos, faixa de órbita) → anoitecer → noite (exemplos
 * no horizonte de um planeta, números, FAQ, formulário, equipe e rodapé). As passagens são curtas, com
 * um banco de nuvens, e o conteúdo da seção seguinte já começa dentro delas. No tema escuro,
 * cada seção tem a sua nebulosa (cor e posição). Tudo o que aparece nas telas é captura real.
 */


function Pill({ children, dark }: { children: ReactNode; dark?: boolean }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[13px] font-semibold',
        dark
          ? 'bg-white/10 text-white ring-1 ring-white/20 backdrop-blur'
          : 'bg-[color-mix(in_oklch,var(--cos-violet)_12%,transparent)] text-[var(--cos-violet-ink)] ring-1 ring-[color-mix(in_oklch,var(--cos-violet)_18%,transparent)]',
      )}
    >
      {children}
    </span>
  )
}

/** Abertura de seção: chip + título centralizado (como a Gamma). */
function SectionHead({
  id,
  chip,
  icon: Icon = Sparkles,
  children,
  lead,
  dark,
  align = 'center',
}: {
  id: string
  chip: string
  icon?: typeof Sparkles
  children: ReactNode
  lead?: ReactNode
  dark?: boolean
  align?: 'center' | 'left'
}) {
  return (
    <div className={cn(align === 'center' ? 'mx-auto max-w-4xl text-center' : 'max-w-xl')}>
      <Pill dark={dark}>
        <Icon className="size-3.5" aria-hidden="true" /> {chip}
      </Pill>
      <h2
        id={id}
        className={cn(
          'mt-5 text-[clamp(2.25rem,5vw,4rem)] leading-[1.04] font-semibold tracking-[-0.035em] text-balance',
          dark && 'text-white',
        )}
      >
        {children}
      </h2>
      {lead && <p className={cn('mt-5 text-lg text-pretty', dark ? 'text-[#cfcce6]' : 'text-muted-foreground')}>{lead}</p>}
    </div>
  )
}

/** Celular com uma captura real. */
function Phone({ src, alt, className, tilt = 0 }: { src: string; alt: string; className?: string; tilt?: number }) {
  return (
    <div
      className={cn('rounded-[2rem] border-[7px] border-[#16142b] bg-[#16142b] shadow-[0_30px_60px_-20px_rgb(0_0_0/0.6)] ring-1 ring-white/10', className)}
      style={{ transform: tilt ? `rotate(${tilt}deg)` : undefined }}
    >
      <img src={asset(src)} alt={alt} loading="lazy" className="block aspect-[390/844] w-full rounded-[1.55rem] bg-white object-cover object-top" />
    </div>
  )
}

/** Janela do projetor (navegador) com um slide real. */
function Screen({ src, alt, className }: { src: string; alt: string; className?: string }) {
  return (
    <div className={cn('overflow-hidden rounded-2xl bg-[#16142b] p-1.5 shadow-[0_40px_80px_-30px_rgb(0_0_0/0.7)] ring-1 ring-white/10', className)}>
      <div className="flex items-center gap-1.5 px-2.5 pt-1 pb-2" aria-hidden="true">
        <span className="size-2.5 rounded-full bg-white/20" />
        <span className="size-2.5 rounded-full bg-white/20" />
        <span className="size-2.5 rounded-full bg-white/20" />
      </div>
      <img src={asset(src)} alt={alt} loading="lazy" className="block aspect-video w-full rounded-xl object-cover" />
    </div>
  )
}

/** Esmaece a borda de uma seção escura até a cor exata da noite, para emendar sem linha. */

/* ------------------------------------------------------------------ hero */

/** Slides do hero: os do tema do Apresenta.ai misturados com os de apresentações reais. */
const HERO_SLIDES = [
  { src: 'assets/hero/oficina-adt-01.jpg', alt: 'Capa da Oficina ADT Studio, desenhada como um quadro de sala de aula' },
  { src: 'assets/hero/electron-02.jpg', alt: 'Capa do seminário de Electron, numa área de trabalho com um mascote' },
  { src: 'assets/hero/dlw-rio-01.jpg', alt: 'Capa da palestra na Digital Learning Week Rio 2026' },
  { src: 'assets/hero/oficina-adt-15.jpg', alt: 'Slide com o número 2.458 mil matrículas de estudantes da educação especial' },
  { src: 'assets/hero/electron-06.jpg', alt: 'Slide “Pois é: todos são feitos com Electron”, com ícones de apps' },
  { src: 'assets/hero/dlw-rio-08.jpg', alt: 'Slide “Nossa taxonomia do livro didático digital”' },
  { src: 'assets/decks/ap-capa.jpg', alt: 'Capa “Não apresente slides. Dê aulas vivas.”, no tema do Apresenta.ai' },
  { src: 'assets/hero/oficina-adt-06.jpg', alt: 'Enquete “O que te trouxe a esta oficina?” num mural de cortiça' },
  { src: 'assets/hero/electron-33.jpg', alt: 'Slide “Lembram do Pomodoro? Agora, o app de verdade.”' },
  { src: 'assets/hero/dlw-rio-11.jpg', alt: 'Slide final “Obrigado! Perguntas?”, com mãos levantadas' },
  { src: 'assets/hero/oficina-adt-64.jpg', alt: 'Slide “O que é uma boa descrição de imagem”, com uma cadeia alimentar ilustrada' },
  { src: 'assets/hero/electron-20.jpg', alt: 'Slide “Ao vivo, nesta tela”, com o app Pomodoro' },
  { src: 'assets/hero/oficina-adt-24.jpg', alt: 'Slide “D2: WCAG e formatos digitais”' },
  { src: 'assets/hero/dlw-rio-05.jpg', alt: 'Slide “Aprimorar o fluxo de trabalho do PNLD”' },
  { src: 'assets/hero/oficina-adt-87.jpg', alt: 'Slide final “Obrigado!” no quadro da Oficina ADT Studio' },
]

/**
 * Faixa de slides do hero: o Cylinder Carousel do beUI no modo "convexo" (o slide do meio maior e
 * mais alto, os das pontas menores, como a roda de slides da Gamma). Gira sozinho, dá para arrastar,
 * e para com o botão de pausa ou com movimento reduzido.
 */
function SlideArc({ still }: { still: boolean }) {
  const reduce = !!useReducedMotion()
  const [vw, setVw] = useState(1440)
  useLayoutEffect(() => {
    const on = () => setVw(window.innerWidth)
    on()
    window.addEventListener('resize', on)
    return () => window.removeEventListener('resize', on)
  }, [])
  const narrow = vw < 768
  return (
    <div className="relative">
      <h2 className="sr-only">Slides feitos com o Apresenta.ai</h2>
      <CylinderCarousel
        variant="convex"
        key={narrow ? 'n' : 'w'}
        // como a faixa da Gamma: slides quase do mesmo tamanho, lado a lado, e as pontas
        // descendo e girando um pouco, como numa roda vista de cima
        itemSize={narrow ? 300 : 1400}
        visibleItems={narrow ? 1 : 3}
        fill={narrow ? 0.8 : 0.7}
        minScale={0.94}
        tilt={narrow ? 6 : 7}
        arc={narrow ? 24 : Math.round(vw * 0.035)}
        height={narrow ? 210 : Math.round(vw * 0.17)}
        autoRotate={!still && !reduce}
        autoRotateSpeed={0.1}
        snap={false}
        defaultIndex={1}
        labels={{ roleDescription: 'carrossel de slides' }}
        className="w-full"
      >
        {HERO_SLIDES.map((s) => (
          <div key={s.src} className="grid size-full place-items-center">
            <img
              src={asset(s.src)}
              alt={s.alt}
              draggable={false}
              className="aspect-video w-full rounded-[clamp(12px,1vw,22px)] object-cover shadow-[0_30px_60px_-20px_rgb(0_0_0/0.75),0_0_0_1px_rgb(255_255_255/0.12)] select-none"
            />
          </div>
        ))}
      </CylinderCarousel>
    </div>
  )
}

/** Barra do topo no estilo da Wise, com o Navigation Menu e o Sheet do shadcn/ui. */
function CosmosNav() {
  const join = `${RUNTIME_URL}/aluno`
  const links = [
    { href: '#recursos', label: 'Recursos' },
    { href: '#para-quem', label: 'Para quem' },
    { href: '#exemplos', label: 'Exemplos' },
  ]
  const accent = 'text-[var(--nav-accent)] hover:bg-white/10 hover:text-white focus:bg-white/10 focus:text-white'
  return (
    <header className="relative z-30 [--nav-accent:oklch(0.86_0.09_295)]">
      <div className="mx-auto flex h-[clamp(76px,5vw,104px)] w-[min(110rem,100%-2.5rem)] items-center gap-2">
        <a href="#conteudo" className="mr-2 flex shrink-0 items-center gap-2 rounded-full sm:mr-6 sm:gap-2.5" aria-label="Apresenta.ai, início">
          <img src={asset('assets/logo-64.png')} srcSet={`${asset('assets/logo-64.png')} 1x, ${asset('assets/logo-128.png')} 2x`} alt="" className="size-8" />
          <span className="text-[18px] font-bold tracking-[-0.03em] text-white sm:text-[20px]">
            Apresenta<span className="text-[var(--nav-accent)]">.ai</span>
          </span>
        </a>
        <NavigationMenu aria-label="Principal" className="hidden md:flex" viewport={false}>
          <NavigationMenuList>
            {links.map((l) => (
              <NavigationMenuItem key={l.href}>
                <NavigationMenuLink href={l.href} className={cn(navigationMenuTriggerStyle(), 'h-11 rounded-full bg-transparent px-3 text-[16px] font-semibold', accent)}>
                  {l.label}
                </NavigationMenuLink>
              </NavigationMenuItem>
            ))}
          </NavigationMenuList>
        </NavigationMenu>
        <div className="ml-auto flex items-center gap-1">
          <Button asChild variant="ghost" className={cn('hidden h-11 rounded-full px-3 text-[16px] font-semibold md:inline-flex', accent)}>
            <a href="#faq">Ajuda</a>
          </Button>
          <Button asChild variant="ghost" className={cn('hidden h-11 rounded-full px-3 text-[16px] font-semibold md:inline-flex', accent)}>
            <a href={join} target="_blank" rel="noopener noreferrer">
              Entrar<span className="sr-only"> numa apresentação (abre em nova aba)</span>
            </a>
          </Button>
          <Button asChild className="ml-1 h-11 rounded-full bg-[var(--nav-accent)] px-4 text-[15px] font-semibold text-[#0b0a1a] hover:bg-[var(--nav-accent)] hover:brightness-110 sm:px-5 sm:text-[16px]">
            <a href="#contato">Quero testar</a>
          </Button>
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="size-11 rounded-full text-white hover:bg-white/10 hover:text-white md:hidden" aria-label="Menu">
                <Menu className="size-6" aria-hidden="true" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="cosmos space-deep w-[18rem] border-white/10 bg-[#0b0a1a] text-white [--nav-accent:oklch(0.86_0.09_295)]">
              <SheetTitle className="px-5 pt-5 text-white">Menu</SheetTitle>
              <nav aria-label="Principal" className="grid gap-1 px-3 pb-6">
                {[...links, { href: '#faq', label: 'Ajuda' }].map((l) => (
                  <SheetClose asChild key={l.href}>
                    <a href={l.href} className={cn('flex h-12 items-center rounded-full px-4 text-[18px] font-semibold', accent)}>
                      {l.label}
                    </a>
                  </SheetClose>
                ))}
                <a href={join} target="_blank" rel="noopener noreferrer" className={cn('flex h-12 items-center rounded-full px-4 text-[18px] font-semibold', accent)}>
                  Entrar numa apresentação<span className="sr-only"> (abre em nova aba)</span>
                </a>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}

function Hero({ still, onToggle }: { still: boolean; onToggle: () => void }) {
  const reduce = !!useReducedMotion()
  return (
    <section aria-labelledby="hero-title" className="space-deep relative isolate overflow-hidden">
      <Space className="-z-10" fade="bottom" stars={still || reduce ? 90 : 0} />
      {!still && !reduce && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
          <StarsBackground starDensity={0.00022} className="opacity-90" />
          <ShootingStars starColor="#F1D9FF" trailColor="#A981FF" minDelay={2400} maxDelay={6000} />
        </div>
      )}
      <CosmosNav />
      {/* como as águas-vivas da Gamma: um planeta e estrelas do logo flutuando */}
      <RingedPlanet className="cos-float-slow pointer-events-none absolute top-[clamp(150px,11vw,260px)] right-[6%] hidden size-[clamp(110px,8vw,190px)] lg:block" />
      <Sparkle className="cos-float absolute top-[210px] left-[12%] hidden size-7 text-[oklch(0.83_0.15_65)] opacity-90 lg:block" style={{ ['--r' as string]: '-8deg' }} />
      <Sparkle className="cos-float absolute top-[250px] left-[15%] hidden size-3.5 text-[oklch(0.82_0.12_295)] opacity-80 [animation-delay:-3s] lg:block" />

      <div className="relative mx-auto w-[min(110rem,100%-2.5rem)] pt-14 text-center sm:pt-[clamp(3.5rem,4.5vw,7rem)]">
        <h1 id="hero-title" className="mx-auto max-w-[26ch] text-[2.7rem] leading-[1.02] font-semibold tracking-[-0.045em] text-balance sm:text-[clamp(4.25rem,5.3vw,8.25rem)]">
          <span className="block">Seus slides falam.</span>
          <span className="block bg-[image:var(--cos-ai-light)] bg-clip-text text-transparent">Agora a plateia responde.</span>
        </h1>
        <p className="mx-auto mt-6 max-w-[44ch] text-[17px] text-[#d6d3ec] text-pretty sm:mt-[clamp(1.5rem,1.8vw,2.5rem)] sm:text-[clamp(1.25rem,1.45vw,2rem)]">
          O Apresenta.ai transforma o seu conteúdo em apresentações interativas. Quem assiste acompanha, responde e pergunta pelo próprio celular, do jeito que precisa.
        </p>
        <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:mt-[clamp(2.25rem,2.6vw,3.5rem)] sm:flex-row">
          <Button asChild className="h-14 w-full rounded-full bg-white px-8 text-[17px] font-semibold sm:h-[clamp(3.5rem,3.6vw,5rem)] sm:px-[clamp(2rem,2.4vw,3.25rem)] sm:text-[clamp(1.05rem,1.2vw,1.6rem)] text-[#0b0a1a] shadow-[0_10px_40px_-10px_rgb(168_140_255/0.8)] transition-transform hover:-translate-y-0.5 hover:bg-white sm:w-auto">
            <a href="#contato">Quero testar</a>
          </Button>
          <a
            href={hero.primary.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-1.5 px-2 text-[17px] font-semibold text-white underline-offset-4 hover:underline sm:text-[clamp(1.05rem,1.2vw,1.6rem)]"
          >
            Ver uma apresentação real <ArrowRight className="size-4" aria-hidden="true" />
            <span className="sr-only"> (abre em nova aba)</span>
          </a>
        </div>
      </div>

      <div className="relative mt-16 pb-[clamp(120px,10vw,240px)] sm:mt-[clamp(4.5rem,5vw,7rem)]">
        <SlideArc still={still} />
        {/* a noite vira dia por cima da base dos slides, como as nuvens sob os slides da Gamma */}
        <Horizon to="day" overlay className="!absolute inset-x-0 bottom-0 z-10" style={{ height: 'clamp(280px, 22vw, 520px)' }} />
        <button
          type="button"
          onClick={onToggle}
          aria-pressed={still}
          aria-label={still ? 'Retomar animações' : 'Pausar animações'}
          className="absolute -top-14 right-[max(1.25rem,calc((100%-110rem)/2))] z-20 sm:-top-16 inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-full bg-[#0b0a1a]/40 px-3 sm:px-4 text-[14px] font-semibold text-[#d6d3ec] ring-1 ring-white/20 backdrop-blur hover:bg-white/10"
        >
          {still ? <Play className="size-4" aria-hidden="true" /> : <Pause className="size-4" aria-hidden="true" />}
          <span className="hidden sm:inline">{still ? 'Retomar animações' : 'Pausar animações'}</span>
        </button>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ recursos */

interface Feature {
  id?: string
  tag: string
  icon: typeof BarChart3
  title: string
  body: string
  bullets: { icon: typeof BarChart3; text: string }[]
  visual: ReactNode
  caption?: string
  satellite?: 'poll' | 'hand' | 'play' | 'a11y'
}

/** Palco de projetor + celular: altura fixa, para o celular nunca ser cortado. */
function ScreenAndPhone({ screen, phone, side }: { screen: { src: string; alt: string }; phone: { src: string; alt: string }; side: 'left' | 'right' }) {
  return (
    <div className="relative aspect-[4/3]">
      <Screen src={screen.src} alt={screen.alt} className={cn('absolute top-[11%] w-[68%]', side === 'right' ? 'left-6 sm:left-9' : 'right-6 sm:right-9')} />
      <Phone src={phone.src} alt={phone.alt} tilt={side === 'right' ? 3 : -4} className={cn('absolute bottom-5 w-[27%]', side === 'right' ? 'right-6 sm:right-9' : 'left-6 sm:left-9')} />
    </div>
  )
}

type Shot = { src: string; alt: string; label: string }

function PhoneRow({ phones }: { phones: Shot[] }) {
  const tilts = phones.length === 3 ? [-4, 0, 4] : [-3, 3]
  return (
    <div className="flex items-end justify-center gap-3 px-5 pt-10 pb-8 sm:gap-6 sm:px-8">
      {phones.map((p, i) => (
        <figure key={p.src} className={cn('max-w-[13rem]', phones.length === 3 ? 'w-[31%]' : 'w-[40%]', phones.length === 3 && i === 1 && '-translate-y-4')}>
          <Phone src={p.src} alt={p.alt} tilt={tilts[i]} />
          <figcaption className="mt-3 text-center text-[13px] font-semibold text-[#cfcce6]">{p.label}</figcaption>
        </figure>
      ))}
    </div>
  )
}

/** Mini-cartão de vidro que sai do canto do palco (decorativo, como os satélites do hero). */
function StageSatellite({ kind, side }: { kind: 'poll' | 'hand' | 'play' | 'a11y'; side: 'left' | 'right' }) {
  return (
    <div
      aria-hidden="true"
      className={cn('cos-float-slow pointer-events-none absolute -top-7 z-10 hidden sm:block', side === 'right' ? '-right-6' : '-left-6')}
      style={{ ['--r' as string]: side === 'right' ? '6deg' : '-6deg' }}
    >
      <div className="relative">
        <div className="absolute inset-0 translate-x-2 -translate-y-2 rotate-6 rounded-[18px] bg-[oklch(0.55_0.24_295/0.35)] ring-1 ring-white/20" />
        <div className="relative grid min-h-[90px] min-w-[90px] place-items-center rounded-[18px] bg-[oklch(0.2_0.06_292/0.92)] p-3.5 shadow-[0_24px_50px_-14px_oklch(0.3_0.2_295/0.7)] ring-1 ring-white/15 backdrop-blur">
          {kind === 'poll' && (
            <div className="grid w-24 gap-2">
              {[
                ['82%', 'oklch(0.72 0.17 295)'],
                ['56%', 'oklch(0.72 0.18 345)'],
                ['34%', 'oklch(0.82 0.14 70)'],
              ].map(([w, c]) => (
                <span key={c} className="h-2 rounded-full bg-white/10">
                  <span className="block h-full rounded-full" style={{ width: w, background: c }} />
                </span>
              ))}
            </div>
          )}
          {kind === 'hand' && (
            <span className="flex items-center gap-2 text-[13px] font-semibold whitespace-nowrap text-white">
              <span className="grid size-7 place-items-center rounded-full bg-[oklch(0.82_0.14_70)] text-[#0b0a1a]">
                <Hand className="size-4" />
              </span>
              2
            </span>
          )}
          {kind === 'play' && (
            <svg viewBox="0 0 24 24" className="size-10">
              <path d="M7 4.5v15c0 .8.9 1.3 1.6.9l12-7.5a1 1 0 0 0 0-1.8l-12-7.5C7.9 3.2 7 3.7 7 4.5Z" fill="oklch(0.74 0.18 50)" />
            </svg>
          )}
          {kind === 'a11y' && <Accessibility className="size-10 text-[oklch(0.82_0.12_295)]" />}
        </div>
      </div>
    </div>
  )
}

const FEATURES: Feature[] = [
  {
    tag: 'Enquete ao vivo',
    icon: BarChart3,
    title: 'A sala toda responde ao mesmo tempo.',
    body: 'Quem assiste entra pelo QR code ou por um código de 6 dígitos, sem conta e sem instalar nada. O projetor mostra só o total da sala, nunca quem votou em quê.',
    bullets: [
      { icon: QrCode, text: 'Enquete, quiz e mural no meio da apresentação' },
      { icon: EyeOff, text: 'Resultado ao vivo, sem o nome de ninguém' },
      { icon: Smartphone, text: 'Funciona no navegador de qualquer celular' },
    ],
    visual: (
      <ScreenAndPhone
        side="right"
        screen={{ src: 'assets/decks/electron-enquete.jpg', alt: 'Projetor no seminário de Electron com a enquete “Você já ouviu falar de Electron?”.' }}
        phone={{ src: 'assets/decks/phone-electron.jpg', alt: 'Celular de quem assiste com a mesma enquete para responder.' }}
      />
    ),
    satellite: 'poll',
    caption: 'Telas reais de apresentações que já aconteceram.',
  },
  {
    tag: 'Perguntas e sinais',
    icon: MessageCircleQuestion,
    title: 'O que a sala não fala em voz alta.',
    body: 'Antes de enviar, a pessoa escolhe quem vê a pergunta. Quem se perdeu toca em “Explicar mais devagar”, e isso chega ao seu celular como uma contagem, sem nomes. Para quem é tímido, ansioso ou tem TEA, a dúvida deixa de ficar guardada.',
    bullets: [
      { icon: MessageCircleQuestion, text: 'Perguntas que só você vê' },
      { icon: Hand, text: '“Explicar mais devagar” anônimo' },
      { icon: Check, text: 'Você decide o que projetar' },
    ],
    visual: (
      <PhoneRow
        phones={[
          { src: 'assets/decks/phone-ask.jpg', alt: 'Celular de quem assiste escrevendo uma pergunta com a opção “Só o professor”.', label: 'Quem pergunta' },
          { src: 'assets/decks/remote-perguntas.jpg', alt: 'Celular de quem apresenta com as perguntas recebidas e o botão Projetar.', label: 'Quem apresenta' },
          { src: 'assets/decks/phone-slow.jpg', alt: 'Celular de quem assiste com “Explicar mais devagar” tocado.', label: 'Quem se perdeu' },
        ]}
      />
    ),
  },
  {
    id: 'acessibilidade',
    tag: 'Acessibilidade',
    icon: Accessibility,
    title: 'O mesmo slide, do jeito de cada um.',
    body: 'Cada pessoa ajusta a apresentação no próprio celular, sem você preparar outra versão. O projetor continua igual para todo mundo.',
    bullets: [
      { icon: Accessibility, text: 'Leitor de tela: o slide vira texto por títulos (VoiceOver, TalkBack, NVDA)' },
      { icon: Smartphone, text: 'Baixa visão: até 250%, letra grande e leitura em voz alta' },
      { icon: Languages, text: 'Modo calmo, leitura facilitada, fundo creme e idioma' },
    ],
    visual: (
      <div className="flex items-end justify-center px-4 pt-12 pb-10">
        <Phone src="assets/decks/phone-reader.jpg" alt="O slide como texto por títulos, para leitor de tela." tilt={-7} className="z-0 -mr-6 w-[30%] max-w-[11rem] translate-y-3" />
        <Phone src="assets/decks/phone-lowvision.jpg" alt="Modo baixa visão: slide ampliado e descrição em letra grande." className="z-10 w-[32%] max-w-[12rem]" />
        <Phone src="assets/decks/phone-ajustes2.jpg" alt="Ajustes de leitura: modo calmo, leitura facilitada, fundo creme e texto maior." tilt={7} className="z-0 -ml-6 w-[30%] max-w-[11rem] translate-y-3" />
      </div>
    ),
    satellite: 'a11y',
  },
  {
    tag: 'Controle',
    icon: Smartphone,
    title: 'Passe os slides pelo seu celular.',
    body: 'O seu celular vira o controle: próximo slide, perguntas e sinais da turma na palma da mão, sem voltar ao computador.',
    bullets: [
      { icon: Smartphone, text: 'Avance e volte de qualquer lugar da sala' },
      { icon: MessageCircleQuestion, text: 'Perguntas e sinais sem sair do palco' },
      { icon: Check, text: 'Qualquer projetor ou TV com navegador' },
    ],
    visual: (
      <ScreenAndPhone
        side="left"
        screen={{ src: 'assets/decks/dlw-taxonomia.jpg', alt: 'Slide da palestra na DLW Rio 2026 no projetor.' }}
        phone={{ src: 'assets/decks/remote-assist.jpg', alt: 'Celular de quem apresenta usado como controle dos slides.' }}
      />
    ),
  },
]

function FeatureRow({ f, flip }: { f: Feature; flip: boolean }) {
  const Icon = f.icon
  return (
    <article id={f.id} className={cn('relative grid scroll-mt-24 items-center gap-10 lg:gap-16', flip ? 'lg:grid-cols-[5fr_7fr]' : 'lg:grid-cols-[7fr_5fr]')}>
      <Puff className={cn('top-[-10%] h-[120%] w-[70%]', flip ? 'right-[-12%]' : 'left-[-12%]')} />
      <figure className={cn('relative w-full max-w-[680px] justify-self-center', flip && 'lg:order-2')}>
        {f.satellite && <StageSatellite kind={f.satellite} side={flip ? 'left' : 'right'} />}
        <div className="cos-stage space-deep relative isolate overflow-hidden rounded-[2rem] ring-1 ring-white/10">
          <Space variant="band" stars={40} className="-z-10" />
          {f.visual}
        </div>
        {f.caption && <figcaption className="mt-3 text-center text-[14px] text-muted-foreground">{f.caption}</figcaption>}
      </figure>
      <div>
        <Pill>
          <Icon className="size-3.5" aria-hidden="true" /> {f.tag}
        </Pill>
        <h3 className="mt-4 text-[clamp(2rem,3.2vw,2.75rem)] leading-[1.06] font-semibold tracking-[-0.03em] text-balance">{f.title}</h3>
        <p className="mt-4 text-[17px] leading-[1.6] text-muted-foreground">{f.body}</p>
        <ul className="mt-6 grid gap-3">
          {f.bullets.map((b) => (
            <li key={b.text} className="flex items-start gap-3 text-[16px] font-medium text-[var(--cos-violet-ink)]">
              <span className="grid size-7 shrink-0 place-items-center rounded-full bg-[color-mix(in_oklch,var(--cos-violet)_12%,transparent)]">
                <b.icon className="size-4" aria-hidden="true" />
              </span>
              <span className="pt-0.5">{b.text}</span>
            </li>
          ))}
        </ul>
      </div>
    </article>
  )
}

function Features() {
  return (
    <section id="recursos" aria-labelledby="recursos-title" className="relative scroll-mt-16 pt-6 pb-24 sm:pt-10 sm:pb-32">
      <Nebula className="top-[2%] -left-[12%] h-[900px] w-[62%]" color="oklch(0.45 0.22 295 / 0.45)" />
      <div className="container-page">
        <SectionHead id="recursos-title" chip="Recursos" icon={Sparkles} lead="Projetor para todo mundo, celular para cada um.">
          Uma apresentação que <span className="bg-[image:var(--cos-ai)] bg-clip-text text-transparent">conversa com a sala</span>.
        </SectionHead>
        <div className="mt-20 grid gap-24 lg:gap-40">
          {FEATURES.map((f, i) => (
            <FeatureRow key={f.tag} f={f} flip={i % 2 === 1} />
          ))}
        </div>
        {/* um CTA depois das linhas de recurso (como a Gamma repete o botão) */}
        <div className="mt-20 flex flex-col items-stretch justify-center gap-3 sm:mt-28 sm:flex-row sm:items-center">
          <a
            href={hero.primary.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-13 items-center justify-center gap-2 rounded-full bg-[#0b0a1a] px-7 text-[16px] font-semibold whitespace-nowrap text-white shadow-[0_14px_40px_-14px_oklch(0.4_0.22_295/0.8)] transition-transform hover:-translate-y-0.5 motion-reduce:transition-none dark:bg-white dark:text-[#0b0a1a]"
          >
            {hero.primary.label} <ArrowRight className="size-4" aria-hidden="true" />
            <span className="sr-only"> (abre em nova aba)</span>
          </a>
          <a
            href="#contato"
            className="inline-flex h-13 items-center justify-center rounded-full px-6 text-[16px] font-semibold text-foreground ring-1 ring-[color-mix(in_oklch,var(--cos-violet)_35%,transparent)] hover:bg-[color-mix(in_oklch,var(--cos-violet)_8%,transparent)]"
          >
            Quero testar
          </a>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ para quem */

const AUDIENCES = [
  {
    tag: 'Sala de aula',
    room: 'sala' as RoomId,
    title: 'Toda a turma participando.',
    body: 'Enquetes para começar a conversa, perguntas sem exposição e cada aluno lendo do jeito que precisa.',
    img: 'assets/decks/oficina-capa.jpg',
    tint: 'bg-[oklch(0.93_0.05_295)] dark:bg-[oklch(0.3_0.09_295)]',
    link: { label: 'Ver a Oficina ADT Studio', href: deckUrl('oficina-adt'), external: true },
  },
  {
    tag: 'Palestras e eventos',
    room: 'teatro' as RoomId,
    title: 'Plateia grande, perto do slide.',
    body: 'Quem está no fundo acompanha no celular, no idioma que escolher, e você recebe as perguntas sem microfone.',
    img: 'assets/decks/dlw-capa.jpg',
    tint: 'bg-[oklch(0.94_0.04_345)] dark:bg-[oklch(0.3_0.08_345)]',
    link: { label: 'Ver a palestra na DLW Rio 2026', href: deckUrl('dlw-rio'), external: true },
  },
  {
    tag: 'Empresas e treinamentos',
    room: 'empresa' as RoomId,
    title: 'Ouvir a equipe sem parar a reunião.',
    body: 'Enquetes, mural e perguntas sem o nome de quem perguntou, para quem não falaria em voz alta.',
    img: 'assets/decks/electron-enquete.jpg',
    tint: 'bg-[oklch(0.95_0.05_75)] dark:bg-[oklch(0.32_0.06_70)]',
    link: { label: 'Quero testar na minha empresa', href: '#contato', external: false },
  },
]

function Audiences({ scenes }: { scenes: boolean }) {
  return (
    <section id="para-quem" aria-labelledby="para-quem-title" className="relative scroll-mt-16 pb-24 sm:pb-32">
      <Nebula className="right-[-12%] bottom-[-14%] h-[800px] w-[55%]" color="oklch(0.5 0.2 340 / 0.35)" />
      {/* faixa de nebulosa (violeta e rosa) entre Recursos e Para quem, só no escuro */}
      <Nebula className="-top-48 left-[10%] h-72 w-[80%]" color="linear-gradient(90deg, oklch(0.45 0.22 295 / 0.35), oklch(0.5 0.2 340 / 0.35))" />
      <div className="container-page">
        <SectionHead id="para-quem-title" chip="Para quem" icon={Users}>
          Para qualquer sala onde alguém apresenta.
        </SectionHead>
        <div className="mt-14 grid gap-5 lg:grid-cols-[1fr_1.35fr] lg:grid-rows-2">
          {AUDIENCES.map((a, i) => {
            const big = i === 0
            return (
              <article
                key={a.tag}
                className={cn(
                  'group cos-gradient-border rounded-[28px] p-px shadow-[0_1px_2px_rgb(30_20_60/0.05),0_18px_40px_-18px_rgb(60_30_140/0.25)] transition-[translate,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_1px_2px_rgb(30_20_60/0.05),0_30px_60px_-20px_rgb(60_30_140/0.4)] motion-reduce:transition-none',
                  big && 'lg:row-span-2',
                )}
              >
                <div className={cn('cos-card-fill flex h-full flex-col rounded-[27px] bg-card', !big && 'sm:grid sm:grid-cols-[1fr_1fr] sm:items-stretch')}>
                  <div className={cn('m-2.5 flex overflow-hidden rounded-[20px] p-2.5', a.tint, big ? 'lg:flex-1' : 'sm:mr-0')}>
                    {scenes ? (
                      <RoomStill room={a.room} className={cn('aspect-[16/11] w-full overflow-hidden rounded-[14px]', big ? 'lg:aspect-auto lg:min-h-[17rem]' : 'sm:aspect-auto sm:min-h-[13rem]')} />
                    ) : (
                      <img src={asset(a.img)} alt="" loading="lazy" className="aspect-video w-full rounded-[14px] object-cover object-top" />
                    )}
                  </div>
                  <div className={cn('flex flex-col', big ? 'p-7 sm:p-9 sm:pt-6' : 'flex-1 p-6 sm:p-7')}>
                    <div>
                      <Pill>{a.tag}</Pill>
                    </div>
                    <h3 className={cn('mt-3 leading-tight font-semibold tracking-[-0.03em]', big ? 'text-[1.75rem] sm:text-[2rem]' : 'text-[1.4rem]')}>{a.title}</h3>
                    <p className="mt-2 text-muted-foreground">{a.body}</p>
                    <a
                      href={a.link.href}
                      {...(a.link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      className="mt-auto inline-flex min-h-11 items-center gap-1.5 self-start pt-3 font-semibold text-[var(--cos-violet-ink)] underline-offset-4 hover:underline"
                    >
                      {a.link.label}
                      {a.link.external ? <ExternalLink className="size-4" aria-hidden="true" /> : <ArrowRight className="size-4" aria-hidden="true" />}
                      {a.link.external && <span className="sr-only"> (abre em nova aba)</span>}
                    </a>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ faixa de órbita (fim do dia) */

/* curva quadrática no quadro 1440x260: (-20,230) → controle (720,-60) → (1460,230) */
const ORBIT_TILES = [
  { src: 'assets/decks/dlw-capa.jpg', x: 20, y: 135, r: -6 },
  { src: 'assets/decks/oficina-capa.jpg', x: 50, y: 85, r: 0 },
  { src: 'assets/decks/electron-capa.jpg', x: 80, y: 135, r: 6 },
]

/** O "momento de paisagem" do dia: uma órbita que cruza a página, com as capas reais nela (decorativo, parado). */
function OrbitStrip() {
  return (
    <div aria-hidden="true" className="pointer-events-none relative h-[200px] sm:h-[260px]">
      <svg viewBox="0 0 1440 260" preserveAspectRatio="none" className="absolute inset-0 size-full overflow-visible">
        <defs>
          <linearGradient id="cos-orbit-grad" x1="0" x2="1">
            <stop offset="0" stopColor="oklch(0.55 0.24 295)" stopOpacity="0" />
            <stop offset="0.25" stopColor="oklch(0.55 0.24 295)" stopOpacity="0.45" />
            <stop offset="0.6" stopColor="oklch(0.62 0.22 340)" stopOpacity="0.45" />
            <stop offset="1" stopColor="oklch(0.7 0.17 50)" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d="M -20 230 Q 720 -60 1460 230" fill="none" stroke="url(#cos-orbit-grad)" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
        <path d="M -20 250 Q 720 -20 1460 250" fill="none" className="cos-orbit-line" strokeWidth="1" strokeDasharray="2 8" vectorEffect="non-scaling-stroke" />
      </svg>
      {ORBIT_TILES.map((t) => (
        <div
          key={t.src}
          className="absolute w-[84px] -translate-x-1/2 -translate-y-1/2 sm:w-[120px]"
          style={{ left: `${t.x}%`, top: `${(t.y / 260) * 100}%` }}
        >
          <img
            src={asset(t.src)}
            alt=""
            loading="lazy"
            className="aspect-video w-full rounded-xl object-cover shadow-[0_18px_40px_-14px_oklch(0.35_0.2_295/0.6)] ring-2 ring-white/80 dark:ring-white/15"
            style={{ transform: `rotate(${t.r}deg)` }}
          />
        </div>
      ))}
      <span className="cos-moon absolute top-[37.5%] left-[35%] size-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full" />
      <Sparkle className="absolute top-[12%] left-[64%] size-3.5 text-[var(--spark-amber)]" />
      <Sparkle className="absolute top-[58%] left-[8%] size-2.5 text-[var(--spark-violet)]" />
      <Sparkle className="absolute top-[62%] right-[7%] size-3 text-[var(--spark-amber)]" />
    </div>
  )
}

/* ------------------------------------------------------------------ faq (na noite, depois da prova) */

function FaqBlock() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="dark space-deep relative isolate scroll-mt-16 overflow-hidden bg-[var(--night)] pt-16 pb-12 text-foreground sm:pt-20 sm:pb-16">
      <Stars count={40} className="-z-10" />
      <Glows>
        <Nebula darkOnly={false} className="top-[15%] -right-[10%] h-[560px] w-[50%]" color="oklch(0.45 0.18 260 / 0.35)" />
        <Nebula darkOnly={false} className="top-[35%] -left-[8%] h-[360px] w-[35%]" color="oklch(0.45 0.22 295 / 0.25)" />
      </Glows>
      <div className="container-page grid gap-10 lg:grid-cols-[2fr_3fr] lg:gap-16">
        <div>
          <SectionHead id="faq-title" chip="FAQ" icon={MessageCircleQuestion} align="left" dark>
            Perguntas frequentes
          </SectionHead>
          <p className="mt-4 text-lg text-[#cfcce6]">
            Não achou a resposta?{' '}
            <a href="#contato" className="inline-flex min-h-11 items-center font-semibold text-[oklch(0.82_0.12_295)] underline underline-offset-4">
              Fale com a equipe
            </a>
            .
          </p>
        </div>
        <Faq items={faq} className="cos-glass rounded-[1.75rem] px-6 py-2 sm:px-8 [&>h3]:sr-only [&>ul]:mt-0 [&>ul]:border-y-0" />
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ exemplos + números (horizonte de um planeta) */

function Examples() {
  return (
    <section id="exemplos" aria-labelledby="exemplos-title" className="space-deep relative isolate scroll-mt-16 overflow-hidden pt-24 pb-20 sm:pt-32">
      <Space variant="band" stars={70} className="-z-10" />
      {/* horizonte de planeta no topo, com atmosfera (no lugar das colinas da Gamma). O invólucro some
          nos 160px de cima, para a passagem do anoitecer encostar na noite pura, sem linha. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[44rem] [mask-image:linear-gradient(to_bottom,transparent_0,#000_160px,#000_75%,transparent)]">
        <div className="absolute -top-[96rem] left-1/2 size-[110rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_50%_100%,oklch(0.72_0.16_295/0.5),oklch(0.24_0.09_295)_16%,#0b0a1a_40%)] shadow-[0_30px_120px_10px_oklch(0.6_0.22_300/0.5),0_-40px_120px_oklch(0.7_0.17_50/0.35),0_10px_60px_4px_oklch(0.68_0.2_345/0.45)]" />
      </div>
      <Sparkle className="cos-float absolute top-[9rem] left-[12%] size-4 text-[oklch(0.83_0.15_65)]" />
      <Sparkle className="cos-float absolute top-[6rem] right-[15%] size-3 text-[oklch(0.82_0.12_295)] [animation-delay:-3s]" />
      <div className="container-page">
        <SectionHead id="exemplos-title" chip={examples.eyebrow} icon={Play} dark lead={examples.description}>
          {examples.title}
        </SectionHead>
        {/* no celular, um trilho com encaixe (dá para ver a ponta do próximo cartão) */}
        <ul className="cos-rail -mx-5 mt-14 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pt-2 pb-4 md:mx-0 md:grid md:snap-none md:grid-cols-3 md:items-start md:gap-6 md:overflow-visible md:px-0">
          {examples.items.map((e, i) => (
            <li key={e.deck} className="w-[82vw] max-w-[22rem] shrink-0 snap-center md:w-auto md:max-w-none">
              <a
                href={deckUrl(e.deck)}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  'group flex h-full flex-col overflow-hidden rounded-[1.75rem] bg-white/[0.06] p-2 ring-1 ring-white/15 backdrop-blur transition-[background-color,translate] duration-300 hover:-translate-y-1 hover:bg-white/[0.1] motion-reduce:transition-none',
                  i === 1 && 'md:-translate-y-8 md:hover:-translate-y-9',
                )}
              >
                <img src={asset(e.image)} alt={e.imageAlt} loading="lazy" className="aspect-[16/10] w-full rounded-[1.3rem] object-cover" />
                <div className="flex flex-1 items-end justify-between gap-3 px-4 pt-4 pb-3">
                  <div>
                    <p className="text-[13px] font-semibold text-[#cfcce6]">{e.context}</p>
                    <h3 className="mt-1 text-xl font-semibold text-white">{e.title}</h3>
                  </div>
                  <span className="grid size-11 shrink-0 place-items-center rounded-full bg-white text-[#0b0a1a] transition-transform group-hover:translate-x-0.5">
                    <ArrowRight className="size-5" aria-hidden="true" />
                    <span className="sr-only">Abrir a apresentação (abre em nova aba)</span>
                  </span>
                </div>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function Numbers() {
  return (
    <section aria-labelledby="numeros-title" className="space-deep relative isolate overflow-hidden pt-16 pb-12 sm:pb-16">
      <Space variant="band" stars={40} className="-z-10" />
      <div className="container-page">
        <SectionHead id="numeros-title" chip="Teste de carga" icon={Gauge} dark>
          Feito para a sala cheia.
        </SectionHead>
        <div className="relative mt-14 overflow-hidden rounded-[32px] bg-white/[0.04] px-4 py-8 ring-1 ring-white/10 sm:p-10">
          <div aria-hidden="true" className="cos-dots absolute inset-0 -z-10" />
          <dl className="grid grid-cols-2 gap-y-10 lg:grid-cols-4">
            {numbers.items.map((n, i) => (
              <div key={n.label} className={cn('flex flex-col-reverse px-3 text-center sm:px-6', i % 2 === 1 && 'border-l border-white/15', i === 2 && 'lg:border-l')}>
                <dt className="mt-3 text-[16px] text-pretty text-[#cfcce6]">{n.label}</dt>
                <dd className="bg-[image:var(--cos-ai-light)] bg-clip-text text-[clamp(2.6rem,6vw,5.5rem)] leading-none font-semibold tracking-[-0.045em] text-transparent">
                  {n.value}
                  <span className="text-[0.5em]">{n.unit}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <p className="mt-10 text-center text-[15px] text-[#cfcce6]">{numbers.caption}</p>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ cta final */

const CTA_CHECKS = ['Sem app e sem login para a plateia', 'Funciona em qualquer projetor', 'Você fala direto com a equipe']

function FinalCta() {
  return (
    <section id="contato" aria-labelledby="contato-title" className="space-deep relative isolate scroll-mt-16 overflow-hidden bg-[var(--night)] pt-16 pb-20 sm:pt-24 sm:pb-24">
      <Stars count={50} className="-z-10" />
      <Glows>
        <Nebula darkOnly={false} className="top-[18%] -left-[10%] h-[620px] w-[55%]" color="oklch(0.46 0.24 295 / 0.4)" />
        <Nebula darkOnly={false} className="top-[40%] -right-[8%] h-[520px] w-[45%]" color="oklch(0.5 0.2 330 / 0.28)" />
      </Glows>
      <div className="container-page grid items-start gap-12 lg:grid-cols-[5fr_6fr] lg:gap-16">
        <div className="lg:sticky lg:top-24">
          <Pill dark>
            <Sparkles className="size-3.5" aria-hidden="true" /> Programa Centelha Alagoas
          </Pill>
          <h2 id="contato-title" className="mt-5 text-[2.6rem] leading-[1.02] font-semibold tracking-[-0.045em] text-balance text-white sm:text-[3.75rem]">
            Quero testar o <span className="bg-[image:var(--cos-ai-light)] bg-clip-text text-transparent">Apresenta.ai</span>
          </h2>
          <p className="mt-5 text-lg text-[#cfcce6]">
            Estamos no Programa Centelha Alagoas e construindo junto com quem apresenta. Conte como você usaria, ou o que falta, e a equipe fala com você.
          </p>
          <ul className="mt-6 grid gap-3">
            {CTA_CHECKS.map((t) => (
              <li key={t} className="flex items-center gap-3 text-[16px] font-medium text-[oklch(0.86_0.09_295)]">
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-white/10 ring-1 ring-white/15">
                  <Check className="size-4" aria-hidden="true" />
                </span>
                {t}
              </li>
            ))}
          </ul>
          {/* colagem de telas reais, abaixo do texto */}
          <div className="relative mt-12 hidden h-[15rem] lg:block" aria-hidden="true">
            <img src={asset('assets/decks/dlw-capa.jpg')} alt="" className="cos-float absolute top-4 left-0 w-[74%] rounded-xl shadow-2xl ring-1 ring-white/15" style={{ ['--r' as string]: '-4deg' }} />
            <div className="cos-float absolute -top-6 right-[8%] w-[26%] [animation-delay:-3s]" style={{ ['--r' as string]: '5deg' }}>
              <Phone src="assets/decks/phone-dlw.jpg" alt="" />
            </div>
          </div>
        </div>
        {/* o topo do cartão fica na altura do título; "Leva 1 minuto." é a etiqueta do cartão */}
        <div className="relative text-foreground lg:mt-12">
          <p className="absolute top-0 left-6 z-10 inline-flex -translate-y-1/2 items-center gap-2 rounded-full bg-[#0b0a1a] px-3.5 py-1.5 text-[14px] font-semibold text-white ring-1 ring-white/20 sm:left-9">
            <Sparkle className="size-3.5 text-[oklch(0.83_0.15_65)]" /> Leva 1 minuto.
          </p>
          <ContactForm source="site" submitLabel="Enviar e quero testar" className="cos-form" />
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ equipe (na noite, antes do rodapé) */

function Team() {
  const users = useGithubUsers(site.team)
  return (
    <section id="equipe" aria-labelledby="equipe-title" className="space-deep relative isolate scroll-mt-16 overflow-hidden bg-[var(--night)] pt-12 pb-24 sm:pb-28">
      <Stars count={50} className="-z-10" />
      <Glows>
        <Nebula darkOnly={false} className="top-[20%] left-1/2 h-[420px] w-[70%] -translate-x-1/2" color="oklch(0.6 0.14 60 / 0.18)" />
        <Nebula darkOnly={false} className="top-[40%] left-[10%] h-[360px] w-[40%]" color="oklch(0.45 0.22 295 / 0.3)" />
      </Glows>
      <div className="container-page">
        <SectionHead id="equipe-title" chip="Equipe" icon={Users} dark lead={`Equipe do IFAL, com orientação do ${site.advisor}.`}>
          Quem está por trás
        </SectionHead>
        <ul className="mx-auto mt-12 grid max-w-[1100px] grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6">
          {users.map((u) => (
            <li key={u.login} className="cos-glass-night flex flex-col items-center rounded-[1.5rem] px-3 pt-5 pb-3 text-center">
              <img src={u.avatar_url} alt="" loading="lazy" className="size-[72px] rounded-full object-cover ring-2 ring-white/15" />
              <h3 className="mt-3 text-[15px] leading-tight font-semibold text-white">{u.name}</h3>
              <a
                href={u.html_url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-flex min-h-11 max-w-full items-center gap-1 text-[13px] font-semibold text-[oklch(0.82_0.12_295)] hover:underline"
              >
                <span className="truncate">@{u.login}</span> <ExternalLink className="size-3 shrink-0" aria-hidden="true" />
                <span className="sr-only"> no GitHub (abre em nova aba)</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/**
 * A página tem um visual só (noite → dia → noite), como a Gamma: enquanto ela está aberta, o
 * tema escuro do site fica desligado e volta ao sair dela.
 */
function useFixedLightTheme() {
  useLayoutEffect(() => {
    const root = document.documentElement
    const wasDark = root.classList.contains('dark')
    root.classList.remove('dark')
    root.setAttribute('data-fixed-theme', '')
    return () => {
      root.removeAttribute('data-fixed-theme')
      if (wasDark) root.classList.add('dark')
    }
  }, [])
}

export function CosmosHome() {
  useFixedLightTheme()
  const [still, setStill] = useState(false)
  const v = useHomeVariants()
  const scenes = v.cards !== 'covers'
  return (
    <div className="cosmos overflow-x-clip" data-still={still ? '' : undefined}>
      <Hero still={still} onToggle={() => setStill((s) => !s)} />
      {/* amanhecer → dia: recursos, públicos e perguntas */}
      <div className="relative isolate">
        <DaySky seed={3} sparkles={22} rings="right" />
        <Features />
        <Audiences scenes={scenes} />
        {v.tour === 'on' && <HistoriaTour />}
        <OrbitStrip />
        {/* anoitecer: um planeta atravessa a passagem */}
        <Horizon to="night">
          <RingedPlanet className="absolute top-[18%] left-[8%] hidden size-[110px] opacity-90 sm:block" />
          <Sparkle className="absolute top-[30%] right-[14%] size-4 text-[var(--spark-amber)]" />
          <Sparkle className="absolute top-[56%] right-[22%] size-2.5 text-[var(--spark-violet)]" />
        </Horizon>
      </div>
      {/* noite até o fim: exemplos, números, perguntas, formulário, equipe e rodapé */}
      <Examples />
      <Numbers />
      <FaqBlock />
      <FinalCta />
      <Team />
    </div>
  )
}
