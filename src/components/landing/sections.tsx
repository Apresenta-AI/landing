import { useState, type ReactNode } from 'react'
import {
  Accessibility,
  ArrowRight,
  ArrowUpRight,
  Check,
  Hand,
  MessageCircleQuestion,
  SlidersHorizontal,
  ChevronDown,
  Globe2,
  LayoutGrid,
  Mic2,
  NotebookPen,
  PenLine,
  QrCode,
  ShieldCheck,
  Sparkle,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { BlurFade } from '@/components/magicui/blur-fade'
import { asset } from '@/lib/asset'
import { cn } from '@/lib/utils'
import {
  activities,
  audienceFeatures,
  deckUrl,
  examples,
  hero,
  how,
  numbers,
  presenterFeatures,
  problem,
  proof,
  bento,
} from '@/content/landing'
import { Phone, Projector } from './devices'

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p className={cn('font-mono text-[0.8rem] font-medium tracking-[0.06em] text-brand uppercase', className)}>{children}</p>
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
    <section id={id} aria-labelledby={labelledBy} className={cn('py-18 sm:py-28', className)}>
      <div className="container-page">{children}</div>
    </section>
  )
}

/** Duas camadas deslocadas atrás do conteúdo, como as cartas empilhadas do logo. */
function Stacked({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn('relative isolate', className)}>
      <div aria-hidden="true" className="absolute inset-0 translate-x-[-12px] translate-y-[12px] rounded-[1.75rem] bg-fill-lilac sm:translate-x-[-18px] sm:translate-y-[18px]" />
      <div
        aria-hidden="true"
        className="absolute inset-0 translate-x-[-24px] translate-y-[24px] rounded-[1.75rem] bg-gradient-to-br from-fill-cyan to-fill-pink sm:translate-x-[-36px] sm:translate-y-[36px]"
        style={{ zIndex: -1 }}
      />
      <div className="relative">{children}</div>
    </div>
  )
}

function Chip({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-2 rounded-full border border-dashed border-input/70 bg-card/80 px-3.5 py-2 text-[0.95rem] font-semibold',
        className,
      )}
    >
      {children}
    </span>
  )
}

/* ─── 1 · Hero ─────────────────────────────────────────────────────────── */

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden pt-32 pb-24 sm:pt-40 sm:pb-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[46rem] bg-[radial-gradient(60%_50%_at_20%_10%,var(--fill-lilac),transparent_70%),radial-gradient(50%_45%_at_85%_20%,var(--fill-peach),transparent_70%),radial-gradient(45%_40%_at_60%_70%,var(--fill-cyan),transparent_70%)] opacity-80"
      />
      <div className="container-page text-center">
        <BlurFade>
          <p className="mx-auto inline-flex items-center gap-2 rounded-full border border-border bg-card/80 px-4 py-1.5 font-mono text-[0.8rem] font-medium tracking-[0.06em] text-brand uppercase backdrop-blur">
            <span aria-hidden="true" className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary opacity-60 motion-reduce:hidden" />
              <span className="relative inline-flex size-2 rounded-full bg-primary" />
            </span>
            {hero.eyebrow}
          </p>
        </BlurFade>
        <BlurFade delay={0.05}>
          <h1
            id="hero-title"
            className="mx-auto mt-7 max-w-4xl text-[2.6rem] leading-[1.04] font-extrabold tracking-[-0.03em] text-balance sm:text-6xl lg:text-7xl"
          >
            {hero.title} {hero.titleLead} <span className="marker">{hero.titleMarked}</span>.
          </h1>
        </BlurFade>
        <BlurFade delay={0.1}>
          <p className="mx-auto mt-7 max-w-2xl text-lg text-muted-foreground text-pretty sm:text-xl">
            {hero.lead} <span className="font-semibold text-foreground">{hero.a11y}</span>
          </p>
        </BlurFade>
        <BlurFade delay={0.15}>
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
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

/** O palco: o projetor de verdade com dois celulares da plateia na frente. */
export function HeroStage() {
  return (
          <div className="relative mx-auto max-w-5xl pb-28 sm:pb-44">
      <Stacked>
        <div className="rounded-[1.75rem] bg-band p-3 shadow-device sm:p-5">
          <Projector src={hero.projector.src} alt={hero.projector.alt} priority className="border-0 p-0 shadow-none" />
        </div>
      </Stacked>
      <Phone
        src={hero.phones[0].src}
        alt={hero.phones[0].alt}
        priority
        className="absolute bottom-0 left-2 w-[24%] max-w-[11rem] -rotate-3 sm:-left-6 sm:w-[16%]"
      />
      <Phone
        src={hero.phones[1].src}
        alt={hero.phones[1].alt}
        priority
        className="absolute right-2 -bottom-4 w-[24%] max-w-[11rem] rotate-3 sm:-right-6 sm:-bottom-10 sm:w-[16%]"
      />
      <Chip className="absolute top-6 -left-3 hidden lg:inline-flex">
        <QrCode className="size-4 text-link" aria-hidden="true" /> {hero.joinChip}
      </Chip>
      <Chip className="absolute right-[19%] bottom-6 hidden lg:inline-flex">
        <span aria-hidden="true" className="size-2 rounded-full bg-[#2f9e6b]" /> Só o professor vê
      </Chip>
      <Sparkle aria-hidden="true" className="absolute -top-6 right-[18%] size-7 fill-sparkle text-sparkle" />
      <Sparkle aria-hidden="true" className="absolute -top-1 right-[14%] size-4 fill-sparkle text-sparkle" />
    </div>
  )
}

/* ─── 2 · Proof ────────────────────────────────────────────────────────── */

export function Proof() {
  return (
    <section aria-label={proof.label} className="border-y border-border py-8">
      <div className="container-page flex flex-col items-center gap-4 text-center sm:flex-row sm:justify-center sm:gap-8">
        <p className="text-[0.95rem] text-muted-foreground">{proof.label}</p>
        <ul className="grid grid-cols-2 gap-x-8 gap-y-3 sm:flex sm:flex-wrap sm:items-center">
          {proof.names.map((n) => (
            <li key={n} className="font-mono text-sm font-semibold tracking-wide text-foreground/80 uppercase">
              {n}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/* ─── 3 · Problema ─────────────────────────────────────────────────────── */

export function Problem() {
  return (
    <Section id="problema" labelledBy="problema-title" className="bg-paper-2">
      <div className="text-center">
        <Eyebrow>{problem.eyebrow}</Eyebrow>
        <h2 id="problema-title" className="mx-auto mt-4 max-w-3xl text-3xl text-balance sm:text-[2.6rem] sm:leading-[1.1]">
          {problem.titleLead} <span className="marker">{problem.titleMarked}</span>.
        </h2>
      </div>
      <ol className="mt-14 grid gap-5 md:grid-cols-3">
        {problem.items.map((p, i) => (
          <li key={p.title} className="h-full rounded-[1.75rem] bg-card p-7 shadow-card">
            <BlurFade delay={i * 0.05}>
              <span className="font-mono text-sm font-semibold text-brand" aria-hidden="true">
                0{i + 1}
              </span>
              <h3 className="mt-4 text-xl">{p.title}</h3>
              <p className="mt-3 text-muted-foreground">{p.body}</p>
            </BlurFade>
          </li>
        ))}
      </ol>
    </Section>
  )
}

/* ─── 4 · Como funciona ────────────────────────────────────────────────── */

function HowVisual({ step }: { step: (typeof how.steps)[number] }) {
  if (step.kind === 'text') {
    return (
      <div className="flex aspect-[16/10] w-full flex-col justify-center rounded-[1.25rem] border border-border bg-card p-8 shadow-card sm:p-12">
        <p className="font-mono text-sm text-muted-foreground">roteiro.md</p>
        <p className="mt-4 font-display text-2xl font-bold">{how.sample.title}</p>
        {how.sample.lines.map((l) => (
          <p key={l} className="mt-3 text-lg text-muted-foreground">
            {l}
          </p>
        ))}
      </div>
    )
  }
  if (step.kind === 'phone') {
    return (
      <div className="grid aspect-[16/10] w-full place-items-center rounded-[1.25rem] bg-fill-cyan p-6">
        <Phone src={step.image.src} alt={step.image.alt} className="w-[38%] max-w-[15rem]" />
      </div>
    )
  }
  return (
    <img
      src={asset(step.image.src)}
      alt={step.image.alt}
      width={1600}
      height={1000}
      loading="lazy"
      className="aspect-[16/10] w-full rounded-[1.25rem] border border-border object-cover object-top shadow-card"
    />
  )
}

export function HowItWorks() {
  const [open, setOpen] = useState(0)
  return (
    <Section id="como-funciona" labelledBy="como-title">
      <div className="grid gap-12 lg:grid-cols-[5fr_7fr] lg:items-center">
        <div>
          <Eyebrow>{how.eyebrow}</Eyebrow>
          <h2 id="como-title" className="mt-4 text-3xl text-balance sm:text-[2.6rem] sm:leading-[1.1]">
            {how.title}
          </h2>
          <ol className="mt-10 divide-y divide-border border-y border-border">
            {how.steps.map((s, i) => {
              const isOpen = open === i
              return (
                <li key={s.title}>
                  <h3 className="text-lg">
                    <button
                      type="button"
                      id={`how-btn-${i}`}
                      aria-expanded={isOpen}
                      aria-controls={`how-panel-${i}`}
                      onClick={() => setOpen(i)}
                      className="flex w-full items-center gap-4 py-5 text-left"
                    >
                      <span className={cn('font-mono text-sm', isOpen ? 'text-brand' : 'text-muted-foreground')} aria-hidden="true">
                        0{i + 1}
                      </span>
                      <span className="flex-1">{s.title}</span>
                      <ChevronDown className={cn('size-5 transition-transform', isOpen && 'rotate-180')} aria-hidden="true" />
                    </button>
                  </h3>
                  <div id={`how-panel-${i}`} role="region" aria-labelledby={`how-btn-${i}`} hidden={!isOpen} className="pb-6 pl-10">
                    <p className="text-muted-foreground">{s.body}</p>
                    <div className="mt-5 lg:hidden">
                      <HowVisual step={s} />
                    </div>
                  </div>
                </li>
              )
            })}
          </ol>
          <p className="mt-8 rounded-2xl bg-fill-peach px-5 py-4 text-[0.98rem]">{how.note}</p>
        </div>
        <div className="hidden lg:block">
          <div key={open} className="animate-in fade-in duration-300 motion-reduce:animate-none">
            <HowVisual step={how.steps[open]} />
          </div>
        </div>
      </div>
    </Section>
  )
}

/* ─── 5 · Três telas (bento) ───────────────────────────────────────────── */

function BentoCard({
  title,
  body,
  className,
  children,
}: {
  title: string
  body: string
  className?: string
  children: ReactNode
}) {
  return (
    <li className={cn('flex flex-col overflow-hidden rounded-[1.75rem] p-7 sm:p-8', className)}>
      <h3 className="text-[1.35rem]">{title}</h3>
      <p className="mt-2 max-w-md text-foreground/80">{body}</p>
      <div className="mt-7 flex flex-1 items-end justify-center">{children}</div>
    </li>
  )
}

export function Bento() {
  return (
    <Section id="recursos" labelledBy="bento-title" className="bg-paper-2">
      <div className="max-w-2xl">
        <Eyebrow>{bento.eyebrow}</Eyebrow>
        <h2 id="bento-title" className="mt-4 text-3xl text-balance sm:text-[2.6rem] sm:leading-[1.1]">
          {bento.title}
        </h2>
        <p className="mt-4 text-lg text-muted-foreground">{bento.lead}</p>
      </div>
      <ul className="mt-12 grid gap-5 lg:grid-cols-12">
        <BentoCard
          title="Projetor"
          body="O slide e só os totais da plateia. Dá para gravar sem expor ninguém."
          className="bg-fill-lilac lg:col-span-7"
        >
          <img
            src={asset('assets/decks/proj-totais.jpg')}
            alt="Enquete no projetor da Oficina ADT Studio com só os totais: porcentagem e número de votos por opção, e 6 de 6 responderam."
            loading="lazy"
            className="w-full max-w-md translate-y-10 rounded-[1rem] border border-border shadow-device"
          />
        </BentoCard>
        <BentoCard
          title="Seu celular"
          body="Passa os slides, mostra as notas e recebe as perguntas."
          className="bg-fill-peach lg:col-span-5"
        >
          <Phone src="assets/decks/remote-perguntas.jpg" alt="Celular de quem apresenta, aba Perguntas: sinais da turma sem nomes e uma pergunta nova com Projetar, Responder e Respondida." className="w-[52%] max-w-[13rem] translate-y-16" />
        </BentoCard>
        <BentoCard
          title="Celular de quem assiste"
          body="Acompanha, amplia, responde e pergunta sem se expor."
          className="bg-fill-cyan lg:col-span-5"
        >
          <Phone src="assets/decks/phone-board.jpg" alt="Celular de um participante no mural &quot;Conte um caso da sua sala&quot;." className="w-[52%] max-w-[13rem] translate-y-16" />
        </BentoCard>
        <BentoCard
          title="Entra em segundos"
          body="QR code ou código de 6 dígitos. Sem conta e sem app. Cada um escolhe como quer acompanhar."
          className="bg-fill-pink lg:col-span-7"
        >
          <div className="flex w-full items-end justify-center gap-6">
            <Phone src="assets/decks/join.jpg" alt="Tela de entrada: código da aula, nome e os modos Padrão, Com leitor de tela e Baixa visão." className="w-[36%] max-w-[12rem] translate-y-16" />
            <div className="hidden translate-y-2 flex-col gap-2 sm:flex">
              {['Padrão', 'Com leitor de tela', 'Baixa visão'].map((m) => (
                <Chip key={m}>{m}</Chip>
              ))}
            </div>
          </div>
        </BentoCard>
      </ul>
    </Section>
  )
}

/* ─── 6 · Para quem assiste ────────────────────────────────────────────── */

/** Título de seção no estilo ADT Studio: pílula, título grande e justo, segunda frase em destaque. */
export function SectionTitle({
  id,
  eyebrow,
  title,
  accent,
  lead,
  center = false,
}: {
  id: string
  eyebrow: string
  title: string
  accent?: string
  lead?: string
  center?: boolean
}) {
  return (
    <div className={cn(center ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl')}>
      <p className="inline-flex rounded-full bg-fill-lilac px-3.5 py-1.5 text-[13px] font-bold tracking-[0.12em] text-link uppercase">
        {eyebrow}
      </p>
      <h2 id={id} className="mt-5 text-4xl leading-[1.02] font-extrabold tracking-[-0.035em] text-balance sm:text-[3.5rem]">
        {title}
        {accent && (
          <>
            {' '}
            <span className="text-link">{accent}</span>
          </>
        )}
      </h2>
      {lead && <p className="mt-5 text-lg text-muted-foreground text-pretty sm:text-xl">{lead}</p>}
    </div>
  )
}

const STORY_ICONS: Record<string, typeof MessageCircleQuestion> = {
  perguntas: MessageCircleQuestion,
  sinais: Hand,
  ajustes: SlidersHorizontal,
  acessivel: Accessibility,
}
const STORY_CHIPS: Record<string, string> = {
  perguntas: 'Só o professor vê',
  sinais: 'Explicar mais devagar: 2',
  ajustes: 'Fundo creme e leitura facilitada',
  acessivel: 'Leitor de tela e baixa visão',
}

export function AudienceFeatures() {
  return (
    <Section id="para-quem-assiste" labelledBy="aud-title">
      <SectionTitle
        id="aud-title"
        center
        eyebrow={audienceFeatures.eyebrow}
        title="Cada pessoa participa"
        accent="do jeito que consegue."
        lead={audienceFeatures.lead}
      />
      <div className="mt-20 grid gap-24 sm:gap-32">
        {audienceFeatures.items.map((f, i) => {
          const Icon = STORY_ICONS[f.id] ?? Sparkle
          return (
            <article key={f.id} aria-labelledby={`feat-${f.id}`} className="grid items-center gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20">
              <div className={cn(i % 2 === 1 && 'lg:order-2')}>
                <div className="flex items-center gap-3">
                  <span className={cn('grid size-11 place-items-center rounded-xl text-foreground', f.fill)}>
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <p className="text-[13px] font-bold tracking-[0.12em] text-muted-foreground uppercase">{f.eyebrow}</p>
                </div>
                <h3 id={`feat-${f.id}`} className="mt-5 text-3xl leading-[1.08] font-extrabold tracking-[-0.03em] text-balance sm:text-[2.5rem]">
                  {f.title}
                </h3>
                <p className="mt-5 text-lg text-muted-foreground">{f.body}</p>
                <ul className="mt-7 grid gap-3.5">
                  {f.points.map((p) => (
                    <li key={p} className="flex gap-3">
                      <span aria-hidden="true" className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-fill-lilac text-link">
                        <Check className="size-3.5" strokeWidth={3} />
                      </span>
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div
                className={cn(
                  'relative isolate overflow-hidden rounded-[2rem] border border-border bg-card px-6 pt-12 shadow-card sm:px-12',
                  i % 2 === 1 && 'lg:order-1',
                )}
              >
                <div aria-hidden="true" className={cn('absolute inset-x-0 bottom-0 -z-10 h-2/3', f.fill)} />
                <div aria-hidden="true" className="absolute inset-0 -z-10 [background-image:radial-gradient(var(--grid-color)_1.2px,transparent_1.2px)] [background-size:18px_18px]" />
                <p className="absolute top-5 left-5 z-10 inline-flex items-center gap-2 rounded-full bg-band px-3 py-1.5 text-[13px] font-semibold text-band-foreground">
                  <span aria-hidden="true" className="size-1.5 rounded-full bg-primary" />
                  {STORY_CHIPS[f.id]}
                </p>
                <div className="flex items-end justify-center">
                  {f.shots.map((s, j) => (
                    <Phone
                      key={s.src}
                      src={s.src}
                      alt={s.alt}
                      className={cn(
                        'w-[62%] max-w-[15rem] translate-y-10',
                        j === 0 ? 'z-10 lg:w-[46%] lg:-rotate-2' : 'hidden lg:-ml-8 lg:mb-6 lg:block lg:w-[42%] lg:rotate-3',
                      )}
                    />
                  ))}
                </div>
              </div>
            </article>
          )
        })}
      </div>
    </Section>
  )
}

/* ─── 7 · Para quem apresenta ──────────────────────────────────────────── */

const PRESENTER_ICONS: Record<string, typeof NotebookPen> = {
  notes: NotebookPen,
  modes: LayoutGrid,
  pen: PenLine,
  shield: ShieldCheck,
  mic: Mic2,
  globe: Globe2,
}

export function PresenterFeatures() {
  return (
    <Section id="para-quem-apresenta" labelledBy="pres-title" className="bg-paper-2">
      <div className="grid gap-12 lg:grid-cols-[4fr_8fr] lg:items-start">
        <div className="lg:sticky lg:top-28">
          <Eyebrow>{presenterFeatures.eyebrow}</Eyebrow>
          <h2 id="pres-title" className="mt-4 text-3xl text-balance sm:text-[2.6rem] sm:leading-[1.1]">
            {presenterFeatures.title}
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">{presenterFeatures.lead}</p>
          <div className="mt-10 flex justify-center rounded-[1.75rem] bg-fill-lilac px-6 pt-8 lg:justify-start">
            <Phone src={presenterFeatures.image.src} alt={presenterFeatures.image.alt} className="w-[60%] max-w-[15rem] translate-y-6" />
          </div>
        </div>
        <ul className="grid gap-5 sm:grid-cols-2">
          {presenterFeatures.items.map((f) => {
            const Icon = PRESENTER_ICONS[f.icon]
            return (
              <li key={f.title} className="flex flex-col rounded-[1.75rem] bg-card p-7 shadow-card">
                <span className="grid size-12 place-items-center rounded-2xl bg-fill-peach text-foreground">
                  <Icon className="size-6" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-xl">{f.title}</h3>
                <p className="mt-2 flex-1 text-muted-foreground">{f.body}</p>
                {f.source && <p className="mt-4 font-mono text-xs font-medium tracking-wide text-brand uppercase">{f.source}</p>}
              </li>
            )
          })}
        </ul>
      </div>
    </Section>
  )
}

/* ─── 8 · Atividades ───────────────────────────────────────────────────── */

export function Activities() {
  return (
    <Section labelledBy="ativ-title">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <Eyebrow>{activities.eyebrow}</Eyebrow>
          <h2 id="ativ-title" className="mt-4 text-3xl text-balance sm:text-[2.6rem] sm:leading-[1.1]">
            {activities.title}
          </h2>
        </div>
      </div>
      <ul className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {activities.items.map((a, i) => (
          <li
            key={a.name}
            className={cn(
              'rounded-[1.5rem] p-6',
              ['bg-fill-lilac', 'bg-fill-cyan', 'bg-fill-peach', 'bg-fill-pink'][i % 4],
            )}
          >
            <h3 className="text-lg">{a.name}</h3>
            <p className="mt-1.5 text-[0.95rem] text-foreground/80">{a.body}</p>
          </li>
        ))}
      </ul>
    </Section>
  )
}

/* ─── 9 · Exemplos ─────────────────────────────────────────────────────── */

export function Examples() {
  return (
    <Section id="exemplos" labelledBy="exemplos-title" className="bg-paper-2">
      <div className="max-w-2xl">
        <Eyebrow>{examples.eyebrow}</Eyebrow>
        <h2 id="exemplos-title" className="mt-4 text-3xl text-balance sm:text-[2.6rem] sm:leading-[1.1]">
          {examples.title}
        </h2>
        <p className="mt-4 text-lg text-muted-foreground">{examples.description}</p>
      </div>
      <ul className="no-scrollbar -mx-5 mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-4 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 lg:grid-cols-3">
        {examples.items.map((ex) => (
          <li
            key={ex.deck}
            className="group relative flex w-[85%] shrink-0 snap-start flex-col overflow-hidden rounded-[1.75rem] bg-card shadow-card transition-shadow hover:shadow-device has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-4 has-[:focus-visible]:outline-ring sm:w-auto"
          >
            <img
              src={asset(ex.image)}
              alt={ex.imageAlt}
              width={1280}
              height={720}
              loading="lazy"
              decoding="async"
              className="aspect-[16/10] w-full object-cover"
            />
            <div className="flex flex-1 flex-col p-6">
              <p className="text-sm font-semibold text-muted-foreground">{ex.context}</p>
              <h3 className="mt-1.5 text-xl">
                <a
                  href={deckUrl(ex.deck)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded after:absolute after:inset-0 after:rounded-[1.75rem] focus-visible:outline-none group-has-[:focus-visible]:underline"
                >
                  {ex.title}
                  <span className="sr-only"> — abrir a apresentação (nova aba)</span>
                </a>
              </h3>
              <p className="mt-2 flex-1 text-muted-foreground">{ex.body}</p>
              <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Destaques">
                {ex.tags.map((t) => (
                  <li key={t} className="rounded-full border border-input/60 px-3 py-1 text-[0.85rem] font-semibold">
                    {t}
                  </li>
                ))}
              </ul>
              <span className="mt-5 inline-flex items-center gap-1 font-semibold text-link" aria-hidden="true">
                Abrir apresentação <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
              </span>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  )
}

/* ─── 10 · Números ─────────────────────────────────────────────────────── */

export function Numbers() {
  return (
    <section aria-labelledby="numeros-title" className="bg-band py-18 text-band-foreground sm:py-24">
      <div className="container-page">
        <h2 id="numeros-title" className="text-2xl sm:text-3xl">
          {numbers.title}
        </h2>
        <dl className="mt-10 grid grid-cols-2 gap-8 lg:grid-cols-4">
          {numbers.items.map((n) => (
            <div key={n.label} className="grid grid-rows-[auto_1fr] border-l-2 border-primary/60 pl-5">
              <dt className="row-start-2 mt-2 text-[0.95rem] opacity-90">{n.label}</dt>
              <dd className="row-start-1 font-display text-4xl font-extrabold tracking-tight sm:text-[3.5rem]">
                {n.value}
                {n.unit && <span className="ml-1 font-mono text-xl font-medium text-primary sm:text-2xl">{n.unit}</span>}
              </dd>
            </div>
          ))}
        </dl>
        <p className="mt-10 text-sm opacity-80">{numbers.caption}</p>
      </div>
    </section>
  )
}
