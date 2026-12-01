import { useRef, useState, type KeyboardEvent, type PointerEvent, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { useReducedMotion } from 'motion/react'
import {
  ArrowRight,
  ArrowUp,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  Gauge,
  Github,
  GraduationCap,
  HelpCircle,
  LayoutGrid,
  MessageSquare,
  Mic,
  Play,
  Rocket,
  School,
  Sparkles,
  Tag,
  Users,
  type LucideIcon,
} from 'lucide-react'
import { asset } from '@/lib/asset'
import { cn } from '@/lib/utils'
import { Logo } from '@/components/logo'
import { site } from '@/content'

/*
 * Rodapé como uma apresentação do próprio Apresenta.ai, em largura total: o fundo escuro com grade
 * e brilho violeta do deck "Apresenta.ai", a ilha no topo (título, n / total e "Quero testar" no
 * lugar de "Turma") e o dock embaixo (‹ n / total ›, visão geral e, no lugar de caneta, apresentador
 * e perguntas, os atalhos do rodapé: perguntas frequentes, GitHub, baixar o app e voltar ao início).
 * São quatro slides: Obrigado, Roteiro da página, O projeto e A tripulação.
 * Setas do teclado (com o foco no rodapé) e arrastar no celular também passam os slides. Os slides
 * fora de cena ficam inertes; um aviso para leitores de tela diz em qual slide se está.
 */

const repoUrl = `https://github.com/${site.repo.owner}/${site.repo.name}`
const releasesUrl = `https://github.com/${site.releasesRepo.owner}/${site.releasesRepo.name}/releases`

const ext = { target: '_blank', rel: 'noopener noreferrer' } as const

function Kicker({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex w-fit items-center gap-2 self-start rounded-full bg-white/[0.04] px-3.5 py-1.5 font-mono text-[12px] tracking-[0.14em] text-white/75 uppercase ring-1 ring-white/10">
      <span className="size-1.5 rounded-full bg-[oklch(0.72_0.18_300)]" /> {children}
    </span>
  )
}

function Chip({ icon: I, children, to, external }: { icon: LucideIcon; children: ReactNode; to: string; external?: boolean }) {
  const cls =
    'inline-flex min-h-12 items-center gap-2.5 rounded-2xl bg-white/[0.04] px-4 text-[16px] font-medium text-white ring-1 ring-white/12 transition-colors hover:bg-white/[0.09] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[oklch(0.8_0.13_300)]'
  const body = (
    <>
      <I className="size-[18px] text-[oklch(0.75_0.16_300)]" aria-hidden="true" />
      {children}
      {external && (
        <>
          <ExternalLink className="size-3.5 opacity-60" aria-hidden="true" />
          <span className="sr-only"> (abre em nova aba)</span>
        </>
      )}
    </>
  )
  return external ? (
    <a href={to} {...ext} className={cls}>
      {body}
    </a>
  ) : (
    <Link to={to} className={cls}>
      {body}
    </Link>
  )
}

function Title({ children }: { children: ReactNode }) {
  return <h2 className="mt-6 text-[clamp(2.4rem,5.4vw,5.25rem)] leading-[1.02] font-semibold tracking-[-0.045em] text-balance text-white">{children}</h2>
}
const Accent = ({ children }: { children: ReactNode }) => <span className="text-[oklch(0.72_0.18_300)]">{children}</span>

/* ---------------------------------------------------------------- os slides */

const SLIDES: { id: string; title: string; render: () => ReactNode }[] = [
  {
    id: 'obrigado',
    title: 'Obrigado',
    render: () => (
      <div className="grid h-full items-center gap-10 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <Kicker>Apresenta.ai · encerramento</Kicker>
          <Title>
            Obrigado. <Accent>Agora a plateia responde.</Accent>
          </Title>
          <div className="mt-8 flex flex-wrap gap-3">
            <Chip icon={GraduationCap} to="/#contato">
              Professores
            </Chip>
            <Chip icon={School} to="/#contato">
              Escolas
            </Chip>
            <Chip icon={Mic} to="/#contato">
              Palestrantes
            </Chip>
          </div>
        </div>
        <p className="max-w-md text-[clamp(1.05rem,1.6vw,1.4rem)] leading-relaxed text-white/65 lg:justify-self-end">
          O projetor, o celular de quem apresenta e o celular de cada pessoa da plateia, juntos na mesma apresentação.
        </p>
      </div>
    ),
  },
  {
    id: 'roteiro',
    title: 'Roteiro da página',
    render: () => (
      <div className="flex h-full flex-col justify-center">
        <Kicker>Roteiro da página</Kicker>
        <Title>
          Volte a <Accent>qualquer parte.</Accent>
        </Title>
        <ol className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { t: 'Recursos', to: '/#recursos', i: Sparkles },
            { t: 'Para quem', to: '/#para-quem', i: Users },
            { t: 'Exemplos', to: '/#exemplos', i: Play },
            { t: 'Sala cheia', to: '/#numeros', i: Gauge },
            { t: 'Perguntas frequentes', to: '/#faq', i: HelpCircle },
            { t: 'Quero testar', to: '/#contato', i: Rocket },
          ].map((o, n) => (
            <li key={o.t}>
              <Link
                to={o.to}
                className="group flex min-h-14 items-center gap-3 rounded-2xl bg-white/[0.04] px-4 py-3 ring-1 ring-white/12 transition-colors hover:bg-white/[0.09] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[oklch(0.8_0.13_300)]"
              >
                <span className="font-mono text-[13px] text-white/50">{String(n + 1).padStart(2, '0')}</span>
                <o.i className="size-[18px] text-[oklch(0.75_0.16_300)]" aria-hidden="true" />
                <span className="text-[16px] font-medium text-white">{o.t}</span>
                <ArrowRight className="ml-auto size-4 text-white/40 transition-transform group-hover:translate-x-0.5 group-hover:text-white" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ol>
      </div>
    ),
  },
  {
    id: 'projeto',
    title: 'O projeto',
    render: () => (
      <div className="grid h-full items-center gap-10 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <Kicker>O projeto</Kicker>
          <Title>
            Feito no IFAL, <Accent>com código aberto.</Accent>
          </Title>
          <p className="mt-6 max-w-lg text-[clamp(1rem,1.4vw,1.2rem)] text-white/65">Do Programa Centelha Alagoas para qualquer sala onde alguém apresenta.</p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <Chip icon={Download} to="/download">
            Baixar o app (beta)
          </Chip>
          <Chip icon={Github} to={repoUrl} external>
            Repositório
          </Chip>
          <Chip icon={BookOpen} to={asset('tecnica/')} external>
            Documentação
          </Chip>
          <Chip icon={Tag} to={releasesUrl} external>
            Releases
          </Chip>
        </div>
      </div>
    ),
  },
  {
    id: 'tripulacao',
    title: 'A tripulação',
    render: () => (
      <div className="grid h-full items-center gap-10 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <Kicker>A tripulação</Kicker>
          <Title>
            Quem fez <Accent>o Apresenta.ai.</Accent>
          </Title>
          <p className="mt-6 text-[clamp(1rem,1.4vw,1.2rem)] text-white/65">
            Orientação do <span className="text-white">{site.advisor}</span>.
          </p>
        </div>
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {site.team.map((m) => (
            <li key={m.github}>
              <a
                href={`https://github.com/${m.github}`}
                {...ext}
                className="flex min-h-14 items-center gap-3 rounded-2xl bg-white/[0.04] p-2.5 pr-3 ring-1 ring-white/12 transition-colors hover:bg-white/[0.09] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[oklch(0.8_0.13_300)]"
              >
                <img src={`https://github.com/${m.github}.png?size=80`} alt="" width={36} height={36} loading="lazy" className="size-9 shrink-0 rounded-full bg-white/10" />
                <span className="text-[14px] leading-tight font-medium text-white">
                  {m.name}
                  <span className="sr-only"> no GitHub (abre em nova aba)</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    ),
  },
]

/* ---------------------------------------------------------------- ilha e dock */

function DockButton({ label, onClick, href, to, external, icon: I, disabled }: { label: string; onClick?: () => void; href?: string; to?: string; external?: boolean; icon: LucideIcon; disabled?: boolean }) {
  const cls =
    'grid size-9 place-items-center rounded-full text-white/80 sm:size-10 transition-colors hover:bg-white/10 hover:text-white disabled:pointer-events-none disabled:opacity-35 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[oklch(0.8_0.13_300)]'
  const icon = <I className="size-[18px]" aria-hidden="true" />
  if (to)
    return (
      <Link to={to} aria-label={label} title={label} className={cls}>
        {icon}
      </Link>
    )
  if (href)
    return external ? (
      <a href={href} {...ext} aria-label={`${label} (abre em nova aba)`} title={label} className={cls}>
        {icon}
      </a>
    ) : (
      <a href={href} aria-label={label} title={label} className={cls}>
        {icon}
      </a>
    )
  return (
    <button type="button" onClick={onClick} disabled={disabled} aria-label={label} title={label} className={cls}>
      {icon}
    </button>
  )
}

export function FooterDeck() {
  const reduce = !!useReducedMotion()
  const [at, setAt] = useState(0)
  const [overview, setOverview] = useState(false)
  const total = SLIDES.length
  const go = (n: number) => {
    setOverview(false)
    setAt(Math.max(0, Math.min(total - 1, n)))
  }
  const onKey = (e: KeyboardEvent) => {
    if ((e.target as HTMLElement).closest('input, textarea')) return
    if (e.key === 'ArrowRight') go(at + 1)
    else if (e.key === 'ArrowLeft') go(at - 1)
    else return
    e.preventDefault()
  }
  // arrastar para o lado no celular
  const drag = useRef<number | null>(null)
  const onDown = (e: PointerEvent) => {
    if (e.pointerType === 'touch') drag.current = e.clientX
  }
  const onUp = (e: PointerEvent) => {
    if (drag.current === null) return
    const dx = e.clientX - drag.current
    drag.current = null
    if (Math.abs(dx) > 60) go(at + (dx < 0 ? 1 : -1))
  }

  return (
    <footer
      aria-roledescription="apresentação"
      aria-label="Rodapé"
      onKeyDown={onKey}
      onPointerDown={onDown}
      onPointerUp={onUp}
      className="cos-deck-footer relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-[#0a0912] text-white lg:min-h-0 lg:h-[min(56.25vw,100svh)]"
    >
      {/* fundo do deck Apresenta.ai: grade fina e brilho violeta no topo */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(rgb(255_255_255/0.035)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255/0.035)_1px,transparent_1px)] bg-[size:64px_64px]" />
      <div aria-hidden="true" className="absolute -top-40 left-1/2 -z-10 h-[34rem] w-[60rem] max-w-[120vw] -translate-x-1/2 rounded-[50%] bg-[radial-gradient(closest-side,oklch(0.42_0.16_300/0.55),transparent)]" />

      {/* ilha */}
      <div className="relative z-10 flex justify-center px-4 pt-5">
        <div className="flex max-w-full items-center gap-3 rounded-full bg-[#15131f]/90 py-1.5 pr-1.5 pl-2.5 ring-1 ring-white/10 backdrop-blur">
          <Logo className="size-6 shrink-0" />
          <span className="hidden truncate text-[14px] text-white/70 sm:inline">Apresenta.ai: fim da página</span>
          <span className="text-[14px] font-semibold tabular-nums">
            {at + 1} / {total}
          </span>
          <Link to="/#contato" className="inline-flex min-h-9 items-center gap-1.5 rounded-full bg-[oklch(0.72_0.18_300)] px-3.5 text-[14px] font-semibold text-[#14101f] hover:bg-[oklch(0.78_0.15_300)]">
            <Users className="size-4" aria-hidden="true" /> Quero testar
          </Link>
        </div>
      </div>

      {/* o palco */}
      <div className="relative flex-1">
        {SLIDES.map((s, i) => {
          const here = !overview && i === at
          return (
            <section
              key={s.id}
              aria-roledescription="slide"
              aria-label={`${i + 1} de ${total}: ${s.title}`}
              aria-hidden={!here}
              inert={!here}
              className="absolute inset-0 overflow-y-auto px-6 py-10 sm:px-12 lg:px-[8vw] lg:py-[6vh]"
              style={{
                opacity: here ? 1 : 0,
                transform: here || reduce ? 'none' : `translateX(${i < at ? -40 : 40}px)`,
                transition: reduce ? 'none' : 'opacity 420ms ease, transform 520ms cubic-bezier(.22,1,.36,1)',
              }}
            >
              <div className="mx-auto h-full max-w-[90rem]">{s.render()}</div>
            </section>
          )
        })}

        {/* visão geral: os quatro slides em miniatura */}
        <div
          aria-hidden={!overview}
          inert={!overview}
          className="absolute inset-0 grid place-items-center px-6"
          style={{ opacity: overview ? 1 : 0, transition: reduce ? 'none' : 'opacity 300ms ease' }}
        >
          <ol className="grid w-full max-w-4xl grid-cols-2 gap-4 lg:grid-cols-4">
            {SLIDES.map((s, i) => (
              <li key={s.id}>
                <button
                  type="button"
                  onClick={() => go(i)}
                  className={cn(
                    'flex aspect-video w-full flex-col justify-between rounded-xl bg-[#15131f] p-3 text-left ring-1 transition-colors hover:ring-[oklch(0.72_0.18_300)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[oklch(0.8_0.13_300)]',
                    i === at ? 'ring-2 ring-[oklch(0.72_0.18_300)]' : 'ring-white/12',
                  )}
                >
                  <span className="font-mono text-[12px] text-white/50">{i + 1}</span>
                  <span className="text-[15px] font-semibold">{s.title}</span>
                </button>
              </li>
            ))}
          </ol>
        </div>
      </div>

      {/* dock */}
      <div className="relative z-10 flex justify-center px-4 pb-5">
        <div className="relative overflow-hidden rounded-full bg-[#15131f]/90 ring-1 ring-white/10 backdrop-blur">
          <div className="flex items-center gap-0.5 px-1.5 py-1.5">
            <DockButton label="Slide anterior" icon={ChevronLeft} onClick={() => go(at - 1)} disabled={at === 0 && !overview} />
            <span className="px-1 font-mono text-[13px] whitespace-nowrap text-white/70 tabular-nums sm:px-1.5">
              {at + 1} / {total}
            </span>
            <DockButton label="Próximo slide" icon={ChevronRight} onClick={() => go(at + 1)} disabled={at === total - 1 && !overview} />
            <span aria-hidden="true" className="mx-1 h-5 w-px bg-white/12" />
            <button
              type="button"
              aria-pressed={overview}
              onClick={() => setOverview((o) => !o)}
              aria-label="Visão geral dos slides"
              title="Visão geral dos slides"
              className={cn(
                'grid size-9 place-items-center rounded-full transition-colors hover:bg-white/10 sm:size-10 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[oklch(0.8_0.13_300)]',
                overview ? 'bg-white/12 text-white' : 'text-white/80',
              )}
            >
              <LayoutGrid className="size-[18px]" aria-hidden="true" />
            </button>
            <DockButton label="Perguntas frequentes" icon={MessageSquare} href="#faq" />
            <DockButton label="Repositório no GitHub" icon={Github} href={repoUrl} external />
            <DockButton label="Baixar o app (beta)" icon={Download} to="/download" />
            <span aria-hidden="true" className="mx-1 h-5 w-px bg-white/12" />
            <DockButton label="Voltar ao início" icon={ArrowUp} href="#conteudo" />
          </div>
          {/* progresso, como no dock do runtime */}
          <span aria-hidden="true" className="absolute inset-x-4 bottom-0 h-[2px] rounded-full bg-white/8">
            <span className="block h-full rounded-full bg-[oklch(0.72_0.18_300)] transition-[width] duration-500" style={{ width: `${((at + 1) / total) * 100}%` }} />
          </span>
        </div>
      </div>

      <p className="relative z-10 px-4 pb-4 text-center text-[12px] text-white/50">
        © 2026 {site.product.name} · Programa Centelha Alagoas · {site.course}
      </p>
      <p aria-live="polite" className="sr-only">
        {overview ? 'Visão geral dos slides' : `Slide ${at + 1} de ${total}: ${SLIDES[at].title}`}
      </p>
    </footer>
  )
}
