import type { CSSProperties } from 'react'
import { cn } from '@/lib/utils'

/*
 * Fundo "espaço" do app (onboarding e splash do Apresenta.AI): luz violeta desfocada atrás e
 * um campo de estrelas que pisca devagar. As posições vêm de um gerador com semente, para não
 * mudar a cada render. No modo de movimento reduzido as estrelas ficam paradas.
 */

function rng(seed: number) {
  let s = seed
  return () => {
    s = (s * 16807) % 2147483647
    return (s - 1) / 2147483646
  }
}

const make = (n: number, seed: number) => {
  const r = rng(seed)
  return Array.from({ length: n }, (_, i) => ({
    id: i,
    top: r() * 100,
    left: r() * 100,
    size: 1 + r() * 1.9,
    delay: -r() * 6,
    duration: 3 + r() * 4,
    low: 0.08 + r() * 0.15,
    high: 0.45 + r() * 0.45,
    accent: r() < 0.22,
  }))
}

const STARS = make(90, 7)

export function Stars({ className, count = 90 }: { className?: string; count?: number }) {
  return (
    <div aria-hidden="true" className={cn('pointer-events-none absolute inset-0 overflow-hidden', className)}>
      {STARS.slice(0, count).map((s) => (
        <span
          key={s.id}
          className="space-star absolute rounded-full"
          style={
            {
              top: `${s.top}%`,
              left: `${s.left}%`,
              width: s.size,
              height: s.size,
              background: s.accent ? 'var(--star-accent)' : 'var(--star-color)',
              animationDuration: `${s.duration}s`,
              animationDelay: `${s.delay}s`,
              '--tlow': s.low,
              '--thigh': s.high,
            } as CSSProperties
          }
        />
      ))}
    </div>
  )
}

/** Luz violeta (a mesma do splash do app), desfocada. */
export function Backlight({ className, variant = 'hero' }: { className?: string; variant?: 'hero' | 'band' }) {
  return (
    <div
      aria-hidden="true"
      className={cn('pointer-events-none absolute inset-0', className)}
      style={{
        background:
          variant === 'hero'
            ? `radial-gradient(ellipse 42% 46% at 28% 34%, var(--neb-1), transparent 70%),
               radial-gradient(ellipse 38% 42% at 74% 46%, var(--neb-2), transparent 70%),
               radial-gradient(ellipse 60% 40% at 50% 96%, var(--neb-3), transparent 70%)`
            : `radial-gradient(ellipse 50% 60% at 20% 50%, var(--neb-1), transparent 70%),
               radial-gradient(ellipse 50% 60% at 82% 40%, var(--neb-2), transparent 70%)`,
        filter: 'blur(56px)',
      }}
    />
  )
}

/** Um "céu" de espaço completo: fundo + luz + estrelas. */
export function Space({ className, variant = 'hero', stars = 90 }: { className?: string; variant?: 'hero' | 'band'; stars?: number }) {
  return (
    <div aria-hidden="true" className={cn('pointer-events-none absolute inset-0 overflow-hidden bg-[var(--space-bg)]', className)}>
      <Backlight variant={variant} />
      <Stars count={stars} />
    </div>
  )
}

/* ------------------------------------------------------------------ arte do "céu de dia" */

/** Estrela de quatro pontas do logo. */
export function Sparkle({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} style={style}>
      <path d="M12 0c.8 6.2 5 10.6 12 12-7 1.4-11.2 5.8-12 12-.8-6.2-5-10.6-12-12C7 10.6 11.2 6.2 12 0Z" fill="currentColor" />
    </svg>
  )
}

const makeSparkles = (n: number, seed: number) => {
  const r = rng(seed)
  return Array.from({ length: n }, (_, i) => ({
    id: i,
    top: 3 + r() * 94,
    // só nas laterais, para nunca ficar atrás de um título
    left: r() < 0.5 ? 1 + r() * 15 : 84 + r() * 14,
    size: 8 + r() * 12,
    amber: r() < 0.55,
    delay: -r() * 6,
    duration: 4 + r() * 4,
  }))
}

/** Estrelas de quatro pontas espalhadas (menos e maiores que a poeira de estrelas). */
export function SparkleField({ count = 18, seed = 3, className }: { count?: number; seed?: number; className?: string }) {
  const list = makeSparkles(count, seed)
  return (
    <div aria-hidden="true" className={cn('pointer-events-none absolute inset-0 overflow-hidden', className)}>
      {list.map((s) => (
        <Sparkle
          key={s.id}
          className="space-star absolute"
          style={
            {
              top: `${s.top}%`,
              left: `${s.left}%`,
              width: s.size,
              height: s.size,
              color: s.amber ? 'var(--spark-amber)' : 'var(--spark-violet)',
              animationDuration: `${s.duration}s`,
              animationDelay: `${s.delay}s`,
              '--tlow': 0.35,
              '--thigh': 0.95,
            } as CSSProperties
          }
        />
      ))}
    </div>
  )
}

/**
 * Fundo das seções "de dia" (Recursos, Para quem, Equipe, FAQ): anéis de órbita enormes e
 * quase transparentes, nuvens de nebulosa pastel e estrelas de quatro pontas. No tema escuro,
 * vira um céu noturno suave com luz violeta e estrelas.
 */
export function DaySky({ seed = 3, sparkles = 18, rings = 'right' }: { seed?: number; sparkles?: number; rings?: 'left' | 'right' }) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden bg-[var(--day)]">
      <div className="absolute inset-0 hidden dark:block">
        <Backlight variant="band" className="opacity-70" />
        <Stars count={30} />
      </div>
      <div
        className={cn(
          'cos-ring absolute top-[8%] size-[1400px] rounded-full',
          rings === 'right' ? 'left-[62%]' : 'right-[62%]',
        )}
      />
      <div
        className={cn(
          'cos-ring absolute top-[calc(8%+250px)] size-[900px] rounded-full',
          rings === 'right' ? 'left-[calc(62%+250px)]' : 'right-[calc(62%+250px)]',
        )}
      />
      <div className={cn('cos-ring absolute bottom-[-500px] size-[1100px] rounded-full', rings === 'right' ? '-left-[600px]' : '-right-[600px]')} />
      <SparkleField count={sparkles} seed={seed} />
    </div>
  )
}

/** Nuvem de nebulosa pastel (atrás de uma linha de recurso). */
export function Puff({ className }: { className?: string }) {
  return (
    <div aria-hidden="true" className={cn('pointer-events-none absolute -z-10', className)}>
      <div className="absolute inset-0 rounded-full bg-[var(--cloud-1)] blur-[70px]" />
      <div className="absolute top-[30%] left-[35%] size-[60%] rounded-full bg-[var(--cloud-2)] blur-[60px]" />
      <div className="absolute top-[45%] left-[5%] size-[45%] rounded-full bg-[var(--cloud-3)] blur-[60px]" />
    </div>
  )
}

/**
 * Passagem entre a noite e o dia (ou o contrário): um degradê longo com um "banco de nuvens"
 * de nebulosa no meio e estrelas que somem do lado claro. Sem bordas retas entre as seções.
 */
export function Horizon({ to, className }: { to: 'day' | 'night'; className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn('pointer-events-none relative h-56 overflow-hidden sm:h-80', className)}
      style={{
        background:
          to === 'day'
            ? 'linear-gradient(to bottom in oklab, var(--night), var(--dawn-1) 38%, var(--dawn-2) 66%, var(--day))'
            : 'linear-gradient(to top in oklab, var(--night), var(--dawn-1) 38%, var(--dawn-2) 66%, var(--day))',
      }}
    >
      <div
        className="absolute inset-0"
        style={{ maskImage: `linear-gradient(to ${to === 'day' ? 'bottom' : 'top'}, black, transparent 70%)` }}
      >
        <Stars count={40} className="space-deep" />
      </div>
      <div className="absolute inset-x-0 top-[55%] h-0">
        <span className="absolute -top-16 left-[-6%] h-32 w-[46%] rounded-[50%] bg-[var(--cloud-1)] blur-[60px]" />
        <span className="absolute -top-10 left-[28%] h-24 w-[40%] rounded-[50%] bg-[var(--cloud-2)] blur-[60px]" />
        <span className="absolute -top-14 right-[-4%] h-28 w-[42%] rounded-[50%] bg-[var(--cloud-3)] blur-[60px]" />
        <span className="absolute -top-6 left-[12%] h-16 w-[70%] rounded-[50%] bg-[var(--cloud-1)] opacity-60 blur-[50px]" />
      </div>
    </div>
  )
}

/** Planeta com anel (âmbar → rosa), brilhante como o logo. */
export function RingedPlanet({ className, size = 140 }: { className?: string; size?: number }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 200 200" width={size} height={size} className={className}>
      <defs>
        <radialGradient id="cos-planet" cx="35%" cy="30%" r="75%">
          <stop offset="0" stopColor="oklch(0.93 0.1 80)" />
          <stop offset="0.45" stopColor="oklch(0.78 0.16 55)" />
          <stop offset="1" stopColor="oklch(0.55 0.22 350)" />
        </radialGradient>
        <linearGradient id="cos-ring" x1="0" x2="1">
          <stop offset="0" stopColor="oklch(0.85 0.1 300)" stopOpacity="0.2" />
          <stop offset="0.5" stopColor="oklch(0.95 0.06 70)" stopOpacity="0.95" />
          <stop offset="1" stopColor="oklch(0.8 0.14 330)" stopOpacity="0.3" />
        </linearGradient>
        <clipPath id="cos-ring-front">
          <rect x="0" y="104" width="200" height="96" />
        </clipPath>
      </defs>
      <g transform="rotate(-18 100 104)">
        <ellipse cx="100" cy="104" rx="96" ry="22" fill="none" stroke="url(#cos-ring)" strokeWidth="6" />
        <circle cx="100" cy="100" r="56" fill="url(#cos-planet)" />
        <ellipse cx="100" cy="104" rx="96" ry="22" fill="none" stroke="url(#cos-ring)" strokeWidth="6" clipPath="url(#cos-ring-front)" />
      </g>
      <ellipse cx="80" cy="74" rx="20" ry="11" fill="white" opacity="0.35" transform="rotate(-30 80 74)" />
    </svg>
  )
}
