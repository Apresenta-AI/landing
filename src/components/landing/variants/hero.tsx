import { useEffect, useState } from 'react'
import { useReducedMotion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { BlurFade } from '@/components/magicui/blur-fade'
import { asset } from '@/lib/asset'
import { cn } from '@/lib/utils'
import { hero } from '@/content/landing'
import { HeroStage } from '../sections'

function Ctas({ center = true }: { center?: boolean }) {
  return (
    <div className={cn('flex flex-col gap-3 sm:flex-row', center && 'justify-center')}>
      <Button asChild size="lg" className="h-12 rounded-full bg-primary px-7 text-base font-bold text-primary-foreground hover:bg-primary-hover">
        <a href={hero.primary.href} target="_blank" rel="noopener noreferrer">
          {hero.primary.label}
          <ArrowUpRight className="size-4" aria-hidden="true" />
          <span className="sr-only"> (abre em nova aba)</span>
        </a>
      </Button>
      <Button asChild size="lg" variant="outline" className="h-12 rounded-full border-foreground/25 bg-card px-7 text-base font-bold">
        <a href={hero.secondary.href}>{hero.secondary.label}</a>
      </Button>
    </div>
  )
}

/* ─── B · palavra girando numa pílula laranja (#29) sobre o degradê do logo (#43) ─── */

const WORDS = ['aula', 'palestra', 'treinamento', 'oficina']

/** Passa pelas quatro palavras uma vez (5 s, dentro do limite de 5 s da WCAG 2.2.2) e para na primeira. */
function RotatingWord() {
  const reduce = useReducedMotion()
  const [i, setI] = useState(0)
  useEffect(() => {
    if (reduce) return
    let n = 0
    const t = setInterval(() => {
      n += 1
      setI(n % WORDS.length)
      if (n >= WORDS.length) clearInterval(t)
    }, 1250)
    return () => clearInterval(t)
  }, [reduce])
  return (
    <span
      key={WORDS[i]}
      aria-hidden="true"
      className="inline-block animate-in fade-in slide-in-from-bottom-3 rounded-[0.4em] bg-primary px-[0.35em] text-primary-foreground duration-300 motion-reduce:animate-none"
    >
      {WORDS[i]}
    </span>
  )
}

export function HeroB() {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden pt-32 pb-24 sm:pt-40 sm:pb-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(180deg,var(--fill-lilac)_0%,var(--fill-cyan)_38%,var(--fill-pink)_70%,var(--background)_100%)]"
      />
      <div className="container-page text-center">
        <BlurFade>
          <p className="font-mono text-[0.8rem] font-medium tracking-[0.06em] text-brand uppercase">{hero.title}</p>
        </BlurFade>
        <BlurFade delay={0.05}>
          <h1 id="hero-title" className="mx-auto mt-6 max-w-5xl text-[2.5rem] leading-[1.12] font-extrabold tracking-[-0.03em] text-balance sm:text-6xl lg:text-7xl">
            <span className="sr-only">Faça sua aula, palestra, treinamento ou oficina participar.</span>
            <span aria-hidden="true">
              Faça sua <RotatingWord />
              <br />
              participar.
            </span>
          </h1>
        </BlurFade>
        <BlurFade delay={0.1}>
          <p className="mx-auto mt-7 max-w-2xl text-lg text-foreground/80 text-pretty sm:text-xl">
            {hero.lead} <span className="font-semibold text-foreground">{hero.a11y}</span>
          </p>
        </BlurFade>
        <BlurFade delay={0.15}>
          <div className="mt-9">
            <Ctas />
          </div>
        </BlurFade>
      </div>
      <BlurFade delay={0.2}>
        <div className="container-page mt-16 sm:mt-20">
          <HeroStage />
        </div>
      </BlurFade>
    </section>
  )
}

/* ─── C · logo no centro com a plateia chegando (#64) e o código em placas (#62) ─── */

const LEFT_CHIPS = [
  { text: 'Pode repetir o passo 2?', tag: 'Pergunta' },
  { text: 'Não entendi', tag: 'Sinal' },
  { text: 'Explicar mais devagar', tag: 'Sinal' },
]
const RIGHT_CHIPS = [
  { text: 'Tudo certo ✓', tag: 'Rodada' },
  { text: 'Quero tornar meu material acessível', tag: 'Voto' },
  { text: 'Só o professor vê', tag: 'Pergunta' },
]

function StreamChip({ text, tag, side, delay, mobile = true }: { text: string; tag: string; side: 'left' | 'right'; delay: number; mobile?: boolean }) {
  return (
    <li
      className={cn(
        'hero-chip flex w-fit max-w-full items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-[0.95rem] shadow-card',
        side === 'left' ? 'hero-chip-left self-end' : 'hero-chip-right self-start',
        !mobile && 'hidden sm:flex',
      )}
      style={{ animationDelay: `${delay}s` }}
    >
      <span className="font-mono text-[0.72rem] font-semibold tracking-wide text-brand uppercase">{tag}</span>
      <span className="font-semibold">{text}</span>
    </li>
  )
}

const CODE = '482913'

/** Código de exemplo que entra como um painel de aeroporto. Fica estático com movimento reduzido. */
function SplitFlap() {
  const reduce = useReducedMotion()
  const [shown, setShown] = useState(reduce ? CODE : '000000')
  useEffect(() => {
    if (reduce) {
      setShown(CODE)
      return
    }
    let tick = 0
    const t = setInterval(() => {
      tick += 1
      setShown(
        CODE.split('')
          .map((d, i) => (tick > 6 + i * 2 ? d : String((Number(d) + tick + i) % 10)))
          .join(''),
      )
      if (tick > 6 + CODE.length * 2) clearInterval(t)
    }, 70)
    return () => clearInterval(t)
  }, [reduce])
  return (
    <div className="flex flex-col items-center gap-3">
      <p className="text-sm font-semibold text-muted-foreground">Código de exemplo</p>
      <p className="flex items-center gap-1.5 sm:gap-2">
        <span className="sr-only">Código de exemplo: 482 913</span>
        {shown.split('').map((d, i) => (
          <span key={i} className="contents">
            {i === 3 && <span aria-hidden="true" className="w-2 sm:w-3" />}
            <span
              aria-hidden="true"
              className="relative grid h-14 w-10 place-items-center overflow-hidden rounded-lg bg-band font-mono text-3xl font-semibold text-band-foreground shadow-card sm:h-18 sm:w-13 sm:text-4xl"
            >
              {d}
              <span className="absolute inset-x-0 top-1/2 h-px bg-black/40" />
            </span>
          </span>
        ))}
      </p>
      <p className="text-[0.95rem] text-muted-foreground">Quem assiste digita o código ou lê o QR code. Sem conta e sem app.</p>
    </div>
  )
}

export function HeroC() {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden pt-32 pb-24 sm:pt-40 sm:pb-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-full bg-[radial-gradient(55%_45%_at_50%_45%,var(--fill-lilac),transparent_70%),radial-gradient(35%_30%_at_25%_60%,var(--fill-cyan),transparent_70%),radial-gradient(35%_30%_at_75%_60%,var(--fill-pink),transparent_70%)]"
      />
      <div className="container-page text-center">
        <BlurFade>
          <h1 id="hero-title" className="mx-auto max-w-4xl text-[2.4rem] leading-[1.06] font-extrabold tracking-[-0.03em] text-balance sm:text-6xl">
            {hero.title} {hero.titleLead} <span className="marker">{hero.titleMarked}</span>.
          </h1>
        </BlurFade>
        <BlurFade delay={0.05}>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground text-pretty sm:text-xl">
            {hero.lead} <span className="font-semibold text-foreground">{hero.a11y}</span>
          </p>
        </BlurFade>

        <div className="mt-14 grid items-center gap-6 lg:grid-cols-[1fr_auto_1fr] lg:gap-10">
          <ul aria-label="O que a plateia manda" className="order-2 flex flex-col items-center gap-3 lg:order-none lg:items-end">
            {LEFT_CHIPS.map((c, i) => (
              <StreamChip key={c.text} {...c} side="left" delay={0.3 + i * 0.45} mobile={i < 2} />
            ))}
          </ul>
          <div className="relative order-1 mx-auto lg:order-none">
            <div aria-hidden="true" className="absolute inset-[-18%] rounded-full bg-[radial-gradient(closest-side,var(--fill-peach),transparent)]" />
            <img
              src={asset('assets/logo-320.png')}
              srcSet={`${asset('assets/logo-160.png')} 160w, ${asset('assets/logo-320.png')} 320w`}
              sizes="(min-width: 640px) 220px, 160px"
              alt="Logo do Apresenta.ai"
              width={320}
              height={292}
              className="relative w-40 sm:w-[13.75rem]"
            />
          </div>
          <ul aria-label="O que chega para quem apresenta" className="order-3 flex flex-col items-center gap-3 lg:order-none lg:items-start">
            {RIGHT_CHIPS.map((c, i) => (
              <StreamChip key={c.text} {...c} side="right" delay={0.5 + i * 0.45} mobile={i < 2} />
            ))}
          </ul>
        </div>

        <div className="mt-14">
          <SplitFlap />
        </div>
        <div className="mt-10">
          <Ctas />
        </div>
      </div>
    </section>
  )
}
