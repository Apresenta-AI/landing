import { useId, type CSSProperties, type ReactNode } from 'react'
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

/**
 * Um "céu" de espaço completo: fundo + luz + estrelas. `fade` esmaece a luz antes das bordas
 * (160px), para o desfoque nunca ser cortado numa linha reta pela borda da seção.
 */
export function Space({
  className,
  variant = 'hero',
  stars = 90,
  fade = 'y',
}: {
  className?: string
  variant?: 'hero' | 'band'
  stars?: number
  fade?: 'y' | 'bottom' | 'none'
}) {
  return (
    <div aria-hidden="true" className={cn('pointer-events-none absolute inset-0 overflow-hidden bg-[var(--space-bg)]', className)}>
      <div className={cn('absolute inset-0', fade === 'y' && 'cos-fade-y', fade === 'bottom' && 'cos-fade-b')}>
        <Backlight variant={variant} />
      </div>
      <Stars count={stars} />
    </div>
  )
}

/** Brilhos de uma seção da noite, num invólucro que some antes das bordas de cima e de baixo. */
export function Glows({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div aria-hidden="true" className={cn('cos-fade-y pointer-events-none absolute inset-0 -z-10', className)}>
      {children}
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
      {/* uma "lua" âmbar no anel maior, para ele ler como órbita e não como linha solta */}
      <span
        className={cn('cos-moon absolute top-[calc(8%+700px)] size-1.5 -translate-y-1/2 rounded-full', rings === 'right' ? 'left-[62%] -translate-x-1/2' : 'right-[62%] translate-x-1/2')}
      />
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

/* lóbulos do "banco de nuvens": [x, y, raio] num quadro de 1440x300 */
const BANK_BACK: [number, number, number][] = [
  [-40, 190, 110], [120, 170, 95], [260, 188, 80], [400, 156, 120], [560, 184, 90], [700, 164, 110],
  [860, 188, 84], [1000, 158, 118], [1160, 180, 96], [1300, 164, 112], [1460, 186, 100],
]
const BANK_FRONT: [number, number, number][] = [
  [40, 230, 90], [190, 216, 76], [330, 232, 70], [470, 210, 96], [640, 230, 80], [790, 212, 92],
  [940, 232, 74], [1080, 210, 98], [1240, 228, 82], [1390, 216, 94],
]

/**
 * Passagem entre a noite e o dia (ou o contrário). Curta (no máximo 320px): um degradê com
 * paradas suaves, um "banco de nuvens" em lóbulos (como o topo das nuvens da Gamma, aqui em
 * lavanda e rosa) na borda clara e três brilhos de nebulosa por cima da emenda. O lado escuro
 * termina exatamente em var(--night) e o claro em var(--day), as mesmas cores das seções vizinhas.
 */
export function Horizon({
  to,
  className,
  children,
  overlay = false,
  style,
}: {
  to: 'day' | 'night'
  className?: string
  children?: ReactNode
  /** Por cima do fim do hero: começa transparente (a cena aparece atrás) e termina no dia sólido. */
  overlay?: boolean
  style?: CSSProperties
}) {
  const dir = to === 'day' ? 'bottom' : 'top'
  return (
    <div
      aria-hidden="true"
      className={cn('cos-band pointer-events-none relative overflow-hidden', className)}
      style={{
        height: 'clamp(200px, 22vw, 320px)',
        // o lado claro termina transparente: o céu de dia (DaySky) e as nebulosas por trás aparecem sem emenda
        background: overlay
          ? `linear-gradient(to ${dir} in oklab, transparent, color-mix(in oklab, var(--dawn-1) 14%, transparent) 26%, color-mix(in oklab, var(--dawn-2) 42%, transparent) 46%, color-mix(in oklab, var(--day) 68%, transparent) 64%, color-mix(in oklab, var(--day) 86%, transparent) 78%, color-mix(in oklab, var(--day) 96%, transparent) 90%, var(--day))`
          : `linear-gradient(to ${dir} in oklab, var(--night), color-mix(in oklab, var(--night) 72%, var(--dawn-1)) 10%, var(--dawn-1) 26%, var(--dawn-2) 50%, color-mix(in oklab, var(--dawn-2) 40%, transparent) 66%, transparent 82%)`,
        ...style,
      }}
    >
      <div className="absolute inset-0" style={{ maskImage: `linear-gradient(to ${dir}, black, transparent 55%)` }}>
        <Stars count={60} className="space-deep" />
      </div>
      {/* brilhos de nebulosa sobre a emenda */}
      <div className={cn('cos-fade-band absolute inset-0', overlay && 'opacity-35')}>
        <div className={cn('absolute inset-x-0 h-0', to === 'day' ? 'top-[40%]' : 'top-[60%]')}>
          <span className="absolute -top-20 left-[4%] h-40 w-[38%] rounded-[50%] bg-[var(--bank-glow-1)] blur-[60px]" />
          <span className="absolute -top-16 left-[36%] h-32 w-[32%] rounded-[50%] bg-[var(--bank-glow-2)] blur-[60px]" />
          <span className="absolute -top-20 right-[2%] h-40 w-[34%] rounded-[50%] bg-[var(--bank-glow-3)] blur-[60px]" />
        </div>
      </div>
      {/* banco de nuvens em lóbulos, na borda clara (a máscara fica no invólucro, que cobre a faixa toda) */}
      <div className="absolute inset-0" style={{ maskImage: `linear-gradient(to ${dir}, black 72%, transparent)` }}>
        {/* o desfoque fica no invólucro (não no svg), para o topo das nuvens nunca ser cortado reto */}
        <div className={cn('absolute inset-x-0 h-[76%]', to === 'day' ? 'bottom-0' : 'top-0 -scale-y-100')} style={{ filter: overlay ? 'blur(30px)' : 'blur(18px)', opacity: overlay ? 0.55 : 0.85 }}>
        <svg viewBox="0 0 1440 300" preserveAspectRatio="none" className="absolute inset-0 size-full overflow-visible">
          <g fill="var(--bank-1)">
            {BANK_BACK.map(([x, y, r]) => (
              <circle key={x} cx={x} cy={y} r={r} />
            ))}
            <rect x="-400" y="190" width="2240" height="140" />
          </g>
          <g fill="var(--bank-2)">
            {BANK_FRONT.map(([x, y, r]) => (
              <circle key={x} cx={x} cy={y} r={r} />
            ))}
            <rect x="-400" y="230" width="2240" height="100" />
          </g>
        </svg>
        </div>
      </div>
      {children}
    </div>
  )
}

/** Brilho de nebulosa de uma seção (cor e posição próprias), para o céu mudar de seção em seção. */
export function Nebula({ className, color, darkOnly = true }: { className?: string; color: string; darkOnly?: boolean }) {
  return (
    <div
      aria-hidden="true"
      className={cn('pointer-events-none absolute -z-10 rounded-[50%] blur-[110px]', darkOnly && 'hidden dark:block', className)}
      style={{ background: color }}
    />
  )
}

/** Planeta com anel (âmbar → rosa), brilhante como o logo. */
export function RingedPlanet({ className, size = 140 }: { className?: string; size?: number }) {
  // ids únicos por cópia: com ids repetidos o navegador usa o gradiente da primeira cópia, e se ela
  // estiver escondida (display:none) as outras perdem a cor
  const uid = useId().replace(/:/g, '')
  const planet = `${uid}-planet`
  const ring = `${uid}-ring`
  const front = `${uid}-front`
  return (
    <svg aria-hidden="true" viewBox="0 0 200 200" width={size} height={size} className={className}>
      <defs>
        <radialGradient id={planet} cx="35%" cy="30%" r="75%">
          <stop offset="0" stopColor="oklch(0.93 0.1 80)" />
          <stop offset="0.45" stopColor="oklch(0.78 0.16 55)" />
          <stop offset="1" stopColor="oklch(0.55 0.22 350)" />
        </radialGradient>
        <linearGradient id={ring} x1="0" x2="1">
          <stop offset="0" stopColor="oklch(0.85 0.1 300)" stopOpacity="0.2" />
          <stop offset="0.5" stopColor="oklch(0.95 0.06 70)" stopOpacity="0.95" />
          <stop offset="1" stopColor="oklch(0.8 0.14 330)" stopOpacity="0.3" />
        </linearGradient>
        <clipPath id={front}>
          <rect x="0" y="104" width="200" height="96" />
        </clipPath>
      </defs>
      <g transform="rotate(-18 100 104)">
        <ellipse cx="100" cy="104" rx="96" ry="22" fill="none" stroke={`url(#${ring})`} strokeWidth="6" />
        <circle cx="100" cy="100" r="56" fill={`url(#${planet})`} />
        <ellipse cx="100" cy="104" rx="96" ry="22" fill="none" stroke={`url(#${ring})`} strokeWidth="6" clipPath={`url(#${front})`} />
      </g>
      <ellipse cx="80" cy="74" rx="20" ry="11" fill="white" opacity="0.35" transform="rotate(-30 80 74)" />
    </svg>
  )
}
