import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { useReducedMotion } from 'motion/react'
import {
  Accessibility,
  ArrowRight,
  BarChart3,
  Hand,
  Languages,
  MessageCircleQuestion,
  QrCode,
} from 'lucide-react'
import { asset } from '@/lib/asset'
import { cn } from '@/lib/utils'
import { hero } from '@/content/landing'
import { Phone } from '../devices'

/*
 * Heróis E e F: direções "profissionais com efeito uau" pedidas depois da D.
 * E: título grande no estilo do site do ADT Studio, ícones flutuando, um CTA forte e
 *    a janela do produto que começa inclinada em 3D e se endireita ao rolar, com
 *    avisos reais da sala da Oficina ADT entrando uma vez.
 * F: palco escuro de evento: o projetor sob um foco de luz e um arco de celulares
 *    reais da plateia, ligados ao projetor por linhas que se desenham uma vez.
 * Tudo com telas reais da Oficina ADT; com movimento reduzido, nada se mexe.
 */

function PrimaryCta() {
  return (
    <a
      href={hero.primary.href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex h-14 items-center gap-2 rounded-full bg-primary px-8 text-[17px] font-bold text-primary-foreground shadow-[0_14px_30px_-12px_rgb(255_169_77/0.9)] transition-[background-color,transform] hover:-translate-y-0.5 hover:bg-primary-hover motion-reduce:transform-none"
    >
      {hero.primary.label}
      <ArrowRight className="size-5" aria-hidden="true" />
      <span className="sr-only"> (abre em nova aba)</span>
    </a>
  )
}

function SecondaryLink({ dark = false }: { dark?: boolean }) {
  return (
    <a href={hero.secondary.href} className={cn('font-bold underline-offset-4 hover:underline', dark ? 'text-band-foreground' : 'text-link')}>
      ou {hero.secondary.label.toLowerCase()}
    </a>
  )
}

const META = 'No navegador · sem conta para quem assiste · leitor de tela e baixa visão'

/* ─── E ─────────────────────────────────────────────────────────────────── */

const TILES = [
  { Icon: QrCode, cls: 'left-[4%] top-[18%] -rotate-6', tint: 'text-link' },
  { Icon: BarChart3, cls: 'left-[10%] top-[58%] rotate-3', tint: 'text-[#b4530a] dark:text-primary' },
  { Icon: Languages, cls: 'left-[20%] top-[2%] rotate-6', tint: 'text-foreground' },
  { Icon: MessageCircleQuestion, cls: 'right-[6%] top-[12%] rotate-6', tint: 'text-link' },
  { Icon: Accessibility, cls: 'right-[4%] top-[56%] -rotate-3', tint: 'text-foreground' },
  { Icon: Hand, cls: 'right-[18%] top-[0%] -rotate-6', tint: 'text-[#b4530a] dark:text-primary' },
]

const TOASTS = [
  { who: 'Pergunta nova', text: '“Como eu reviso a descrição que a IA escreveu?”', delay: 0.9 },
  { who: 'Sinais da turma', text: 'Explicar mais devagar: 2', delay: 1.9 },
  { who: 'Enquete', text: '6 de 6 responderam', delay: 2.9 },
]

/** 0 no topo, 1 quando a janela chegou no meio da tela: dirige a inclinação 3D. */
function useTiltProgress(ref: React.RefObject<HTMLElement | null>, off: boolean) {
  const [p, setP] = useState(off ? 1 : 0)
  useEffect(() => {
    if (off) return setP(1)
    let raf = 0
    const on = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const r = ref.current?.getBoundingClientRect()
        if (!r) return
        const v = 1 - Math.min(1, Math.max(0, (r.top - innerHeight * 0.25) / (innerHeight * 0.55)))
        setP(v)
      })
    }
    on()
    addEventListener('scroll', on, { passive: true })
    addEventListener('resize', on)
    return () => {
      cancelAnimationFrame(raf)
      removeEventListener('scroll', on)
      removeEventListener('resize', on)
    }
  }, [ref, off])
  return p
}

export function HeroE() {
  const reduce = !!useReducedMotion()
  const frame = useRef<HTMLDivElement>(null)
  const p = useTiltProgress(frame, reduce)
  const tilt: CSSProperties = reduce
    ? {}
    : { transform: `perspective(1600px) rotateX(${(1 - p) * 22}deg) scale(${0.92 + p * 0.08})`, transformOrigin: '50% 0%' }

  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden pt-32 pb-20 sm:pt-40">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[52rem] [background-image:linear-gradient(var(--grid-color)_1px,transparent_1px),linear-gradient(90deg,var(--grid-color)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:radial-gradient(ellipse_at_50%_20%,black_25%,transparent_70%)]"
      />
      <div aria-hidden="true" className="pointer-events-none absolute top-0 left-1/2 -z-10 h-[34rem] w-[60rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,var(--fill-lilac),transparent)] opacity-90" />

      <div className="relative container-page text-center">
        {/* ícones flutuando, só no desktop e só decorativos */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden lg:block">
          {TILES.map(({ Icon, cls, tint }, i) => (
            <span
              key={i}
              className={cn('hero-tile absolute grid size-[4.5rem] place-items-center rounded-[1.25rem] border border-border bg-card shadow-[0_18px_36px_-18px_rgb(27_34_64/0.35)]', cls)}
              style={{ animationDelay: `${0.15 + i * 0.08}s` }}
            >
              <Icon className={cn('size-8', tint)} strokeWidth={1.75} />
            </span>
          ))}
        </div>

        <a
          href="#para-quem-apresenta"
          className="relative inline-flex items-center gap-2 rounded-full border border-border bg-card/90 py-1 pr-3 pl-1 text-sm font-semibold shadow-sm backdrop-blur"
        >
          <span className="rounded-full bg-band px-2.5 py-0.5 font-mono text-xs font-semibold text-band-foreground">Novo</span>
          Modo palestra com perguntas moderadas
          <ArrowRight className="size-4" aria-hidden="true" />
        </a>

        <h1 id="hero-title" className="relative mx-auto mt-8 max-w-5xl text-[2.9rem] leading-[0.98] font-extrabold tracking-[-0.045em] text-balance sm:text-7xl lg:text-[5.75rem]">
          Apresentações que <span className="text-link">a plateia responde.</span>
        </h1>
        <p className="relative mx-auto mt-7 max-w-2xl text-lg text-muted-foreground text-pretty sm:text-xl">
          {hero.lead} <span className="font-semibold text-foreground">{hero.a11y}</span>
        </p>
        <div className="relative mt-10 flex flex-col items-center gap-4">
          <PrimaryCta />
          <SecondaryLink />
          <p className="text-sm text-muted-foreground">{META}</p>
        </div>
      </div>

      {/* janela do produto: inclinada em 3D, se endireita ao rolar */}
      <div className="container-page mt-16 sm:mt-20">
        <div ref={frame} className="relative mx-auto max-w-5xl will-change-transform" style={tilt}>
          <div className="overflow-hidden rounded-[1.25rem] border border-border bg-card shadow-[0_40px_80px_-30px_rgb(27_34_64/0.45)] dark:shadow-none">
            <div className="flex items-center gap-2 border-b border-border px-4 py-3" aria-hidden="true">
              <span className="size-3 rounded-full bg-[#ff6159]" />
              <span className="size-3 rounded-full bg-[#ffbd2e]" />
              <span className="size-3 rounded-full bg-[#28c941]" />
              <span className="mx-auto rounded-md bg-muted px-3 py-1 font-mono text-xs text-muted-foreground">Oficina ADT Studio · slide 6 de 87</span>
            </div>
            <img
              src={asset('assets/decks/proj-hero.jpg')}
              alt="Projetor na Oficina ADT Studio com a enquete “O que te trouxe a esta oficina?”: 6 de 6 responderam."
              width={1600}
              height={900}
              className="block aspect-video w-full object-cover"
            />
          </div>
          <Phone
            src="assets/decks/phone-ask.jpg"
            alt="Celular de um participante escrevendo uma pergunta com a opção “Só o professor” marcada."
            className="absolute -right-3 -bottom-10 w-[22%] max-w-[12rem] rotate-3 sm:-right-8"
          />
          {/* avisos reais da sala, entram uma vez */}
          <ul aria-label="Avisos que chegam para quem apresenta" className="absolute top-[14%] -left-3 hidden w-64 flex-col gap-3 md:flex lg:-left-24 xl:-left-36">
            {TOASTS.map((t) => (
              <li
                key={t.who}
                className="hero-toast rounded-2xl border border-border bg-card/95 p-3.5 text-left shadow-[0_18px_36px_-18px_rgb(27_34_64/0.45)] backdrop-blur"
                style={{ animationDelay: `${t.delay}s` }}
              >
                <p className="text-xs font-bold tracking-[0.08em] text-muted-foreground uppercase">{t.who}</p>
                <p className="mt-1 text-[15px] font-semibold">{t.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

/* ─── F ─────────────────────────────────────────────────────────────────── */

const AUDIENCE = [
  { src: 'assets/decks/phone-poll.jpg', label: 'Votou', alt: 'Celular com o voto registrado na enquete.' },
  { src: 'assets/decks/phone-ask.jpg', label: 'Perguntou só ao professor', alt: 'Celular escrevendo uma pergunta só para o professor.' },
  { src: 'assets/decks/phone-slow.jpg', label: 'Explicar mais devagar', alt: 'Celular com o botão Explicar mais devagar acionado.' },
  { src: 'assets/decks/phone-reader.jpg', label: 'Leitor de tela', alt: 'Celular no modo leitor de tela, com o slide em texto.' },
  { src: 'assets/decks/phone-calm.jpg', label: 'Modo calmo', alt: 'Celular com fundo creme, leitura facilitada e modo calmo.' },
]
// posição de cada celular no arco (em % da largura do palco) e a inclinação
const ARC = [
  { x: 10, y: 22, r: -10 },
  { x: 29, y: 8, r: -5 },
  { x: 50, y: 2, r: 0 },
  { x: 71, y: 8, r: 5 },
  { x: 90, y: 22, r: 10 },
]

export function HeroF() {
  const reduce = !!useReducedMotion()
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden pt-32 sm:pt-40">
      <div className="container-page text-center">
        <h1 id="hero-title" className="mx-auto max-w-5xl text-[2.9rem] leading-[0.98] font-extrabold tracking-[-0.045em] text-balance sm:text-7xl lg:text-[5.5rem]">
          Uma tela fala. <span className="text-link">A sala inteira responde.</span>
        </h1>
        <p className="mx-auto mt-7 max-w-2xl text-lg text-muted-foreground text-pretty sm:text-xl">
          {hero.lead} <span className="font-semibold text-foreground">{hero.a11y}</span>
        </p>
        <div className="mt-10 flex flex-col items-center gap-4">
          <PrimaryCta />
          <SecondaryLink />
        </div>
      </div>

      {/* o palco: escuro, com foco de luz */}
      <div className="relative mt-16 bg-band pt-14 pb-20 text-band-foreground sm:mt-20 sm:pt-20">
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[36rem] bg-[radial-gradient(40%_60%_at_50%_0%,rgb(255_255_255/0.16),transparent_70%)]" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-[radial-gradient(60%_100%_at_50%_100%,rgb(255_169_77/0.14),transparent_70%)]" />
        <div className="relative container-page">
          <figure className="relative mx-auto w-full max-w-3xl">
            <div className="overflow-hidden rounded-xl border border-white/15 shadow-[0_0_0_1px_rgb(255_255_255/0.04),0_30px_90px_-20px_rgb(255_255_255/0.25)]">
              <img
                src={asset('assets/decks/proj-hero.jpg')}
                alt="Projetor na Oficina ADT Studio com os totais da enquete: 6 de 6 responderam."
                width={1600}
                height={900}
                className="block aspect-video w-full object-cover"
              />
            </div>
          </figure>

          {/* arco da plateia (desktop) com linhas até o projetor */}
          <div className="relative mx-auto mt-2 hidden h-[27rem] max-w-6xl md:block">
            <svg aria-hidden="true" className="absolute inset-0 size-full overflow-visible" viewBox="0 0 1000 400" preserveAspectRatio="none">
              {ARC.map((a, i) => (
                <path
                  key={i}
                  d={`M ${a.x * 10} ${(a.y + 5) * 4} Q ${((a.x + 50) / 2) * 10} ${(a.y - 10) * 4} 500 -6`}
                  fill="none"
                  stroke="rgb(255 169 77 / 0.6)"
                  strokeWidth="2"
                  strokeLinecap="round"
                  className={cn(!reduce && 'stage-line')}
                  style={{ animationDelay: `${0.4 + i * 0.15}s` }}
                />
              ))}
            </svg>
            <ul aria-label="A plateia, cada um no seu celular" className="relative size-full">
              {AUDIENCE.map((m, i) => (
                <li
                  key={m.src}
                  className="absolute flex w-36 -translate-x-1/2 flex-col items-center gap-3 lg:w-40"
                  style={{ left: `${ARC[i].x}%`, top: `${ARC[i].y + 6}%` }}
                >
                  <Phone src={m.src} alt={m.alt} className="w-full shadow-[0_24px_48px_-16px_rgb(0_0_0/0.7)]" />
                  <span className="rounded-full bg-white/10 px-3 py-1 text-[13px] font-semibold whitespace-nowrap text-band-foreground ring-1 ring-white/15">
                    {m.label}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* celular: três aparelhos lado a lado, sem linhas */}
          <ul aria-label="A plateia, cada um no seu celular" className="mt-8 grid grid-cols-3 gap-3 md:hidden">
            {AUDIENCE.slice(0, 3).map((m) => (
              <li key={m.src} className="flex flex-col items-center gap-2">
                <Phone src={m.src} alt={m.alt} className="w-full" />
                <span className="text-center text-xs font-semibold text-band-foreground">{m.label}</span>
              </li>
            ))}
          </ul>
          <p className="mt-12 text-center text-sm text-band-foreground/85">{META}</p>
        </div>
      </div>
    </section>
  )
}
