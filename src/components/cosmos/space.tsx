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
