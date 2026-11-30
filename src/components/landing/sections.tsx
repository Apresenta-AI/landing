import type { ReactNode } from 'react'
import {
  ArrowRight,
  ArrowUpRight,
  MonitorPlay,
  PenLine,
  QrCode,
  Smartphone,
  Sparkles,
  TabletSmartphone,
  Wand2,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { BlurFade } from '@/components/magicui/blur-fade'
import { asset } from '@/lib/asset'
import { cn } from '@/lib/utils'
import { audiences, deckUrl, examples, hero, how, numbers, problem, screens } from '@/content/landing'
import { useState } from 'react'

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p className={cn('flex items-center gap-2 text-sm font-semibold text-primary', className)}>
      <span aria-hidden="true" className="size-2 rounded-full bg-spark" />
      {children}
    </p>
  )
}

export function Section({
  id,
  className,
  children,
  labelledBy,
}: {
  id?: string
  className?: string
  children: ReactNode
  labelledBy?: string
}) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={cn('py-20 sm:py-28', className)}>
      <div className="container-page">{children}</div>
    </section>
  )
}

/** Moldura de "tela" para os prints das apresentações. */
function Screen({ src, alt, className, priority }: { src: string; alt: string; className?: string; priority?: boolean }) {
  return (
    <figure className={cn('overflow-hidden rounded-xl border border-border bg-card shadow-sm', className)}>
      <img
        src={asset(src)}
        alt={alt}
        width={1280}
        height={720}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        className="block aspect-video w-full object-cover"
      />
    </figure>
  )
}

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden pt-32 pb-16 sm:pt-40 sm:pb-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 [background-image:linear-gradient(var(--grid-color)_1px,transparent_1px),linear-gradient(90deg,var(--grid-color)_1px,transparent_1px)] [background-size:48px_48px] [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]"
      />
      <div className="container-page grid items-center gap-12 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <BlurFade>
            <Eyebrow>{hero.eyebrow}</Eyebrow>
          </BlurFade>
          <BlurFade delay={0.05}>
            <h1 id="hero-title" className="mt-5 text-4xl leading-[1.05] text-balance sm:text-5xl lg:text-6xl">
              {hero.title} <span className="text-primary">{hero.titleAccent}</span>
            </h1>
          </BlurFade>
          <BlurFade delay={0.1}>
            <p className="mt-6 max-w-xl text-lg text-muted-foreground text-pretty">{hero.lead}</p>
          </BlurFade>
          <BlurFade delay={0.15}>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg" className="rounded-full px-6">
                <a href={hero.primary.href} target="_blank" rel="noopener noreferrer">
                  {hero.primary.label}
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                  <span className="sr-only"> (abre em nova aba)</span>
                </a>
              </Button>
              <Button asChild size="lg" variant="outline" className="rounded-full px-6">
                <a href={hero.secondary.href}>{hero.secondary.label}</a>
              </Button>
            </div>
          </BlurFade>
          <BlurFade delay={0.2}>
            <p className="mt-8 max-w-lg border-l-2 border-spark pl-4 text-sm text-muted-foreground">{hero.proof}</p>
          </BlurFade>
        </div>
        <BlurFade delay={0.1}>
          <div className="relative">
            <Screen src={hero.image} alt={hero.imageAlt} priority className="shadow-xl shadow-black/5" />
            <div className="absolute -bottom-5 left-4 flex items-center gap-3 rounded-2xl border border-border bg-card px-4 py-3 shadow-lg sm:left-8">
              <span className="grid size-10 place-items-center rounded-xl bg-accent text-accent-foreground">
                <QrCode className="size-5" aria-hidden="true" />
              </span>
              <span className="text-sm leading-tight">
                <strong className="block font-semibold">Entre pelo QR code</strong>
                <span className="text-muted-foreground">ou com um código de 6 dígitos</span>
              </span>
            </div>
          </div>
        </BlurFade>
      </div>
    </section>
  )
}

export function Problem() {
  return (
    <Section id="problema" labelledBy="problema-title" className="bg-paper-2">
      <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <Eyebrow>{problem.eyebrow}</Eyebrow>
          <h2 id="problema-title" className="mt-4 text-3xl text-balance sm:text-4xl">
            {problem.title}
          </h2>
        </div>
        <ol className="grid gap-4">
          {problem.items.map((p, i) => (
            <BlurFade key={p.title} delay={i * 0.05}>
              <li className="grid grid-cols-[auto_1fr] gap-5 rounded-2xl border border-border bg-card p-6">
                <span className="font-mono text-sm font-semibold text-primary" aria-hidden="true">
                  0{i + 1}
                </span>
                <div>
                  <h3 className="text-lg">{p.title}</h3>
                  <p className="mt-2 text-muted-foreground">{p.body}</p>
                </div>
              </li>
            </BlurFade>
          ))}
        </ol>
      </div>
    </Section>
  )
}

const STEP_ICONS = [PenLine, Wand2, Sparkles, QrCode]

export function HowItWorks() {
  return (
    <Section id="como-funciona" labelledBy="como-title">
      <Eyebrow>{how.eyebrow}</Eyebrow>
      <h2 id="como-title" className="mt-4 max-w-2xl text-3xl text-balance sm:text-4xl">
        {how.title}
      </h2>
      <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {how.steps.map((s, i) => {
          const Icon = STEP_ICONS[i]
          return (
            <BlurFade key={s.title} delay={i * 0.05}>
              <li className="relative h-full rounded-2xl border border-border bg-card p-6">
                <div className="flex items-center justify-between">
                  <span className="grid size-11 place-items-center rounded-xl bg-accent text-accent-foreground">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <span className="font-mono text-sm text-muted-foreground" aria-hidden="true">
                    {i + 1}/4
                  </span>
                </div>
                <h3 className="mt-5 text-lg">{s.title}</h3>
                <p className="mt-2 text-muted-foreground">{s.body}</p>
              </li>
            </BlurFade>
          )
        })}
      </ol>
      <p className="mt-8 max-w-3xl rounded-2xl bg-accent px-5 py-4 text-accent-foreground">{how.note}</p>
    </Section>
  )
}

const SCREEN_ICONS: Record<string, typeof MonitorPlay> = {
  projector: MonitorPlay,
  remote: TabletSmartphone,
  phone: Smartphone,
}

export function Screens() {
  return (
    <Section id="telas" labelledBy="telas-title" className="bg-paper-2">
      <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
        <BlurFade>
          <Screen src={screens.image} alt={screens.imageAlt} />
        </BlurFade>
        <div>
          <Eyebrow>{screens.eyebrow}</Eyebrow>
          <h2 id="telas-title" className="mt-4 text-3xl text-balance sm:text-4xl">
            {screens.title}
          </h2>
          <ul className="mt-8 grid gap-5">
            {screens.items.map((s) => {
              const Icon = SCREEN_ICONS[s.icon]
              return (
                <li key={s.title} className="flex gap-4">
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-border bg-card text-primary">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-base">{s.title}</h3>
                    <p className="mt-1 text-muted-foreground">{s.body}</p>
                  </div>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </Section>
  )
}

export function Audiences() {
  const [active, setActive] = useState(audiences.groups[0].id)
  const group = audiences.groups.find((g) => g.id === active) ?? audiences.groups[0]
  const onKey = (e: React.KeyboardEvent, i: number) => {
    const n = audiences.groups.length
    let next = -1
    if (e.key === 'ArrowRight') next = (i + 1) % n
    if (e.key === 'ArrowLeft') next = (i - 1 + n) % n
    if (e.key === 'Home') next = 0
    if (e.key === 'End') next = n - 1
    if (next < 0) return
    e.preventDefault()
    setActive(audiences.groups[next].id)
    document.getElementById(`tab-${audiences.groups[next].id}`)?.focus()
  }
  return (
    <Section id="recursos" labelledBy="recursos-title">
      <Eyebrow>{audiences.eyebrow}</Eyebrow>
      <h2 id="recursos-title" className="mt-4 max-w-2xl text-3xl text-balance sm:text-4xl">
        {audiences.title}
      </h2>
      <div role="tablist" aria-label="Públicos" className="no-scrollbar mt-10 flex gap-2 overflow-x-auto pb-1">
        {audiences.groups.map((g, i) => (
          <button
            key={g.id}
            id={`tab-${g.id}`}
            role="tab"
            type="button"
            aria-selected={g.id === active}
            aria-controls={`panel-${g.id}`}
            tabIndex={g.id === active ? 0 : -1}
            onClick={() => setActive(g.id)}
            onKeyDown={(e) => onKey(e, i)}
            className={cn(
              'shrink-0 rounded-full border px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
              g.id === active
                ? 'border-primary bg-primary text-primary-foreground'
                : 'border-border bg-card text-foreground hover:bg-muted',
            )}
          >
            {g.label}
          </button>
        ))}
      </div>
      <div
        id={`panel-${group.id}`}
        role="tabpanel"
        aria-labelledby={`tab-${group.id}`}
        tabIndex={0}
        className="mt-6 grid items-center gap-10 rounded-3xl border border-border bg-card p-6 focus-visible:outline-2 focus-visible:outline-ring sm:p-10 lg:grid-cols-[0.9fr_1.1fr]"
      >
        <div>
          <h3 className="text-2xl text-balance">{group.title}</h3>
          <ul className="mt-6 grid gap-4">
            {group.points.map((p) => (
              <li key={p} className="flex gap-3">
                <span aria-hidden="true" className="mt-2 size-2 shrink-0 rounded-full bg-spark" />
                <span>{p}</span>
              </li>
            ))}
          </ul>
        </div>
        <Screen key={group.image} src={group.image} alt={group.imageAlt} />
      </div>
    </Section>
  )
}

export function Examples() {
  return (
    <Section id="exemplos" labelledBy="exemplos-title" className="bg-paper-2">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div className="max-w-2xl">
          <Eyebrow>{examples.eyebrow}</Eyebrow>
          <h2 id="exemplos-title" className="mt-4 text-3xl text-balance sm:text-4xl">
            {examples.title}
          </h2>
          <p className="mt-3 text-lg text-muted-foreground">{examples.description}</p>
        </div>
      </div>
      <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {examples.items.map((ex, i) => (
          <BlurFade key={ex.deck} delay={(i % 3) * 0.05}>
            <li className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card transition-shadow hover:shadow-lg">
              <img
                src={asset(ex.image)}
                alt={ex.imageAlt}
                width={1280}
                height={720}
                loading="lazy"
                decoding="async"
                className="aspect-video w-full border-b border-border object-cover"
              />
              <div className="flex flex-1 flex-col p-5">
                <p className="text-sm font-medium text-muted-foreground">{ex.context}</p>
                <h3 className="mt-1 text-lg">
                  <a
                    href={deckUrl(ex.deck)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="after:absolute after:inset-0 focus-visible:outline-none group-focus-within:underline"
                  >
                    {ex.title}
                    <span className="sr-only"> — abrir a apresentação (nova aba)</span>
                  </a>
                </h3>
                <p className="mt-2 flex-1 text-muted-foreground">{ex.body}</p>
                <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Destaques">
                  {ex.tags.map((t) => (
                    <li key={t} className="rounded-full bg-muted px-2.5 py-1 text-xs font-medium">
                      {t}
                    </li>
                  ))}
                </ul>
                <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-primary" aria-hidden="true">
                  Abrir apresentação <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </div>
            </li>
          </BlurFade>
        ))}
      </ul>
    </Section>
  )
}

export function Numbers() {
  return (
    <section aria-labelledby="numeros-title" className="bg-primary py-16 text-primary-foreground">
      <div className="container-page">
        <h2 id="numeros-title" className="text-sm font-semibold tracking-wide uppercase opacity-90">
          {numbers.eyebrow}
        </h2>
        <dl className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {numbers.items.map((n) => (
            <div key={n.label} className="flex flex-col-reverse border-l-2 border-primary-foreground/30 pl-5">
              <dt className="mt-2 opacity-90">{n.label}</dt>
              <dd className="font-display text-4xl font-bold tracking-tight">{n.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
