import { useState } from 'react'
import { useReducedMotion } from 'motion/react'
import { ArrowDown, Pause, Play } from 'lucide-react'
import { BlurFade } from '@/components/magicui/blur-fade'
import { asset } from '@/lib/asset'
import { cn } from '@/lib/utils'
import { hero } from '@/content/landing'
import { Ctas } from './hero'

/*
 * Hero D (#64, Lemon): slides comuns entram pela esquerda, passam pelo logo e saem
 * à direita como slides interativos de verdade (telas reais da Oficina ADT, DLW Rio
 * e Electron). A esteira é só CSS (transform), para no mouse, no foco e no botão
 * de pausa (WCAG 2.2.2); com movimento reduzido vira uma composição parada.
 */

const COPY = {
  title: 'Seus slides de sempre.',
  titleMarked: 'Agora com a plateia dentro.',
  lead: 'O Apresenta.ai transforma o conteúdo que você já tem em slides com enquete, perguntas, mural e modo acessível. Quem assiste participa pelo celular.',
  sr: 'Ilustração: slides comuns, só com tópicos, entram no Apresenta.ai e saem como slides interativos com enquete ao vivo, perguntas que só o professor vê, passo a passo e mural.',
}

// Entradas: cartões de tópicos feitos em HTML, com assuntos reais dos decks mantidos.
const INPUTS = [
  { title: 'O que é Electron?', lines: [78, 64, 70] },
  { title: 'Lei Brasileira de Inclusão', lines: [72, 80, 56] },
  { title: 'Materiais didáticos digitais', lines: [66, 74, 60] },
  { title: 'Comunicação entre processos', lines: [80, 58, 68] },
  { title: 'Formatos digitais acessíveis', lines: [70, 62, 76] },
]

// Saídas: telas reais do runtime.
const OUTPUTS = [
  { src: 'assets/decks/proj-totais.jpg', alt: '', label: 'Enquete ao vivo', kind: 'wide' as const, pos: 'object-top' },
  { src: 'assets/decks/phone-ask.jpg', alt: '', label: 'Só o professor vê', kind: 'phone' as const, pos: 'object-top' },
  { src: 'assets/decks/dlw-taxonomia.jpg', alt: '', label: 'Passo a passo', kind: 'wide' as const, pos: 'object-center' },
  { src: 'assets/decks/phone-board.jpg', alt: '', label: 'Mural', kind: 'phone' as const, pos: 'object-top' },
  { src: 'assets/decks/electron-enquete.jpg', alt: '', label: 'Enquete', kind: 'wide' as const, pos: 'object-center' },
  { src: 'assets/decks/phone-poll.jpg', alt: '', label: 'Voto registrado', kind: 'phone' as const, pos: 'object-top' },
]

function PptxCard({ title, lines }: { title: string; lines: number[] }) {
  return (
    <div className="relative flex h-40 w-64 shrink-0 flex-col rounded-lg border border-[#d6d6d6] bg-[#f4f4f4] p-4 text-[#3a3a3a] shadow-sm dark:border-[#3b3f57] dark:bg-[#23263d] dark:text-[#d9dbe6]">
      <span className="absolute top-2 right-2 rounded bg-[#e0e0e0] px-1.5 py-0.5 font-mono text-[0.7rem] font-semibold text-[#4a4a4a] dark:bg-[#33374f] dark:text-[#c9cbd8]">
        .pptx
      </span>
      <p className="pr-12 font-sans text-[0.95rem] font-bold">{title}</p>
      <ul className="mt-3 grid gap-2">
        {lines.map((w, i) => (
          <li key={i} className="flex items-center gap-2">
            <span className="size-1.5 rounded-full bg-[#9a9a9a]" />
            <span className="h-2 rounded bg-[#cfcfcf] dark:bg-[#3e4260]" style={{ width: `${w}%` }} />
          </li>
        ))}
      </ul>
    </div>
  )
}

function OutputCard({ src, label, kind, pos, small = false }: (typeof OUTPUTS)[number] & { small?: boolean }) {
  return (
    <figure className={cn('relative h-40 shrink-0 overflow-hidden rounded-lg border border-border bg-card shadow-card', kind === 'wide' ? (small ? 'w-52' : 'w-64') : 'w-[6.5rem] rounded-2xl border-[4px] border-[#1b2240] dark:border-[#2e3254]')}>
      <img src={asset(src)} alt="" loading="lazy" className={cn('size-full object-cover', pos)} />
      <figcaption className="absolute right-1.5 bottom-1.5 left-1.5 w-fit max-w-[calc(100%-0.75rem)] rounded-xl bg-band px-2 py-0.5 text-[0.7rem] leading-tight font-semibold text-band-foreground">
        {label}
      </figcaption>
    </figure>
  )
}

function Track({ children, side }: { children: React.ReactNode; side: 'in' | 'out' }) {
  return (
    <div className={cn('conveyor-lane relative overflow-hidden py-4', side === 'in' ? 'conveyor-in' : 'conveyor-out')}>
      <div className="conveyor-track flex w-max gap-5">
        {children}
        {children}
      </div>
    </div>
  )
}

export function HeroD() {
  const reduce = useReducedMotion()
  const [paused, setPaused] = useState(false)
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[40rem] bg-[radial-gradient(60%_50%_at_50%_0%,var(--fill-lilac),transparent_70%),radial-gradient(40%_40%_at_85%_30%,var(--fill-peach),transparent_70%)]"
      />
      <div className="container-page text-center">
        <BlurFade>
          <h1 id="hero-title" className="mx-auto max-w-4xl text-[2.4rem] leading-[1.06] font-extrabold tracking-[-0.03em] text-balance sm:text-6xl">
            {COPY.title} <span className="marker">{COPY.titleMarked}</span>
          </h1>
        </BlurFade>
        <BlurFade delay={0.05}>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground text-pretty sm:text-xl">
            {COPY.lead} <span className="font-semibold text-foreground">{hero.a11y}</span>
          </p>
        </BlurFade>
        <BlurFade delay={0.1}>
          <div className="mt-9">
            <Ctas />
          </div>
        </BlurFade>
      </div>

      <p className="sr-only">{COPY.sr}</p>

      {/* Desktop e tablet: esteira contínua passando pelo logo */}
      <div className="conveyor-wrap relative mt-16 hidden md:block">
        <div
          aria-hidden="true"
          data-paused={paused || undefined}
          className="conveyor grid grid-cols-[1fr_auto_1fr] items-center"
        >
          <Track side="in">
            {INPUTS.map((c) => (
              <PptxCard key={c.title} {...c} />
            ))}
          </Track>
          <div className="relative z-10 mx-2 grid size-56 place-items-center lg:size-64">
            <div className="absolute inset-0 rounded-full bg-[radial-gradient(closest-side,var(--background)_60%,transparent)]" />
            <div className="absolute inset-6 rounded-full bg-[radial-gradient(closest-side,var(--fill-peach),transparent)]" />
            <img src={asset('assets/logo-320.png')} alt="" width={320} height={292} className="relative w-40 lg:w-48" />
          </div>
          <Track side="out">
            {OUTPUTS.map((c) => (
              <OutputCard key={c.label} {...c} />
            ))}
          </Track>
        </div>
        {!reduce && (
          <div className="container-page mt-4 flex justify-center">
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-pressed={paused}
              className="inline-flex min-h-10 items-center gap-2 rounded-full border border-input/60 bg-card px-4 text-sm font-semibold"
            >
              {paused ? <Play className="size-4" aria-hidden="true" /> : <Pause className="size-4" aria-hidden="true" />}
              {paused ? 'Continuar animação' : 'Pausar animação'}
            </button>
          </div>
        )}
      </div>

      {/* Celular: um par antes → logo → depois, na vertical */}
      <div aria-hidden="true" className="container-page mt-12 flex flex-col items-center gap-4 md:hidden">
        <PptxCard {...INPUTS[1]} />
        <ArrowDown className="size-5 text-muted-foreground" />
        <img src={asset('assets/logo-160.png')} alt="" width={160} height={146} className="w-24" />
        <ArrowDown className="size-5 text-muted-foreground" />
        <div className="flex items-end gap-3">
          <OutputCard {...OUTPUTS[0]} small />
          <OutputCard {...OUTPUTS[1]} />
        </div>
      </div>
    </section>
  )
}
