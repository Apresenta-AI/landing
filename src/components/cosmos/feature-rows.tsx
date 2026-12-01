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

/* ---------------------------------------------------------------- visão de quem apresenta */

/** Janela do modo apresentador (desenhada): slide atual, próximo, notas, tempo e o painel da turma. */
function PresenterView({ panel, tab, toast }: { panel: ReactNode; tab: 'sinais' | 'perguntas'; toast?: ReactNode }) {
  return (
    <div className="absolute top-[58px] right-[22px] w-[470px] overflow-hidden rounded-[18px] bg-[#f7f6fb] text-[#1b1530] shadow-[0_40px_80px_-24px_rgb(0_0_0/0.8)] ring-1 ring-white/20">
      <div className="flex items-center gap-2 border-b border-[#e6e1f3] bg-white px-3.5 py-2.5">
        <span className="flex gap-1.5" aria-hidden="true">
          <i className="size-2.5 rounded-full bg-[#ff5f57]" />
          <i className="size-2.5 rounded-full bg-[#febc2e]" />
          <i className="size-2.5 rounded-full bg-[#28c840]" />
        </span>
        <span className="ml-2 text-[12px] font-semibold">Modo apresentador</span>
        <span className="ml-auto font-mono text-[11px] text-[#5d5875] tabular-nums">06 / 21 · 12:04</span>
      </div>
      <div className="grid grid-cols-[1fr_168px] gap-3 p-3">
        <div>
          <p className="mb-1.5 font-mono text-[9px] tracking-[0.1em] text-[#5d5875] uppercase">No projetor</p>
          <div className="aspect-video rounded-lg bg-[linear-gradient(160deg,#1f1a4d,#3b2c86)] p-3">
            <div className="h-2 w-16 rounded bg-[oklch(0.8_0.12_295)]" />
            <div className="mt-2 h-3 w-40 rounded bg-white/90" />
            <div className="mt-1.5 h-3 w-28 rounded bg-white/90" />
            <div className="mt-3 flex gap-1.5">
              <div className="h-9 flex-1 rounded bg-white/15" />
              <div className="h-9 flex-1 rounded bg-white/15" />
              <div className="h-9 flex-1 rounded bg-white/15" />
            </div>
          </div>
          <div className="mt-2.5 flex gap-2">
            <div className="aspect-video w-[86px] shrink-0 rounded-md bg-[#e6e1f3]" />
            <div className="flex-1">
              <p className="font-mono text-[9px] tracking-[0.1em] text-[#5d5875] uppercase">Notas</p>
              <div className="mt-1.5 h-1.5 w-full rounded bg-[#1b1530]/12" />
              <div className="mt-1 h-1.5 w-4/5 rounded bg-[#1b1530]/12" />
              <div className="mt-1 h-1.5 w-3/5 rounded bg-[#1b1530]/12" />
            </div>
          </div>
        </div>
        <div className="rounded-xl bg-white p-2.5 ring-1 ring-[#e6e1f3]">
          <div className="grid grid-cols-2 gap-1 rounded-full bg-[#f1eefb] p-0.5 text-center text-[10px] font-semibold">
            <span className={cn('rounded-full py-1', tab === 'sinais' && 'bg-white shadow-sm')}>Sinais</span>
            <span className={cn('rounded-full py-1', tab === 'perguntas' && 'bg-white shadow-sm')}>Perguntas</span>
          </div>
          <div className="mt-2.5">{panel}</div>
        </div>
      </div>
      {toast}
    </div>
  )
}

/** Celular pequeno de quem assiste, na frente da janela. */
function StudentPhone({ children, label }: { children: ReactNode; label: string }) {
  return (
    <div className="absolute bottom-[26px] left-[22px] z-10 flex flex-col items-center gap-2">
      <div className="w-[176px] rounded-[28px] border-[6px] border-[#0e0c22] bg-[#f7f6fb] p-2.5 shadow-[0_30px_60px_-16px_rgb(0_0_0/0.85)] ring-1 ring-white/20">
        <div className="mx-auto mb-2.5 h-1 w-10 rounded-full bg-[#0e0c22]/15" />
        {children}
      </div>
      <span className="font-mono text-[11px] tracking-[0.1em] text-white/70 uppercase">{label}</span>
    </div>
  )
}

/* ---------------------------------------------------------------- 2 · feedback */

function SceneFeedback({ run }: { run: boolean }) {
  // 0 parado · 1 toque · 2 voa · 3 conta 1 · 4 toque de outro · 5 conta 2 · 6 segura
  const s = useLoop([1000, 300, 600, 900, 300, 700, 2600], run)
  const count = s >= 5 ? 2 : s >= 3 ? 1 : 0
  const tap = s === 1 || s === 4
  const flying = s === 2 || s === 5
  return (
    <div className="relative h-full">
      <PresenterView
        tab="sinais"
        panel={
          <>
            <div
              className={cn(
                'rounded-lg p-2 transition-colors duration-300',
                count > 0 ? 'bg-[oklch(0.95_0.05_295)] ring-2 ring-[oklch(0.55_0.24_295)]' : 'bg-[#f7f6fb] ring-1 ring-[#e6e1f3]',
              )}
            >
              <p className="flex items-center gap-1 text-[10px] font-semibold text-[#5d5875]">
                <Hand className="size-3" aria-hidden="true" /> Explicar mais devagar
              </p>
              <p key={count} className="mt-0.5 animate-[cos-pop_.4s_ease-out] text-[30px] leading-none font-bold text-[oklch(0.45_0.22_295)] tabular-nums">
                {count}
              </p>
              <p className="mt-1 text-[9px] text-[#5d5875]">sem nomes · últimos 3 min</p>
            </div>
            <div className="mt-2 rounded-lg bg-[#f7f6fb] p-2 ring-1 ring-[#e6e1f3]">
              <p className="text-[10px] font-semibold text-[#5d5875]">Tudo certo</p>
              <p className="text-[18px] leading-tight font-bold text-[#1b1530]/40 tabular-nums">14</p>
            </div>
          </>
        }
        toast={
          <div
            className={cn(
              'absolute right-[184px] bottom-[64px] flex items-center gap-1.5 rounded-full bg-[#1b1530] px-3 py-1.5 text-[11px] font-semibold text-white shadow-lg transition-all duration-300',
              count === 2 && s >= 5 ? 'translate-y-0 opacity-100' : '-translate-y-2 opacity-0',
            )}
          >
            <Hand className="size-3.5 text-[oklch(0.8_0.15_65)]" aria-hidden="true" /> 2 pessoas pediram mais devagar
          </div>
        }
      />
      <StudentPhone label="Quem assiste">
        <div className="rounded-xl bg-white p-2.5 shadow-sm">
          <div className="h-2 w-20 rounded bg-[#1b1530]/80" />
          <div className="mt-1.5 h-1.5 w-28 rounded bg-[#1b1530]/15" />
          <div className="mt-1 h-1.5 w-24 rounded bg-[#1b1530]/15" />
          <div className="mt-2.5 h-14 rounded-lg bg-[oklch(0.95_0.03_295)]" />
        </div>
        <div className="relative mt-2.5">
          <div
            className={cn(
              'flex w-full items-center justify-center gap-1.5 rounded-xl border-2 py-2 text-[11px] font-semibold transition-all duration-200',
              s >= 1 ? 'border-[oklch(0.55_0.24_295)] bg-[oklch(0.95_0.04_295)] text-[oklch(0.4_0.22_295)]' : 'border-transparent bg-white text-[#1b1530]',
              tap && 'scale-95',
            )}
          >
            <Hand className="size-3.5" aria-hidden="true" /> Explicar mais devagar
          </div>
          {tap && <span className="absolute inset-0 animate-ping rounded-xl bg-[oklch(0.62_0.22_295/0.4)]" />}
        </div>
      </StudentPhone>
      {/* o sinal "voa" do celular para o painel de quem apresenta */}
      <span
        aria-hidden="true"
        className={cn(
          'absolute z-20 grid size-7 place-items-center rounded-full bg-[oklch(0.55_0.24_295)] text-white shadow-[0_0_24px_oklch(0.62_0.22_295)] transition-all duration-500 ease-in-out',
          flying ? 'top-[150px] left-[470px] opacity-100' : 'top-[410px] left-[110px] opacity-0',
        )}
      >
        <Hand className="size-3.5" />
      </span>
    </div>
  )
}

/* ---------------------------------------------------------------- 3 · perguntas anônimas */

const Q = 'Pode explicar de novo a diferença?'
function SceneAnonima({ run }: { run: boolean }) {
  // 0 vazio · 1 digitando · 2 completo · 3 escolhe "Só o professor" · 4 enviar · 5 chega · 6 segura
  const s = useLoop([700, 1300, 500, 700, 500, 600, 2800], run)
  const typed = s === 0 ? 0 : s === 1 ? 17 : Q.length
  const only = s >= 3
  const sent = s >= 5
  return (
    <div className="relative h-full">
      <PresenterView
        tab="perguntas"
        panel={
          <div className="grid gap-2">
            <div
              className={cn(
                'rounded-lg bg-[oklch(0.96_0.03_295)] p-2 ring-2 ring-[oklch(0.55_0.24_295)] transition-all duration-500',
                sent ? 'translate-y-0 opacity-100' : '-translate-y-2 opacity-0',
              )}
            >
              <p className="flex items-center gap-1">
                <span className="rounded-full bg-[oklch(0.55_0.24_295)] px-1.5 py-px text-[9px] font-bold text-white">NOVA</span>
                <span className="flex items-center gap-0.5 text-[9px] font-semibold text-[oklch(0.4_0.22_295)]">
                  <Lock className="size-2.5" aria-hidden="true" /> Só você vê
                </span>
              </p>
              <p className="mt-1 text-[11px] leading-snug font-semibold">“{Q}”</p>
              <div className="mt-1.5 grid grid-cols-2 gap-1 text-center text-[9px] font-semibold">
                <span className="rounded-md bg-white py-1 ring-1 ring-[#e6e1f3]">Responder</span>
                <span className="rounded-md bg-white py-1 ring-1 ring-[#e6e1f3]">Projetar</span>
              </div>
            </div>
            <div className="rounded-lg bg-[#f7f6fb] p-2 ring-1 ring-[#e6e1f3]">
              <p className="text-[9px] font-semibold text-[#5d5875]">Turma, sem nome</p>
              <p className="mt-0.5 text-[10px] leading-snug text-[#4a4560]">Vai ter material depois?</p>
            </div>
          </div>
        }
      />
      <StudentPhone label="Quem assiste">
        <div className="rounded-xl bg-white p-2.5 shadow-sm">
          <p className="text-[9px] font-semibold text-[#5d5875]">Sua pergunta</p>
          <p className="mt-1 min-h-[38px] rounded-md bg-[#f1eefb] px-2 py-1.5 text-[10px] leading-snug">
            {Q.slice(0, typed)}
            {s < 4 && <span className="ml-px inline-block h-3 w-px translate-y-0.5 animate-pulse bg-[#1b1530]" />}
          </p>
          <p className="mt-2 text-[9px] font-semibold text-[#5d5875]">Quem vê</p>
          <div className={cn('mt-1 flex items-center gap-1.5 rounded-md border-2 px-2 py-1.5 text-[10px] font-semibold transition-colors', only ? 'border-[oklch(0.55_0.24_295)] bg-[oklch(0.97_0.02_295)]' : 'border-[#e6e1f3]')}>
            <Lock className="size-3 text-[oklch(0.5_0.22_295)]" aria-hidden="true" /> Só o professor
          </div>
          <div className="mt-1 flex items-center gap-1.5 rounded-md border-2 border-[#e6e1f3] px-2 py-1.5 text-[10px] text-[#5d5875]">
            <Users className="size-3" aria-hidden="true" /> A turma, sem nome
          </div>
          <div
            className={cn(
              'mt-2 rounded-md py-1.5 text-center text-[10px] font-semibold text-white transition-all',
              sent ? 'bg-[oklch(0.5_0.14_150)]' : 'bg-[oklch(0.55_0.24_295)]',
              s === 4 && 'scale-95',
            )}
          >
            {sent ? 'Enviada' : 'Enviar'}
          </div>
        </div>
      </StudentPhone>
      <span
        aria-hidden="true"
        className={cn(
          'absolute z-20 grid size-7 place-items-center rounded-full bg-[oklch(0.55_0.24_295)] text-white shadow-[0_0_24px_oklch(0.62_0.22_295)] transition-all duration-500 ease-in-out',
          s === 4 ? 'top-[440px] left-[110px] opacity-100' : s === 5 ? 'top-[140px] left-[470px] opacity-100' : 'top-[440px] left-[110px] opacity-0',
        )}
      >
        <MessageCircle className="size-3.5" />
      </span>
      <div className="absolute right-[22px] bottom-[26px] flex items-center gap-2 rounded-full bg-white/[0.08] px-3 py-1.5 text-[12px] text-white/80 ring-1 ring-white/15">
        <EyeOff className="size-3.5" aria-hidden="true" /> Turma e projetor não veem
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
      { icon: Smartphone, text: 'Contagem no modo apresentador e no seu celular' },
      { icon: EyeOff, text: 'O projetor não mostra nada' },
    ],
    scene: SceneFeedback,
    label: 'Animação: no celular, quem assiste toca em “Explicar mais devagar”; no modo apresentador, o contador sobe para 1 e depois 2, sem nomes, e o projetor não muda.',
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
    label: 'Animação: quem assiste escreve uma pergunta, escolhe “Só o professor” e envia; ela chega como nova no modo apresentador, marcada “Só você vê”.',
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
