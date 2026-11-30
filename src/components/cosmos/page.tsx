import { useState, type ReactNode } from 'react'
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
import { deckUrl, examples, faq, hero, numbers } from '@/content/landing'
import { site } from '@/content'
import { useGithubUsers } from '@/hooks/use-github-users'
import { ContactForm, Faq } from '@/components/landing/contact'
import { DaySky, Horizon, Puff, RingedPlanet, Space, Sparkle, Stars } from './space'
import { HistoriaTour, RoomStill } from './historia'
import { useHomeVariants } from '@/lab/home-lab'
import type { RoomId } from '@/components/landing/story/data'

/*
 * Página inicial "cosmos": estrutura no estilo da Gamma (hero centralizado com faixa de slides,
 * linhas de recurso alternadas com painel escuro, cartões por público, números, FAQ, CTA final),
 * com o tema "espaço" do app no lugar do céu. A página é um céu só: noite (hero) → amanhecer →
 * dia (recursos, públicos) → anoitecer (exemplos e números, no horizonte de um planeta) → dia
 * (equipe, FAQ) → noite (formulário e rodapé). As passagens são degradês com nuvens de
 * nebulosa, sem bordas retas. Tudo o que aparece nas telas é captura real do runtime.
 */

const SLIDES = [
  { src: 'assets/decks/dlw-capa.jpg', alt: 'Capa da palestra na Digital Learning Week Rio 2026' },
  { src: 'assets/decks/oficina-enquete.jpg', alt: 'Enquete da Oficina ADT Studio' },
  { src: 'assets/decks/electron-capa.jpg', alt: 'Capa do seminário de Electron' },
  { src: 'assets/decks/dlw-taxonomia.jpg', alt: 'Slide sobre aprendizagem ativa, DLW Rio' },
  { src: 'assets/decks/oficina-capa.jpg', alt: 'Capa da Oficina ADT Studio' },
  { src: 'assets/decks/electron-enquete.jpg', alt: 'Enquete do seminário de Electron' },
  { src: 'assets/decks/proj-hero.jpg', alt: 'Resultado da enquete da Oficina, 6 de 6 responderam' },
]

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
function EdgeFade({ edge }: { edge: 'top' | 'bottom' }) {
  return (
    <div
      aria-hidden="true"
      className={cn('pointer-events-none absolute inset-x-0 -z-10 h-48', edge === 'top' ? 'top-0 bg-gradient-to-t' : 'bottom-0 bg-gradient-to-b', 'from-transparent to-[var(--night)]')}
    />
  )
}

/* ------------------------------------------------------------------ hero */

/** Cartões empilhados no estilo do logo, flutuando no céu do hero (decorativo). */
function Satellite({ className, r, delay, children }: { className: string; r: number; delay: string; children: ReactNode }) {
  return (
    <div
      aria-hidden="true"
      className={cn('cos-float-slow pointer-events-none absolute hidden xl:block', className)}
      style={{ ['--r' as string]: `${r}deg`, animationDelay: delay }}
    >
      <div className="relative">
        <div className="cos-sat absolute inset-0 translate-x-2.5 -translate-y-2.5 rotate-6 rounded-[18px] opacity-60" />
        <div className="cos-sat relative rounded-[18px] p-3.5">{children}</div>
      </div>
    </div>
  )
}

function HeroSatellites() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[900px]">
      {/* enquete */}
      <Satellite className="top-[22%] left-[6%]" r={-8} delay="0s">
        <div className="grid w-32 gap-2">
          {[
            ['78%', 'oklch(0.72 0.17 295)'],
            ['52%', 'oklch(0.72 0.18 345)'],
            ['30%', 'oklch(0.82 0.14 70)'],
          ].map(([w, c]) => (
            <span key={c} className="h-2.5 rounded-full bg-white/10">
              <span className="block h-full rounded-full" style={{ width: w, background: c }} />
            </span>
          ))}
        </div>
      </Satellite>
      {/* sinal "Explicar mais devagar" */}
      <Satellite className="top-[30%] right-[5%]" r={8} delay="-3s">
        <span className="flex items-center gap-2 text-[13px] font-semibold whitespace-nowrap text-white">
          <span className="grid size-6 place-items-center rounded-full bg-[oklch(0.82_0.14_70)] text-[#0b0a1a]">
            <Hand className="size-3.5" />
          </span>
          Explicar mais devagar
          <span className="rounded-full bg-white/15 px-1.5 text-[12px]">2</span>
        </span>
      </Satellite>
      {/* QR code */}
      <Satellite className="top-[58%] left-[10%]" r={6} delay="-5s">
        <svg viewBox="0 0 7 7" className="size-14 rounded-md bg-white p-1" shapeRendering="crispEdges">
          {'1110111 1010101 1110111 0001000 1101011 0011010 1110101'.split(' ').flatMap((row, y) =>
            row.split('').map((v, x) => (v === '1' ? <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill="#16142b" /> : null)),
          )}
        </svg>
      </Satellite>
      {/* play do logo */}
      <Satellite className="top-[55%] right-[9%]" r={-6} delay="-1.5s">
        <svg viewBox="0 0 24 24" className="size-10">
          <path d="M7 4.5v15c0 .8.9 1.3 1.6.9l12-7.5a1 1 0 0 0 0-1.8l-12-7.5C7.9 3.2 7 3.7 7 4.5Z" fill="oklch(0.74 0.18 50)" />
        </svg>
      </Satellite>
    </div>
  )
}

function Hero({ still, onToggle }: { still: boolean; onToggle: () => void }) {
  return (
    <section data-header-dark aria-labelledby="hero-title" className="space-deep relative isolate overflow-hidden pt-32 pb-10 sm:pt-44">
      <Space className="-z-10" />
      <EdgeFade edge="bottom" />
      <RingedPlanet className="cos-float-slow pointer-events-none absolute top-[76px] -right-[44px] size-[92px] sm:top-[96px] sm:-right-[56px] sm:size-[150px]" />
      <HeroSatellites />
      <Sparkle className="cos-float absolute top-[15%] left-[22%] size-5 text-[oklch(0.83_0.15_65)] opacity-90" style={{ ['--r' as string]: '-8deg' }} />
      <Sparkle className="cos-float absolute top-[12%] right-[24%] hidden size-3.5 text-[oklch(0.82_0.12_295)] opacity-80 [animation-delay:-4s] sm:block" />
      <Sparkle className="cos-float absolute top-[40%] left-[3%] hidden size-3 text-[oklch(0.83_0.15_65)] opacity-70 [animation-delay:-2s] sm:block" />

      <div className="container-page relative text-center">
        <Pill dark>
          <Sparkles className="size-3.5" aria-hidden="true" /> Apresentações interativas, feitas com IA
        </Pill>
        <h1 id="hero-title" className="mx-auto mt-6 max-w-4xl text-[2.6rem] leading-[1.02] font-semibold tracking-[-0.045em] text-balance sm:text-[4.5rem]">
          Seus slides falam.{' '}
          <span className="bg-[image:var(--cos-ai-light)] bg-clip-text text-transparent">Agora a plateia responde.</span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-[17px] text-[#cfcce6] text-pretty sm:text-xl">
          Quem assiste entra pelo celular com um QR code, sem app e sem login, para responder, perguntar e ajustar o slide do seu jeito.{' '}
          <span className="font-semibold text-white">{hero.a11y}</span>
        </p>
        <div className="mt-9 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
          <a
            href={hero.primary.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-13 items-center justify-center gap-2 rounded-full bg-white px-7 text-[16px] font-semibold whitespace-nowrap text-[#0b0a1a] shadow-[0_10px_40px_-10px_rgb(168_140_255/0.8)] transition-transform hover:-translate-y-0.5"
          >
            {hero.primary.label} <ArrowRight className="size-4" aria-hidden="true" />
            <span className="sr-only"> (abre em nova aba)</span>
          </a>
          <a href="#contato" className="inline-flex h-13 items-center justify-center rounded-full px-6 text-[16px] font-semibold text-white ring-1 ring-white/30 hover:bg-white/10">
            {hero.secondary.label}
          </a>
        </div>

        {/* vitrine: projetor + celular, telas reais */}
        <div className="relative mx-auto mt-12 max-w-5xl pb-10 sm:mt-20">
          <div aria-hidden="true" className="absolute -inset-x-10 top-10 bottom-0 -z-10 rounded-[3rem] bg-[radial-gradient(closest-side,oklch(0.55_0.24_295/0.55),transparent)] blur-2xl" />
          <Screen src={hero.projector.src} alt={hero.projector.alt} className="mr-[14%] sm:mr-[18%]" />
          <Phone src={hero.phones[0].src} alt={hero.phones[0].alt} tilt={4} className="absolute right-0 bottom-0 w-[30%] max-w-[15rem] sm:right-[2%] sm:w-[24%]" />
          <div className="absolute bottom-0 -left-4 hidden items-center gap-2 rounded-full bg-white px-3.5 py-2 text-[14px] font-semibold text-[#0b0a1a] shadow-xl sm:flex">
            <QrCode className="size-4 text-[oklch(0.55_0.24_295)]" aria-hidden="true" /> {hero.joinChip}
          </div>
        </div>

        {/* prova: eventos reais (texto, não logos) + o teste de carga */}
        <div className="mx-auto mt-8 max-w-4xl">
          <p className="text-[15px] text-[#cfcce6]">
            <span className="font-semibold text-white">Já usado em:</span> Digital Learning Week Rio 2026 <span aria-hidden="true">·</span> Oficina ADT Studio{' '}
            <span aria-hidden="true">·</span> Seminário Electron (IFAL)
          </p>
          <p className="mt-3 inline-flex items-center gap-2 rounded-full bg-white/[0.07] px-4 py-1.5 text-[14px] font-medium text-[#e6e4f5] ring-1 ring-white/15">
            <Gauge className="size-4 text-[oklch(0.83_0.15_65)]" aria-hidden="true" /> 3.000 celulares numa mesma sala no teste de carga
          </p>
        </div>
      </div>

      {/* faixa de slides reais (como a da Gamma) */}
      <div className="cos-marquee relative mt-12" data-paused={still ? '' : undefined}>
        <h2 className="sr-only">Slides reais, feitos com o Apresenta.ai</h2>
        <div className="overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]">
          <ul className="cos-track flex w-max gap-5 py-4">
            {[...SLIDES, ...SLIDES].map((s, i) => (
              <li key={i} aria-hidden={i >= SLIDES.length ? true : undefined} className={cn('w-[16rem] shrink-0 sm:w-[22rem]', i % 2 ? 'rotate-[1.5deg]' : '-rotate-[1.5deg]')}>
                <img src={asset(s.src)} alt={i >= SLIDES.length ? '' : s.alt} loading="lazy" className="aspect-video w-full rounded-xl object-cover shadow-[0_20px_40px_-16px_rgb(0_0_0/0.7)] ring-1 ring-white/15" />
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="container-page mt-6 flex justify-end">
        <button
          type="button"
          onClick={onToggle}
          aria-pressed={still}
          className="inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-[14px] font-semibold text-[#cfcce6] ring-1 ring-white/20 hover:bg-white/10"
        >
          {still ? <Play className="size-4" aria-hidden="true" /> : <Pause className="size-4" aria-hidden="true" />}
          {still ? 'Retomar animações' : 'Pausar animações'}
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

function PhonePair({ a, b }: { a: { src: string; alt: string; label: string }; b: { src: string; alt: string; label: string } }) {
  return (
    <div className="flex items-end justify-center gap-5 px-6 pt-10 pb-8 sm:gap-8">
      {[a, b].map((p, i) => (
        <figure key={p.src} className="w-[40%] max-w-[13rem]">
          <Phone src={p.src} alt={p.alt} tilt={i ? 3 : -3} />
          <figcaption className="mt-3 text-center text-[13px] font-semibold text-[#cfcce6]">{p.label}</figcaption>
        </figure>
      ))}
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
      { icon: Smartphone, text: '3.000 celulares numa mesma sala no teste de carga' },
    ],
    visual: (
      <ScreenAndPhone
        side="right"
        screen={{ src: 'assets/decks/electron-enquete.jpg', alt: 'Projetor no seminário de Electron com a enquete “Você já ouviu falar de Electron?”.' }}
        phone={{ src: 'assets/decks/phone-electron.jpg', alt: 'Celular de quem assiste com a mesma enquete para responder.' }}
      />
    ),
    caption: 'Telas reais de apresentações que já aconteceram.',
  },
  {
    tag: 'Perguntas',
    icon: MessageCircleQuestion,
    title: 'Perguntas que só você vê.',
    body: 'Antes de enviar, a pessoa escolhe quem vê: só quem apresenta, ou a turma sem o nome dela. Para quem é tímido, ansioso ou tem TEA, a dúvida deixa de ficar guardada.',
    bullets: [
      { icon: Hand, text: 'Perguntar sem levantar a mão' },
      { icon: Smartphone, text: 'As perguntas chegam ao seu celular' },
      { icon: Check, text: 'Você decide o que projetar' },
    ],
    visual: (
      <PhonePair
        a={{ src: 'assets/decks/phone-ask.jpg', alt: 'Celular de quem assiste escrevendo uma pergunta com a opção “Só o professor”.', label: 'Quem pergunta' }}
        b={{ src: 'assets/decks/remote-perguntas.jpg', alt: 'Celular de quem apresenta com as perguntas recebidas e o botão Projetar.', label: 'Quem apresenta' }}
      />
    ),
  },
  {
    tag: 'Sinais',
    icon: Hand,
    title: 'Se alguém se perdeu, você fica sabendo.',
    body: '“Explicar mais devagar” chega ao celular de quem apresenta como uma contagem, sem nomes. A aula não para e ninguém fica exposto.',
    bullets: [
      { icon: Hand, text: 'Um toque, sem interromper' },
      { icon: EyeOff, text: 'Contagem anônima para quem apresenta' },
      { icon: BarChart3, text: 'Você ajusta o ritmo na hora' },
    ],
    visual: (
      <PhonePair
        a={{ src: 'assets/decks/phone-slow.jpg', alt: 'Celular de quem assiste com “Explicar mais devagar” tocado.', label: 'Quem assiste' }}
        b={{ src: 'assets/decks/remote-sinais.jpg', alt: 'Celular de quem apresenta mostrando “Explicar mais devagar: 2”.', label: 'Quem apresenta' }}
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
        <Phone src="assets/decks/phone-reader.jpg" alt="O slide como texto por títulos, para leitor de tela." tilt={-7} className="z-0 -mr-6 w-[32%] max-w-[11rem] translate-y-3" />
        <Phone src="assets/decks/phone-lowvision.jpg" alt="Modo baixa visão: slide ampliado e descrição em letra grande." className="z-10 w-[34%] max-w-[12rem]" />
        <Phone src="assets/decks/phone-ajustes2.jpg" alt="Ajustes de leitura: modo calmo, leitura facilitada, fundo creme e texto maior." tilt={7} className="z-0 -ml-6 w-[32%] max-w-[11rem] translate-y-3" />
      </div>
    ),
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
    <article id={f.id} className="relative grid scroll-mt-24 items-center gap-10 lg:grid-cols-2 lg:gap-16">
      <Puff className={cn('top-[-10%] h-[120%] w-[70%]', flip ? 'right-[-12%]' : 'left-[-12%]')} />
      <figure className={cn(flip && 'lg:order-2')}>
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
        <h3 className="mt-4 text-[2rem] leading-[1.08] font-semibold tracking-[-0.035em] text-balance sm:text-[2.5rem]">{f.title}</h3>
        <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{f.body}</p>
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
    <section id="recursos" aria-labelledby="recursos-title" className="relative scroll-mt-16 pt-10 pb-24 sm:pb-32">
      <div className="container-page">
        <SectionHead id="recursos-title" chip="Recursos" icon={Sparkles} lead="Projetor para todo mundo, celular para cada um.">
          Uma apresentação que <span className="bg-[image:var(--cos-ai)] bg-clip-text text-transparent">conversa com a sala</span>.
        </SectionHead>
        <div className="mt-20 grid gap-24 sm:gap-32">
          {FEATURES.map((f, i) => (
            <FeatureRow key={f.tag} f={f} flip={i % 2 === 1} />
          ))}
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
    used: 'Oficina ADT Studio',
    link: { label: 'Ver a Oficina ADT Studio', href: deckUrl('oficina-adt'), external: true },
  },
  {
    tag: 'Palestras e eventos',
    room: 'teatro' as RoomId,
    title: 'Plateia grande, perto do slide.',
    body: 'Quem está no fundo acompanha no celular, no idioma que escolher, e você recebe as perguntas sem microfone.',
    img: 'assets/decks/dlw-capa.jpg',
    tint: 'bg-[oklch(0.94_0.04_345)] dark:bg-[oklch(0.3_0.08_345)]',
    used: 'Digital Learning Week Rio 2026',
    link: { label: 'Ver a palestra na DLW Rio 2026', href: deckUrl('dlw-rio'), external: true },
  },
  {
    tag: 'Empresas e treinamentos',
    room: 'empresa' as RoomId,
    title: 'Ouvir a equipe sem parar a reunião.',
    body: 'Enquetes, mural e perguntas sem o nome de quem perguntou, para quem não falaria em voz alta.',
    img: 'assets/decks/electron-enquete.jpg',
    tint: 'bg-[oklch(0.95_0.05_75)] dark:bg-[oklch(0.32_0.06_70)]',
    used: null,
    link: { label: 'Quero testar na minha empresa', href: '#contato', external: false },
  },
]

function Audiences({ scenes }: { scenes: boolean }) {
  return (
    <section id="para-quem" aria-labelledby="para-quem-title" className="relative scroll-mt-16 pb-16 sm:pb-20">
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
                <div className={cn('flex h-full flex-col rounded-[27px] bg-card', !big && 'sm:grid sm:grid-cols-[1fr_1fr] sm:items-stretch')}>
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
                    {a.used && (
                      <p className="mt-4 text-[14px] text-muted-foreground">
                        Já usado em: <span className="font-semibold text-foreground">{a.used}</span>
                      </p>
                    )}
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

/* ------------------------------------------------------------------ exemplos + números (horizonte de um planeta) */

function Examples() {
  return (
    <section id="exemplos" aria-labelledby="exemplos-title" className="space-deep relative isolate scroll-mt-16 overflow-hidden pt-32 pb-20 sm:pt-40">
      <Space variant="band" stars={70} className="-z-10" />
      {/* horizonte de planeta no topo, com atmosfera (no lugar das colinas da Gamma) */}
      <div
        aria-hidden="true"
        className="absolute -top-[96rem] left-1/2 -z-10 size-[110rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_50%_100%,oklch(0.72_0.16_295/0.5),oklch(0.24_0.09_295)_16%,#0b0a1a_40%)] shadow-[0_30px_120px_10px_oklch(0.6_0.22_300/0.5),0_-40px_120px_oklch(0.7_0.17_50/0.35),0_10px_60px_4px_oklch(0.68_0.2_345/0.45)]"
      />
      <EdgeFade edge="top" />
      <Sparkle className="cos-float absolute top-[9rem] left-[12%] size-4 text-[oklch(0.83_0.15_65)]" />
      <Sparkle className="cos-float absolute top-[6rem] right-[15%] size-3 text-[oklch(0.82_0.12_295)] [animation-delay:-3s]" />
      <div className="container-page">
        <SectionHead id="exemplos-title" chip={examples.eyebrow} icon={Play} dark lead={examples.description}>
          {examples.title}
        </SectionHead>
        <div className="mt-14 grid gap-6 md:grid-cols-3 md:items-start">
          {examples.items.map((e, i) => (
            <a
              key={e.deck}
              href={deckUrl(e.deck)}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                'group flex flex-col overflow-hidden rounded-[1.75rem] bg-white/[0.06] p-2 ring-1 ring-white/15 backdrop-blur transition-[background-color,translate] duration-300 hover:-translate-y-1 hover:bg-white/[0.1] motion-reduce:transition-none',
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
          ))}
        </div>
      </div>
    </section>
  )
}

function Numbers() {
  return (
    <section aria-labelledby="numeros-title" className="space-deep relative isolate overflow-hidden pt-16 pb-24 sm:pb-28">
      <Space variant="band" stars={40} className="-z-10" />
      <EdgeFade edge="bottom" />
      <div className="container-page">
        <SectionHead id="numeros-title" chip="Teste de carga" icon={Gauge} dark>
          Feito para a sala cheia.
        </SectionHead>
        <dl className="mt-14 grid grid-cols-2 gap-y-10 lg:grid-cols-4">
          {numbers.items.map((n, i) => (
            <div key={n.label} className={cn('flex flex-col-reverse px-4 text-center sm:px-6', i % 2 === 1 && 'border-l border-white/15', i === 2 && 'lg:border-l')}>
              <dt className="mt-3 text-[16px] text-pretty text-[#cfcce6]">{n.label}</dt>
              <dd className="bg-[image:var(--cos-ai-light)] bg-clip-text text-[3rem] leading-none font-semibold tracking-[-0.045em] text-transparent sm:text-[4.25rem]">
                {n.value}
                <span className="text-[0.5em]">{n.unit}</span>
              </dd>
            </div>
          ))}
        </dl>
        <p className="mt-12 text-center text-[15px] text-[#cfcce6]">{numbers.caption}</p>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ equipe */

function Team() {
  const users = useGithubUsers(site.team)
  const [sel, setSel] = useState(0)
  const active = users[sel]
  return (
    <section id="equipe" aria-labelledby="equipe-title" className="relative scroll-mt-16 pt-10 pb-24 sm:pb-28">
      <div className="container-page">
        <SectionHead id="equipe-title" chip="Equipe" icon={Users} lead={`Equipe do IFAL, com orientação do ${site.advisor}.`}>
          Quem está por trás
        </SectionHead>
        <div className="mt-12 grid gap-6 lg:grid-cols-[1fr_1.1fr] lg:items-center">
          <div className="grid grid-cols-3 gap-3 sm:gap-4">
            {users.map((u, i) => {
              const [first, ...rest] = u.name.split(' ')
              return (
                <button
                  key={u.login}
                  type="button"
                  onClick={() => setSel(i)}
                  aria-pressed={i === sel}
                  className={cn(
                    'flex flex-col items-center gap-2 rounded-[1.25rem] p-3 ring-1 backdrop-blur transition-colors sm:p-4',
                    i === sel
                      ? 'bg-white ring-[color-mix(in_oklch,var(--cos-violet)_45%,transparent)] dark:bg-white/[0.12]'
                      : 'bg-white/60 ring-white hover:bg-white/90 dark:bg-white/[0.05] dark:ring-white/10 dark:hover:bg-white/[0.09]',
                  )}
                >
                  <img src={u.avatar_url} alt="" loading="lazy" className={cn('size-14 rounded-full object-cover ring-2 sm:size-20', i === sel ? 'ring-[var(--cos-violet)]' : 'ring-transparent')} />
                  <span className="text-center text-[13px] leading-tight font-semibold">
                    {first}
                    <span className="sr-only"> {rest.join(' ')}</span>
                  </span>
                </button>
              )
            })}
          </div>
          <div className="rounded-[1.75rem] bg-white/75 p-6 shadow-[0_30px_70px_-30px_rgb(60_30_140/0.35)] ring-1 ring-white backdrop-blur sm:p-8 dark:bg-white/[0.06] dark:ring-white/10">
            <div className="flex items-center gap-4">
              <img src={active.avatar_url} alt="" className="size-20 rounded-2xl object-cover" />
              <div>
                <h3 className="text-xl font-semibold">{active.name}</h3>
                <a href={active.html_url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-1.5 text-[15px] font-semibold text-[var(--cos-violet-ink)] hover:underline">
                  @{active.login} no GitHub <ExternalLink className="size-3.5" aria-hidden="true" />
                  <span className="sr-only"> (abre em nova aba)</span>
                </a>
              </div>
            </div>
            <p className="mt-4 text-pretty text-muted-foreground">
              {active.bio?.trim() || 'Integrante da equipe do Apresenta.ai, projeto do IFAL no Programa Centelha Alagoas.'}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ faq */

function FaqBlock() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="relative scroll-mt-16 pb-16 sm:pb-24">
      <div className="container-page grid gap-10 lg:grid-cols-[2fr_3fr] lg:gap-16">
        <div>
          <SectionHead id="faq-title" chip="FAQ" icon={MessageCircleQuestion} align="left">
            Perguntas frequentes
          </SectionHead>
          <p className="mt-4 text-lg text-muted-foreground">
            Não achou a resposta?{' '}
            <a href="#contato" className="font-semibold text-[var(--cos-violet-ink)] underline underline-offset-4">
              Fale com a equipe
            </a>
            .
          </p>
        </div>
        <Faq items={faq} className="rounded-[1.75rem] bg-white/70 px-6 py-2 ring-1 ring-white backdrop-blur sm:px-8 dark:bg-white/[0.04] dark:ring-white/10 [&>h3]:sr-only [&>ul]:mt-0 [&>ul]:border-y-0" />
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ cta final */

function FinalCta() {
  return (
    <section id="contato" aria-labelledby="contato-title" className="space-deep relative isolate scroll-mt-16 overflow-hidden pt-16 pb-24 sm:pb-32">
      <Space className="-z-10" />
      <EdgeFade edge="top" />
      <Stars count={40} />
      <div className="container-page grid items-start gap-12 lg:grid-cols-[5fr_6fr] lg:gap-16">
        <div className="lg:sticky lg:top-28">
          <Pill dark>
            <Sparkles className="size-3.5" aria-hidden="true" /> Programa Centelha Alagoas
          </Pill>
          <h2 id="contato-title" className="mt-5 text-[2.6rem] leading-[1.02] font-semibold tracking-[-0.045em] text-balance text-white sm:text-[3.75rem]">
            Quero testar o <span className="bg-[image:var(--cos-ai-light)] bg-clip-text text-transparent">Apresenta.ai</span>
          </h2>
          <p className="mt-5 text-lg text-[#cfcce6]">
            Estamos no Programa Centelha Alagoas e construindo junto com quem apresenta. Conte como você usaria, ou o que falta, e a equipe fala com você.
          </p>
          <div className="relative mt-12 hidden h-[22rem] lg:block" aria-hidden="true">
            <img src={asset('assets/decks/dlw-capa.jpg')} alt="" className="cos-float absolute top-6 left-0 w-[78%] rounded-xl shadow-2xl ring-1 ring-white/15" style={{ ['--r' as string]: '-3deg' }} />
            <div className="cos-float absolute top-0 right-[4%] w-[30%] [animation-delay:-3s]" style={{ ['--r' as string]: '5deg' }}>
              <Phone src="assets/decks/phone-dlw.jpg" alt="" />
            </div>
          </div>
        </div>
        <div className="text-foreground">
          <ContactForm source="site" submitLabel="Quero testar" className="cos-form" />
        </div>
      </div>
    </section>
  )
}

export function CosmosHome() {
  const [still, setStill] = useState(false)
  const v = useHomeVariants()
  const scenes = v.historia === 'both' || v.historia === 'cards'
  return (
    <div className="cosmos overflow-x-clip" data-still={still ? '' : undefined}>
      <Hero still={still} onToggle={() => setStill((s) => !s)} />
      {/* amanhecer → dia */}
      <div className="relative isolate">
        <DaySky seed={3} sparkles={22} rings="right" />
        <Horizon to="day" />
        <Features />
        <Audiences scenes={scenes} />
      </div>
      {(v.historia === 'both' || v.historia === 'tour') && <HistoriaTour />}
      {/* anoitecer: exemplos e números no horizonte de um planeta */}
      <div className="relative isolate bg-[var(--day)]">
        <Horizon to="night" />
      </div>
      <Examples />
      <Numbers />
      {/* de novo dia: equipe e perguntas */}
      <div className="relative isolate">
        <DaySky seed={11} sparkles={16} rings="left" />
        <Horizon to="day" />
        <Team />
        <FaqBlock />
        <Horizon to="night" />
      </div>
      <FinalCta />
    </div>
  )
}
