import { useEffect, useRef, useState, type ReactNode, type RefObject } from 'react'
import { useReducedMotion } from 'motion/react'
import {
  Accessibility,
  ArrowRight,
  AudioLines,
  BarChart3,
  Check,
  EyeOff,
  Hand,
  Lock,
  MessageCircle,
  Pause,
  Play,
  Smartphone,
  Users,
  type LucideIcon,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { hero } from '@/content/landing'

/*
 * Recursos no estilo da Gamma: linhas alternadas com um cartão escuro animado (como um GIF em
 * loop, mas desenhado em código: nítido, leve e acessível) e o texto ao lado.
 * Cada animação é uma linha do tempo de passos (useLoop) que só roda quando o cartão está na tela.
 * "Pausar animações" vale para todas; com movimento reduzido mostra o último passo, parado.
 */

const V = 'oklch(0.62 0.22 295)' // violeta
const A = 'oklch(0.8 0.15 65)' // âmbar

/** Passo atual de uma animação em loop (ms por passo). Para fora da tela, pausada ou reduzida. */
function useLoop(durations: number[], run: boolean) {
  const [i, setI] = useState(0)
  useEffect(() => {
    if (!run) return
    const t = setTimeout(() => setI((n) => (n + 1) % durations.length), durations[i])
    return () => clearTimeout(t)
  }, [i, run, durations])
  return run ? i : durations.length - 1
}

function useInView<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  const [v, setV] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setV(e.isIntersecting), { threshold: 0.25 })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return [ref, v] as const
}

/* ---------------------------------------------------------------- peças visuais */

function Card({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn('rounded-[18px] bg-white text-[#1b1530] shadow-[0_24px_50px_-20px_rgb(0_0_0/0.7)]', className)}>{children}</div>
}

/** Celular desenhado (não é print): moldura escura e tela clara. */
function MiniPhone({ children, className, label }: { children: ReactNode; className?: string; label?: string }) {
  return (
    <div className={cn('flex flex-col items-center gap-2', className)}>
      {label && <span className="font-mono text-[11px] tracking-[0.1em] text-white/60 uppercase">{label}</span>}
      <div className="w-[190px] rounded-[30px] border-[7px] border-[#0e0c22] bg-[#f7f6fb] p-3 shadow-[0_30px_60px_-20px_rgb(0_0_0/0.8)] ring-1 ring-white/15">
        <div className="mx-auto mb-3 h-1.5 w-12 rounded-full bg-[#0e0c22]/15" />
        {children}
      </div>
    </div>
  )
}

function Pill({ children, className }: { children: ReactNode; className?: string }) {
  return <span className={cn('inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[12px] font-semibold', className)}>{children}</span>
}

/* ---------------------------------------------------------------- 1 · interação */

const OPTS = [
  { t: 'Perguntas sem expor', end: 48 },
  { t: 'Mural da turma', end: 22 },
  { t: 'Modo acessível', end: 30 },
]
function SceneInteracao({ run }: { run: boolean }) {
  const s = useLoop([900, 700, 700, 700, 700, 2600], run)
  const votes = Math.min(s, 4)
  const grow = votes / 4
  return (
    <div className="relative flex h-full items-center justify-center gap-6 px-6">
      <Card className="w-[330px] p-5">
        <p className="font-mono text-[10px] tracking-[0.12em] text-[oklch(0.45_0.22_295)] uppercase">Enquete ao vivo</p>
        <p className="mt-1.5 text-[17px] leading-snug font-semibold">Qual recurso você quer ver primeiro?</p>
        <ul className="mt-4 grid gap-2">
          {OPTS.map((o, k) => (
            <li key={o.t} className="relative overflow-hidden rounded-lg bg-[#f1eefb] px-3 py-2 text-[13px] font-medium">
              <span
                className="absolute inset-y-0 left-0 rounded-lg transition-[width] duration-700 ease-out motion-reduce:transition-none"
                style={{ width: `${o.end * grow}%`, background: k === 0 ? 'oklch(0.85 0.09 295)' : 'oklch(0.9 0.05 295)' }}
              />
              <span className="relative flex justify-between">
                {o.t}
                <span className="tabular-nums text-[#5d5875]">{Math.round(o.end * grow)}%</span>
              </span>
            </li>
          ))}
        </ul>
        <p className="mt-3 flex items-center gap-1.5 text-[12px] text-[#5d5875]">
          <Users className="size-3.5" aria-hidden="true" /> {votes * 6} de 24 responderam · sem nomes
        </p>
      </Card>
      <div className="flex flex-col gap-3">
        {['Ana', 'Bruno', 'Carla', 'Davi'].map((n, k) => (
          <div
            key={n}
            className={cn(
              'flex items-center gap-2 rounded-full bg-white/10 py-1.5 pr-3 pl-1.5 text-[13px] text-white ring-1 ring-white/15 transition-all duration-500 motion-reduce:transition-none',
              k < votes ? 'opacity-100' : 'translate-x-2 opacity-40',
            )}
          >
            <span className="grid size-7 place-items-center rounded-full bg-white/15">
              <Smartphone className="size-3.5" aria-hidden="true" />
            </span>
            {n}
            <span className={cn('grid size-5 place-items-center rounded-full transition-colors', k < votes ? 'bg-[oklch(0.72_0.17_150)]' : 'bg-white/10')}>
              {k < votes && <Check className="size-3 text-white" aria-hidden="true" />}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ---------------------------------------------------------------- 2 · feedback */

function SceneFeedback({ run }: { run: boolean }) {
  const s = useLoop([1100, 500, 1100, 500, 2600], run)
  const count = s >= 3 ? 2 : s >= 1 ? 1 : 0
  const tapping = s === 1 || s === 3
  return (
    <div className="relative flex h-full items-center justify-center gap-6 px-6 sm:gap-10">
      <MiniPhone label="Aluna">
        <div className="h-[150px] rounded-xl bg-white p-3 shadow-sm">
          <div className="h-2.5 w-24 rounded bg-[#1b1530]/80" />
          <div className="mt-2 h-2 w-32 rounded bg-[#1b1530]/15" />
          <div className="mt-1.5 h-2 w-28 rounded bg-[#1b1530]/15" />
          <div className="mt-4 h-16 rounded-lg bg-[oklch(0.95_0.03_295)]" />
        </div>
        <div className="relative mt-3">
          <button
            type="button"
            tabIndex={-1}
            aria-hidden="true"
            className={cn(
              'flex w-full items-center justify-center gap-1.5 rounded-xl border-2 py-2.5 text-[12px] font-semibold transition-all duration-200',
              count > 0 ? 'border-[oklch(0.55_0.24_295)] bg-[oklch(0.95_0.04_295)] text-[oklch(0.45_0.22_295)]' : 'border-transparent bg-white text-[#1b1530]',
              tapping && 'scale-95',
            )}
          >
            <Hand className="size-4" /> Explicar mais devagar
          </button>
          {tapping && <span className="absolute inset-0 animate-ping rounded-xl bg-[oklch(0.62_0.22_295/0.35)]" />}
        </div>
      </MiniPhone>
      <div className="flex flex-col gap-3">
        <span className="font-mono text-[11px] tracking-[0.1em] text-white/60 uppercase">Seu celular</span>
        <Card className="w-[250px] p-4">
          <p className="text-[12px] font-semibold text-[#5d5875]">Sinais da turma</p>
          <p className="mt-2 flex items-center gap-2 text-[16px] font-semibold">
            <Hand className="size-4 text-[oklch(0.5_0.22_295)]" aria-hidden="true" /> Explicar mais devagar:
            <span key={count} className="inline-block animate-[cos-pop_.4s_ease-out] text-[oklch(0.5_0.22_295)] tabular-nums">
              {count}
            </span>
          </p>
          <p className="mt-1 text-[12px] text-[#5d5875]">Contagem sem nomes.</p>
        </Card>
        <div className="flex items-center gap-2 rounded-xl bg-white/[0.06] px-3 py-2 text-[12px] text-white/70 ring-1 ring-white/10">
          <EyeOff className="size-3.5" aria-hidden="true" /> Projetor: nada muda
        </div>
      </div>
    </div>
  )
}

/* ---------------------------------------------------------------- 3 · perguntas anônimas */

const Q = 'Pode explicar de novo a diferença?'
function SceneAnonima({ run }: { run: boolean }) {
  const s = useLoop([500, 1600, 700, 900, 2800], run)
  const typed = s === 0 ? 0 : s === 1 ? 18 : Q.length
  const sent = s >= 3
  return (
    <div className="relative flex h-full items-center justify-center gap-6 px-6 sm:gap-10">
      <MiniPhone label="Aluno">
        <div className="rounded-xl bg-white p-3 shadow-sm">
          <p className="text-[11px] font-semibold text-[#5d5875]">Sua pergunta</p>
          <p className="mt-1.5 min-h-[44px] rounded-lg bg-[#f1eefb] px-2.5 py-2 text-[12px] leading-snug">
            {Q.slice(0, typed)}
            {s < 3 && <span className="ml-px inline-block h-3.5 w-px translate-y-0.5 animate-pulse bg-[#1b1530]" />}
          </p>
          <p className="mt-3 text-[11px] font-semibold text-[#5d5875]">Quem vê</p>
          <div className={cn('mt-1.5 flex items-center gap-2 rounded-lg border-2 px-2.5 py-2 text-[12px] font-semibold transition-colors', s >= 2 ? 'border-[oklch(0.55_0.24_295)]' : 'border-[#e6e1f3]')}>
            <Lock className="size-3.5 text-[oklch(0.5_0.22_295)]" aria-hidden="true" /> Só o professor
          </div>
          <div className="mt-1.5 flex items-center gap-2 rounded-lg border-2 border-[#e6e1f3] px-2.5 py-2 text-[12px] text-[#5d5875]">
            <Users className="size-3.5" aria-hidden="true" /> A turma, sem nome
          </div>
          <div className={cn('mt-3 rounded-lg py-2 text-center text-[12px] font-semibold text-white transition-colors', sent ? 'bg-[oklch(0.72_0.17_150)]' : 'bg-[oklch(0.55_0.24_295)]')}>
            {sent ? 'Enviada' : 'Enviar'}
          </div>
        </div>
      </MiniPhone>
      <div className="flex w-[250px] flex-col gap-3">
        <span className="font-mono text-[11px] tracking-[0.1em] text-white/60 uppercase">Seu celular</span>
        <div className={cn('transition-all duration-500 motion-reduce:transition-none', sent ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0')}>
          <Card className="p-4">
            <Pill className="bg-[oklch(0.55_0.24_295)] text-white">Nova</Pill>
            <p className="mt-2 text-[15px] leading-snug font-semibold">“{Q}”</p>
            <p className="mt-2 flex items-center gap-1.5 text-[12px] text-[#5d5875]">
              <Lock className="size-3" aria-hidden="true" /> Só você vê
            </p>
          </Card>
        </div>
        <div className="flex items-center gap-2 rounded-xl bg-white/[0.06] px-3 py-2 text-[12px] text-white/70 ring-1 ring-white/10">
          <EyeOff className="size-3.5" aria-hidden="true" /> Turma e projetor: nada aparece
        </div>
      </div>
    </div>
  )
}

/* ---------------------------------------------------------------- 4 · leitor de tela */

const LINES = [
  { role: 'Título nível 2', text: 'Cegos e baixa visão na mesma aula', h: true },
  { role: 'Texto', text: 'A aula vira texto organizado por títulos.' },
  { role: 'Lista, 3 itens', text: 'Leitor de tela · Baixa visão · Modo calmo' },
  { role: 'Botão', text: 'Explicar mais devagar' },
]
function SceneLeitor({ run }: { run: boolean }) {
  const s = useLoop([1500, 1500, 1500, 1500], run)
  const cur = LINES[s]
  return (
    <div className="relative flex h-full flex-col items-center justify-center gap-5 px-6">
      <Card className="w-full max-w-[420px] p-5">
        {LINES.map((l, k) => (
          <div
            key={l.text}
            className={cn(
              'rounded-lg px-2 py-1.5 transition-shadow duration-300',
              l.h ? 'text-[18px] font-semibold' : k === 3 ? 'mt-2 inline-flex text-[13px] font-semibold' : 'text-[14px] text-[#4a4560]',
              k === 3 && 'rounded-full bg-[#f1eefb] px-3',
              s === k && 'shadow-[0_0_0_3px_oklch(0.55_0.24_295),0_0_0_6px_white]',
            )}
          >
            {l.text}
          </div>
        ))}
      </Card>
      <div className="flex w-full max-w-[420px] items-center gap-3 rounded-2xl bg-[#0e0c22]/80 px-4 py-3 text-white ring-1 ring-white/15">
        <span className="grid size-9 shrink-0 place-items-center rounded-full" style={{ background: V }}>
          <AudioLines className="size-4" aria-hidden="true" />
        </span>
        <p key={s} className="animate-[cos-fade_.3s_ease-out] text-[14px] leading-snug">
          <span className="font-mono text-[11px] tracking-[0.06em] uppercase" style={{ color: A }}>
            {cur.role}
          </span>
          <br />
          {cur.text}
        </p>
      </div>
    </div>
  )
}

/* ---------------------------------------------------------------- linhas */

interface Row {
  id?: string
  tag: string
  icon: LucideIcon
  title: string
  body: string
  bullets: { icon: LucideIcon; text: string }[]
  scene: (p: { run: boolean }) => ReactNode
  label: string
  cta?: boolean
}

const ROWS: Row[] = [
  {
    tag: 'Interação',
    icon: BarChart3,
    title: 'A turma toda responde ao mesmo tempo.',
    body: 'Quem assiste entra pelo QR code, sem app e sem login, e responde enquetes, quiz e mural no próprio celular. O projetor mostra só o total da sala.',
    bullets: [
      { icon: Smartphone, text: 'Responde no celular, do lugar' },
      { icon: BarChart3, text: 'Resultado ao vivo no projetor' },
      { icon: EyeOff, text: 'Ninguém vê quem votou em quê' },
    ],
    scene: SceneInteracao,
    label: 'Animação: quatro alunos votam pelo celular e as barras da enquete crescem no slide, sem nomes.',
    cta: true,
  },
  {
    tag: 'Feedback',
    icon: Hand,
    title: 'Se alguém se perdeu, você fica sabendo.',
    body: 'Um toque em “Explicar mais devagar” chega ao seu celular como uma contagem, sem nomes. A aula não para e ninguém precisa levantar a mão.',
    bullets: [
      { icon: Hand, text: 'Um toque, sem interromper' },
      { icon: Smartphone, text: 'Contagem no celular de quem apresenta' },
      { icon: EyeOff, text: 'O projetor não mostra nada' },
    ],
    scene: SceneFeedback,
    label: 'Animação: uma aluna toca em “Explicar mais devagar” e o celular do professor conta 1, depois 2, sem nomes.',
  },
  {
    tag: 'Perguntas anônimas',
    icon: Lock,
    title: 'A dúvida chega, mesmo de quem não falaria.',
    body: 'Antes de enviar, a pessoa escolhe quem vê. Com “Só o professor”, a pergunta vai direto para você. Para alunos tímidos, ansiosos ou com TEA, perguntar deixa de ser uma barreira.',
    bullets: [
      { icon: MessageCircle, text: 'Pergunta escrita, no próprio ritmo' },
      { icon: Lock, text: '“Só o professor” ou a turma, sem nome' },
      { icon: Check, text: 'Você decide o que projetar' },
    ],
    scene: SceneAnonima,
    label: 'Animação: um aluno escreve uma pergunta, escolhe “Só o professor” e ela aparece só no celular do professor.',
  },
  {
    id: 'acessibilidade',
    tag: 'Leitor de tela',
    icon: Accessibility,
    title: 'O mesmo slide, para quem não enxerga a tela.',
    body: 'No modo leitor de tela, o slide vira texto organizado por títulos para VoiceOver, TalkBack e NVDA. Em baixa visão, amplia até 250% com leitura em voz alta.',
    bullets: [
      { icon: Accessibility, text: 'Texto por títulos, navegável' },
      { icon: AudioLines, text: 'Leitura em voz alta e baixa visão' },
      { icon: Smartphone, text: 'Cada pessoa escolhe no celular' },
    ],
    scene: SceneLeitor,
    label: 'Animação: o foco do leitor de tela passa por título, texto, lista e botão, e a legenda mostra o que é lido em voz alta.',
  },
]

/** A cena é desenhada em 640×520 e encolhe para caber no cartão (celular). */
function useFit(ref: RefObject<HTMLDivElement | null>) {
  const [k, setK] = useState(1)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const ro = new ResizeObserver(([e]) => setK(Math.min(1, e.contentRect.width / 640)))
    ro.observe(el)
    return () => ro.disconnect()
  }, [ref])
  return k
}

function FeatureRow({ r, flip, paused, reduce }: { r: Row; flip: boolean; paused: boolean; reduce: boolean }) {
  const [ref, inView] = useInView<HTMLDivElement>()
  const k = useFit(ref)
  const Scene = r.scene
  return (
    <article id={r.id} className={cn('grid scroll-mt-24 items-center gap-10 lg:gap-16', flip ? 'lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]' : 'lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]')}>
      <div
        ref={ref}
        role="img"
        aria-label={r.label}
        className={cn(
          'relative isolate overflow-hidden rounded-[2rem] bg-[linear-gradient(180deg,#141233_0%,#1f1a4d_55%,#3b2c86_100%)] shadow-[0_40px_80px_-30px_rgb(20_15_60/0.6)]',
          flip && 'lg:order-2',
        )}
      >
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_60%_50%_at_70%_100%,oklch(0.6_0.2_295/0.35),transparent_70%)]" />
        <div style={{ height: 520 * k }}>
          <div aria-hidden="true" className="absolute top-0 left-1/2 h-[520px] w-[640px] origin-top" style={{ transform: `translateX(-50%) scale(${k})` }}>
            <Scene run={inView && !paused && !reduce} />
          </div>
        </div>
      </div>
      <div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 font-mono text-[12px] font-semibold tracking-[0.08em] text-[oklch(0.45_0.22_295)] uppercase shadow-sm ring-1 ring-[#e6e1f3]">
          <r.icon className="size-3.5" aria-hidden="true" /> {r.tag}
        </span>
        <h3 className="mt-5 text-[2.1rem] leading-[1.08] font-semibold tracking-[-0.035em] text-balance text-[#1b1530] sm:text-[2.6rem]">{r.title}</h3>
        <p className="mt-4 text-[17px] leading-relaxed text-[#4a4560]">{r.body}</p>
        <ul className="mt-6 grid gap-3">
          {r.bullets.map((b) => (
            <li key={b.text} className="flex items-center gap-3 text-[16px] font-medium text-[oklch(0.45_0.22_295)]">
              <b.icon className="size-[18px] shrink-0" aria-hidden="true" /> {b.text}
            </li>
          ))}
        </ul>
        {r.cta && (
          <a
            href="#contato"
            className="mt-8 inline-flex h-12 items-center gap-2 rounded-full bg-[oklch(0.45_0.22_295)] px-6 text-[16px] font-semibold text-white hover:bg-[oklch(0.4_0.22_295)]"
          >
            Quero testar <ArrowRight className="size-4" aria-hidden="true" />
          </a>
        )}
      </div>
    </article>
  )
}

export function FeatureRows() {
  const reduce = !!useReducedMotion()
  const [paused, setPaused] = useState(false)
  return (
    <div>
      {!reduce && (
        <div className="mb-8 flex justify-end">
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-pressed={paused}
            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-4 text-[14px] font-semibold text-[#1b1530] ring-1 ring-[#e6e1f3] hover:bg-[#f7f5fe]"
          >
            {paused ? <Play className="size-4" aria-hidden="true" /> : <Pause className="size-4" aria-hidden="true" />}
            {paused ? 'Retomar animações' : 'Pausar animações'}
          </button>
        </div>
      )}
      <div className="grid gap-24 lg:gap-32">
        {ROWS.map((r, i) => (
          <FeatureRow key={r.tag} r={r} flip={i % 2 === 1} paused={paused} reduce={reduce} />
        ))}
      </div>
      <p className="mt-16 text-center text-[15px] text-[#5d5875]">
        Quer ver de verdade?{' '}
        <a href={hero.primary.href} target="_blank" rel="noopener noreferrer" className="font-semibold text-[oklch(0.45_0.22_295)] underline underline-offset-4">
          Entre numa apresentação de exemplo<span className="sr-only"> (abre em nova aba)</span>
        </a>
      </p>
    </div>
  )
}
