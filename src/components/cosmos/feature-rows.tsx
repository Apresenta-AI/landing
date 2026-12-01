import { useEffect, useLayoutEffect, useRef, useState, type ReactNode, type RefObject } from 'react'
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
  Monitor,
  Pause,
  Play,
  Presentation,
  Smartphone,
  Users,
  type LucideIcon,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { hero } from '@/content/landing'
import { useStill } from './still'

/*
 * Recursos no estilo da Gamma: linhas alternadas com um cartão animado (como um GIF em loop,
 * mas desenhado em código: nítido, leve e acessível) e o texto ao lado.
 * Cada cena conta uma história curta em "tomadas" (Shot) que se trocam com fade, escala e desfoque,
 * com um cursor que se move e clica. A linha do tempo é uma lista de passos (useLoop) que só roda
 * quando o cartão está na tela. "Pausar animações" vale para todas; com movimento reduzido (ou
 * pausada) a cena mostra o último passo, parado e sem cursor.
 */

export const EASE = 'cubic-bezier(.22,1,.36,1)'
const VIOLET = 'oklch(0.55 0.24 295)'

/** Passo atual de uma animação em loop (ms por passo). Para fora da tela, pausada ou reduzida. */
export function useLoop(durations: number[], run: boolean) {
  const [i, setI] = useState(0)
  useEffect(() => {
    if (!run) return
    const t = setTimeout(() => setI((n) => (n + 1) % durations.length), durations[i])
    return () => clearTimeout(t)
  }, [i, run, durations])
  return run ? i : durations.length - 1
}

/** Progresso 0→1 em `ms` enquanto `active` (para contadores e digitação). */
export function useTween(active: boolean, ms: number) {
  const [p, setP] = useState(0)
  useLayoutEffect(() => {
    setP(0)
    if (!active) return
    let raf = 0
    const t0 = performance.now()
    const tick = (t: number) => {
      const k = Math.min(1, (t - t0) / ms)
      setP(k)
      if (k < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [active, ms])
  return p
}
export const easeOut = (t: number) => 1 - Math.pow(1 - t, 3)

export function useInView<T extends HTMLElement>() {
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

/** Caixa de `el` em coordenadas de `root` (sem transforms: é a posição na tomada "em cena"). */
function boxIn(el: HTMLElement, root: HTMLElement) {
  let x = 0
  let y = 0
  let n: HTMLElement | null = el
  while (n && n !== root) {
    x += n.offsetLeft
    y += n.offsetTop
    n = n.offsetParent as HTMLElement | null
  }
  return { x, y, w: el.offsetWidth, h: el.offsetHeight }
}

/* ---------------------------------------------------------------- peças visuais */

function Card({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        'rounded-[24px] bg-white text-[#1b1530] shadow-[0_30px_60px_-20px_rgb(10_5_40/0.6),0_10px_24px_-12px_rgb(10_5_40/0.35)]',
        className,
      )}
    >
      {children}
    </div>
  )
}

/** Etiqueta de vidro fosco sobre o fundo escuro. */
function Chip({ icon: I, children, className }: { icon: LucideIcon; children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-2 rounded-full bg-white/12 px-4 py-2 text-[17px] font-medium text-white ring-1 ring-white/20 backdrop-blur-md',
        className,
      )}
    >
      <I className="size-[18px] shrink-0" aria-hidden="true" />
      {children}
    </span>
  )
}

/**
 * Uma "tomada" da cena. A atual aparece (opacidade, escala 1.04→1, desfoque 6px→0, 500ms);
 * a que sai some (escala 0.96, ou voa para cima com `fly`, 450ms); as próximas esperam ampliadas.
 */
function Shot({ at, cur, fly, children }: { at: number; cur: number; fly?: boolean; children: ReactNode }) {
  const st = at === cur ? 0 : at < cur ? 1 : -1
  const d = st === 0 ? 500 : 450
  return (
    <div
      className="absolute inset-0 flex flex-col items-center justify-center"
      style={{
        opacity: st === 0 ? 1 : 0,
        transform: st === 0 ? 'none' : st === 1 ? (fly ? 'translateY(-90px) scale(.9)' : 'scale(.96)') : 'scale(1.04)',
        filter: st === 0 ? 'blur(0px)' : 'blur(6px)',
        transition: `opacity ${d}ms ease, transform ${d}ms ${EASE}, filter ${d}ms ease`,
      }}
    >
      {children}
    </div>
  )
}

/**
 * Cursor de mouse compartilhado: seta branca com contorno azul-marinho. Desliza até `to`
 * (ponto `at` dentro do elemento, em frações) e, a cada novo `tap`, aperta e solta um anel violeta.
 */
function Cursor({
  root,
  to,
  at = [0.55, 0.6],
  tap = 0,
  show,
}: {
  root: RefObject<HTMLDivElement | null>
  to: RefObject<HTMLElement | null> | null
  at?: [number, number]
  tap?: number
  show: boolean
}) {
  const [p, setP] = useState({ x: 600, y: 600 })
  const [ax, ay] = at
  useLayoutEffect(() => {
    const measure = () => {
      const r = root.current
      const el = to?.current
      if (!r || !el) return setP({ x: 600, y: 600 })
      const b = boxIn(el, r)
      setP({ x: b.x + b.w * ax, y: b.y + b.h * ay })
    }
    measure()
    document.fonts?.ready.then(measure)
  }, [root, to, ax, ay])
  return (
    <div
      className="pointer-events-none absolute top-0 left-0 z-30"
      style={{
        transform: `translate(${p.x}px, ${p.y}px)`,
        opacity: show ? 1 : 0,
        transition: `transform 750ms ${EASE}, opacity 300ms ease`,
      }}
    >
      {tap > 0 && (
        <span
          key={tap}
          className="absolute top-0 left-0 size-16 animate-[cos-ripple_.6s_ease-out_forwards] rounded-full border-[3px] border-[oklch(0.55_0.24_295)] bg-[oklch(0.55_0.24_295/0.3)]"
        />
      )}
      <svg
        key={`c${tap}`}
        width="36"
        height="45"
        viewBox="0 0 24 30"
        className={cn('-translate-x-[4.5px] -translate-y-[3px] drop-shadow-[0_6px_10px_rgb(10_5_40/0.45)]', tap > 0 && 'animate-[cos-press_.26s_ease-out]')}
        style={{ transformOrigin: '4.5px 3px' }}
      >
        <path
          d="M3 2 L3 24.5 L8.6 19.3 L12.4 28 L16.4 26.3 L12.7 17.8 L20.4 17.8 Z"
          fill="#fff"
          stroke="#1b1530"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  )
}

/* ---------------------------------------------------------------- 1 · interação */

const OPTS = [
  { t: 'Perguntas sem expor', end: 48 },
  { t: 'Mural da turma', end: 22 },
  { t: 'Modo acessível', end: 30 },
]
const D_INTERACAO = [900, 800, 450, 750, 650, 1700, 1700]
function SceneInteracao({ run }: { run: boolean }) {
  // 0 entra · 1 vai à opção · 2 toca · 3 marcada · 4 projetor · 5 barras e contagem · 6 segura
  const s = useLoop(D_INTERACAO, run)
  const root = useRef<HTMLDivElement>(null)
  const opt = useRef<HTMLLIElement>(null)
  const t = useTween(run && s === 5, 1500)
  const prog = s < 5 ? 0 : s === 5 && run ? easeOut(t) : 1
  const picked = s >= 2
  return (
    <div ref={root} className="relative h-full">
      <Shot at={0} cur={s >= 4 ? 1 : 0}>
        <Chip icon={Smartphone}>No celular de quem assiste</Chip>
        <Card className="mt-5 w-[480px] p-7">
          <p className="text-[16px] font-semibold tracking-[0.08em] text-[oklch(0.45_0.22_295)] uppercase">Enquete ao vivo</p>
          <p className="mt-2 text-[27px] leading-[1.15] font-semibold tracking-[-0.02em]">Qual recurso você quer ver primeiro?</p>
          <ul className="mt-5 grid gap-3">
            {OPTS.map((o, k) => {
              const on = k === 0 && picked
              return (
                <li
                  key={o.t}
                  ref={k === 0 ? opt : undefined}
                  className={cn(
                    'flex h-14 items-center gap-3 rounded-2xl px-5 text-[20px] font-medium transition-[background-color,color,transform] duration-300',
                    on ? 'bg-[oklch(0.55_0.24_295)] text-white' : 'bg-[#f5f3fb] ring-1 ring-[#e6e1f3]',
                    k === 0 && s === 2 && 'scale-[.97]',
                  )}
                >
                  <span
                    className={cn(
                      'grid size-6 shrink-0 place-items-center rounded-full border-2 transition-colors duration-300',
                      on ? 'border-white bg-white text-[oklch(0.5_0.24_295)]' : 'border-[#b9b2d1]',
                    )}
                  >
                    {on && <Check className="size-4" strokeWidth={3} aria-hidden="true" />}
                  </span>
                  {o.t}
                </li>
              )
            })}
          </ul>
        </Card>
      </Shot>
      <Shot at={1} cur={s >= 4 ? 1 : 0}>
        <Chip icon={Presentation}>No projetor</Chip>
        <Card className="mt-4 w-[480px] px-7 py-6">
          <p className="text-[16px] font-semibold tracking-[0.08em] text-[oklch(0.45_0.22_295)] uppercase">Enquete ao vivo</p>
          <p className="mt-2 text-[27px] leading-[1.15] font-semibold tracking-[-0.02em]">Qual recurso você quer ver primeiro?</p>
          <ul className="mt-4 grid gap-3">
            {OPTS.map((o, k) => (
              <li key={o.t}>
                <p className="flex items-center justify-between text-[20px] font-medium">
                  <span className="flex items-center gap-2">
                    {o.t}
                    {k === 0 && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-[oklch(0.95_0.04_295)] px-2 py-0.5 text-[16px] font-semibold text-[oklch(0.42_0.22_295)]">
                        <Check className="size-4" strokeWidth={3} aria-hidden="true" /> seu voto
                      </span>
                    )}
                  </span>
                  <span className="text-[oklch(0.45_0.22_295)] tabular-nums">{Math.round(o.end * prog)}%</span>
                </p>
                <div className="mt-2 h-4 overflow-hidden rounded-full bg-[#efecf8]">
                  <div
                    className="h-full origin-left rounded-full"
                    style={{
                      background: k === 0 ? VIOLET : 'oklch(0.75 0.12 295)',
                      transform: `scaleX(${s >= 5 ? o.end / 100 : 0})`,
                      transition: `transform 1100ms ${EASE} ${k * 180}ms`,
                    }}
                  />
                </div>
              </li>
            ))}
          </ul>
        </Card>
        <Chip icon={Users} className="mt-3 tabular-nums">
          {Math.round(24 * prog)} de 24 · sem nomes
        </Chip>
      </Shot>
      <Cursor root={root} to={s >= 1 && s <= 3 ? opt : null} at={[0.8, 0.95]} tap={s >= 2 ? 1 : 0} show={run && s <= 3} />
    </div>
  )
}

/* ---------------------------------------------------------------- 2 · feedback */

const D_FEEDBACK = [1000, 450, 650, 600, 750, 800, 2400]
function SceneFeedback({ run }: { run: boolean }) {
  // 0 vai ao botão · 1 toque · 2 afasta · 3 outro toque · 4 modo apresentador · 5 conta 1 · 6 conta 2
  const s = useLoop(D_FEEDBACK, run)
  const root = useRef<HTMLDivElement>(null)
  const pill = useRef<HTMLDivElement>(null)
  const count = s >= 6 ? 2 : s >= 5 ? 1 : 0
  const press = s === 1 || s === 3
  const tap = s >= 3 ? 2 : s >= 1 ? 1 : 0
  return (
    <div ref={root} className="relative h-full">
      <Shot at={0} cur={s >= 4 ? 1 : 0}>
        <Chip icon={Smartphone}>No celular de quem assiste</Chip>
        <Card className="mt-5 w-[460px] p-7">
          <p className="text-[16px] font-semibold tracking-[0.08em] text-[oklch(0.45_0.22_295)] uppercase">Física · slide 6</p>
          <p className="mt-2 text-[27px] leading-[1.15] font-semibold tracking-[-0.02em]">Como está o ritmo?</p>
          <div className="relative mt-6">
            <div
              ref={pill}
              key={`p${tap}`}
              className={cn(
                'flex h-16 items-center justify-center gap-3 rounded-full bg-[oklch(0.55_0.24_295)] text-[22px] font-semibold text-white shadow-[0_8px_20px_-8px_oklch(0.45_0.24_295/0.7)] transition-shadow duration-200',
                tap > 0 && 'shadow-[inset_0_0_0_3px_oklch(0.38_0.22_295),0_8px_20px_-8px_oklch(0.45_0.24_295/0.7)]',
                press && run && 'animate-[cos-btn-press_.32s_ease-out]',
              )}
            >
              <Hand className="size-6" aria-hidden="true" /> Explicar mais devagar
            </div>
            {tap > 0 && run && (
              <span
                key={tap}
                className="absolute -top-4 left-8 animate-[cos-sticker_1.1s_ease-out_.15s_forwards] rounded-full bg-[oklch(0.55_0.24_295)] px-3 py-1 text-[17px] font-bold text-white opacity-0 shadow-md ring-2 ring-white"
              >
                +1
              </span>
            )}
          </div>
          <div className="mt-3 flex h-14 items-center justify-center rounded-full text-[19px] font-medium text-[#5d5875] ring-1 ring-[#e6e1f3]">Tudo certo</div>
        </Card>
      </Shot>
      <Shot at={1} cur={s >= 4 ? 1 : 0}>
        <Chip icon={Monitor}>No modo apresentador · só você vê</Chip>
        <Card className="mt-5 w-[460px] p-7">
          <p className="text-[27px] leading-[1.15] font-semibold tracking-[-0.02em]">Sinais da turma</p>
          <div className="mt-5 flex items-center gap-4">
            <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-[oklch(0.95_0.04_295)] text-[oklch(0.45_0.22_295)]">
              <Hand className="size-7" aria-hidden="true" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-[20px] leading-tight font-semibold">Explicar mais devagar</p>
              <p className="mt-1 text-[17px] text-[#5d5875]">sem nomes · últimos 3 min</p>
            </div>
            <span
              key={count}
              className="w-12 animate-[cos-count_.3s_cubic-bezier(.34,1.56,.64,1)] text-right text-[72px] leading-none font-bold tracking-[-0.04em] text-[oklch(0.5_0.24_295)] tabular-nums"
            >
              {count}
            </span>
          </div>
          <div className="mt-5 flex items-center justify-between border-t border-[#ece8f6] pt-4 text-[18px] text-[#5d5875]">
            <span>Tudo certo</span>
            <span className="font-semibold tabular-nums">14</span>
          </div>
        </Card>
        <Chip
          icon={Hand}
          className={cn('mt-4 text-[17px] transition-[opacity,transform] duration-500', count === 2 ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0')}
        >
          2 pessoas pediram mais devagar
        </Chip>
      </Shot>
      <Cursor
        root={root}
        to={s <= 3 ? pill : null}
        at={s === 2 ? [0.9, 1.35] : [0.85, 0.95]}
        tap={tap}
        show={run && s <= 3}
      />
    </div>
  )
}

/* ---------------------------------------------------------------- 3 · perguntas anônimas */

const Q = 'Pode explicar de novo a diferença?'
const D_ANONIMA = [800, 1600, 800, 450, 800, 650, 2700]
function SceneAnonima({ run }: { run: boolean }) {
  // 0 vai à caixa · 1 digita · 2 vai a "Só o professor" · 3 marca · 4 vai a Enviar · 5 envia · 6 chega ao professor
  const s = useLoop(D_ANONIMA, run)
  const root = useRef<HTMLDivElement>(null)
  const box = useRef<HTMLDivElement>(null)
  const only = useRef<HTMLDivElement>(null)
  const send = useRef<HTMLDivElement>(null)
  const t = useTween(run && s === 1, 1450)
  const typed = s === 0 ? 0 : s === 1 && run ? Math.round(Q.length * t) : Q.length
  const picked = s >= 3
  const sent = s >= 5
  const target = s <= 1 ? box : s <= 3 ? only : send
  return (
    <div ref={root} className="relative h-full">
      <Shot at={0} cur={s >= 6 ? 1 : 0} fly>
        <Chip icon={Smartphone}>No celular de quem assiste</Chip>
        <Card className="mt-5 w-[480px] p-7">
          <p className="text-[17px] font-semibold text-[#5d5875]">Sua pergunta</p>
          <div ref={box} className="mt-2 flex h-[68px] items-center overflow-hidden rounded-2xl bg-[#f6f4fc] px-5 text-[22px] leading-[30px] ring-1 ring-[#e6e1f3]">
            <p className="min-w-0 whitespace-nowrap">
              {Q.slice(0, typed)}
              {s < 5 && <span className="ml-0.5 inline-block h-[24px] w-[2px] translate-y-[4px] animate-[cos-caret_1s_steps(1)_infinite] bg-[oklch(0.55_0.24_295)]" />}
            </p>
          </div>
          <p className="mt-5 text-[17px] font-semibold text-[#5d5875]">Quem vê</p>
          <div className="mt-2 grid grid-cols-2 gap-3">
            <div
              ref={only}
              className={cn(
                'flex h-[52px] items-center justify-center gap-2 rounded-xl px-3 text-[18px] font-semibold transition-all duration-300',
                picked ? 'bg-[oklch(0.96_0.03_295)] text-[oklch(0.42_0.22_295)] ring-2 ring-[oklch(0.55_0.24_295)]' : 'ring-1 ring-[#e6e1f3]',
                s === 3 && 'scale-[.97]',
              )}
            >
              <Lock className="size-[18px]" aria-hidden="true" /> Só o professor
            </div>
            <div className="flex h-[52px] items-center justify-center gap-2 rounded-xl px-3 text-[18px] font-medium text-[#5d5875] ring-1 ring-[#e6e1f3]">
              Turma, sem nome
            </div>
          </div>
          <div
            ref={send}
            className={cn(
              'mt-5 flex h-14 items-center justify-center gap-2 rounded-full bg-[oklch(0.5_0.24_295)] text-[20px] font-semibold text-white transition-transform duration-200',
              s === 5 && 'scale-[.97]',
            )}
          >
            {sent && <Check className="size-5" strokeWidth={3} aria-hidden="true" />}
            {sent ? 'Enviada' : 'Enviar'}
          </div>
        </Card>
      </Shot>
      <Shot at={1} cur={s >= 6 ? 1 : 0}>
        <Chip icon={Monitor}>No modo apresentador</Chip>
        <Card className="mt-5 w-[480px] p-7">
          <p className="flex items-center justify-between">
            <span className="text-[17px] font-semibold tracking-[0.08em] text-[#5d5875] uppercase">Perguntas</span>
            <span className="flex items-center gap-2">
              <span className="rounded-full bg-[oklch(0.5_0.24_295)] px-2.5 py-0.5 text-[16px] font-bold tracking-[0.04em] text-white">NOVA</span>
              <span className="flex items-center gap-1.5 rounded-full bg-[oklch(0.95_0.04_295)] px-2.5 py-0.5 text-[16px] font-semibold text-[oklch(0.42_0.22_295)]">
                <Lock className="size-4" aria-hidden="true" /> Só você vê
              </span>
            </span>
          </p>
          <p className="mt-4 text-[22px] leading-[1.3] font-semibold tracking-[-0.01em]">“{Q}”</p>
          <p className="mt-2 text-[17px] text-[#5d5875]">Anônima · agora</p>
          <div className="mt-5 grid grid-cols-2 gap-3 text-[18px] font-semibold">
            <span className="flex h-[52px] items-center justify-center rounded-full bg-[oklch(0.5_0.24_295)] text-white">Responder</span>
            <span className="flex h-[52px] items-center justify-center rounded-full bg-white text-[#1b1530] ring-1 ring-[#e6e1f3]">Projetar</span>
          </div>
        </Card>
        <Chip icon={EyeOff} className="mt-4">
          A turma e o projetor não veem
        </Chip>
      </Shot>
      <Cursor
        root={root}
        to={s <= 5 ? target : null}
        at={s <= 1 ? [0.88, 0.95] : [0.85, 0.95]}
        tap={s >= 5 ? 2 : s >= 3 ? 1 : 0}
        show={run && s <= 5}
      />
    </div>
  )
}

/* ---------------------------------------------------------------- 4 · leitor de tela */

// passo → alvo do foco (0 título, 1 texto, 2 lista, 3 imagem, 4 botão) e o que é lido
const READ = [
  { at: 1, kind: 'Texto', text: 'O slide vira texto com títulos.' },
  { at: 2, kind: 'Lista, 3 itens', text: 'Leitor de tela, Baixa visão, Modo calmo' },
  { at: 3, kind: 'Imagem', text: 'Turma em roda, cada um com o celular' },
  { at: 4, kind: 'Botão', text: 'Explicar mais devagar' },
  { at: 4, kind: 'Baixa visão · 200%', text: 'Ampliado e lido em voz alta', zoom: true },
  { at: 0, kind: 'Título nível 2', text: 'Uma aula para todos' },
]
const D_LEITOR = [1500, 1700, 1600, 1300, 1900, 1700]
type Box = { x: number; y: number; w: number; h: number }
function SceneLeitor({ run }: { run: boolean }) {
  const s = useLoop(D_LEITOR, run)
  const inner = useRef<HTMLDivElement>(null)
  const rH = useRef<HTMLParagraphElement>(null)
  const rT = useRef<HTMLParagraphElement>(null)
  const rL = useRef<HTMLUListElement>(null)
  const rI = useRef<HTMLDivElement>(null)
  const rB = useRef<HTMLSpanElement>(null)
  const [boxes, setBoxes] = useState<Box[]>([])
  useLayoutEffect(() => {
    const measure = () => {
      const c = inner.current
      if (!c) return
      setBoxes([rH, rT, rL, rI, rB].map((r: RefObject<HTMLElement | null>) => (r.current ? boxIn(r.current, c) : { x: 0, y: 0, w: 0, h: 0 })))
    }
    measure()
    document.fonts?.ready.then(measure)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  const cur = READ[s]
  const b = boxes[cur.at]
  const btn = boxes[4]
  const pad = 9
  // Zoom de baixa visão: amplia 1.1 mantendo o bloco de texto (título → botão) centrado na moldura de 270px.
  const Z = 1.1
  const top = boxes[0] ? boxes[0].y - pad : 0
  const bottom = btn ? btn.y + btn.h + pad : 270
  const zoomTo = btn ? `translate(${btn.x * (1 - Z)}px, ${135 - ((top + bottom) / 2) * Z}px) scale(${Z})` : `scale(${Z})`
  return (
    <div className="relative flex h-full flex-col items-center justify-center">
      {/* Moldura fixa 16:9: o zoom acontece dentro dela, sem sair do slide. */}
      <div className="relative h-[270px] w-[480px] overflow-hidden rounded-[24px] bg-white text-[#1b1530] shadow-[0_30px_60px_-20px_rgb(10_5_40/0.6),0_10px_24px_-12px_rgb(10_5_40/0.35)]">
        <div
          ref={inner}
          className="relative flex h-full items-center gap-4 px-6 py-5"
          style={{
            transform: cur.zoom ? zoomTo : 'none',
            transformOrigin: '0 0',
            transition: `transform 800ms ${EASE}`,
          }}
        >
          <div className="min-w-0 flex-1">
            <p ref={rH} className="w-fit text-[30px] leading-[1.15] font-semibold tracking-[-0.025em]">
              Uma aula para todos
            </p>
            <p ref={rT} className="mt-3 w-fit text-[19px] leading-[1.3] text-[#4a4560]">
              O slide vira texto com títulos.
            </p>
            <ul ref={rL} className="mt-4 grid w-fit text-[19px] leading-[1.35] text-[#1b1530]">
              {['Leitor de tela', 'Baixa visão', 'Modo calmo'].map((x) => (
                <li key={x} className="flex items-center gap-2.5">
                  <span className="size-2 rounded-full bg-[oklch(0.55_0.24_295)]" /> {x}
                </li>
              ))}
            </ul>
            <span ref={rB} className="mt-[18px] inline-flex h-10 items-center gap-2 rounded-full bg-[oklch(0.5_0.24_295)] px-4 text-[17px] font-semibold text-white">
              <Hand className="size-[18px]" aria-hidden="true" /> Explicar mais devagar
            </span>
          </div>
          <div
            ref={rI}
            className="relative grid size-[132px] shrink-0 place-items-center overflow-hidden rounded-[20px] bg-[linear-gradient(145deg,oklch(0.72_0.16_300)_0%,oklch(0.55_0.24_295)_55%,oklch(0.38_0.2_285)_100%)]"
          >
            <span className="absolute -top-6 -right-6 size-24 rounded-full bg-white/15" />
            <span className="absolute -bottom-8 -left-4 size-20 rounded-full bg-white/10" />
            <Users className="relative size-14 text-white" strokeWidth={1.6} aria-hidden="true" />
          </div>
          {b && (
            <span
              className="pointer-events-none absolute top-0 left-0 rounded-[12px] border-[3px] border-[oklch(0.55_0.24_295)] shadow-[0_0_0_4px_oklch(0.55_0.24_295/0.15)]"
              style={{
                transform: `translate(${b.x - pad}px, ${b.y - pad}px)`,
                width: b.w + pad * 2,
                height: b.h + pad * 2,
                transition: `transform 450ms ${EASE}, width 450ms ${EASE}, height 450ms ${EASE}`,
              }}
            />
          )}
        </div>
      </div>
      <div className="relative z-10 mt-6 flex w-[480px] items-center gap-4 rounded-2xl bg-white/14 px-5 py-3.5 ring-1 ring-white/20 backdrop-blur-md">
        <span className="flex size-12 shrink-0 items-center justify-center gap-[3px] rounded-full bg-[oklch(0.55_0.24_295)]">
          {[0, 1, 2, 3, 4].map((k) => (
            <i
              key={k}
              className={cn('block h-5 w-[3px] rounded-full bg-white', run ? 'animate-[cos-wave_.9s_ease-in-out_infinite]' : 'scale-y-[.6]')}
              style={{ animationDelay: `${k * 0.12}s` }}
            />
          ))}
        </span>
        <p key={s} className="min-w-0 animate-[cos-fade_.3s_ease-out]">
          <span className="block text-[16px] font-semibold tracking-[0.1em] text-[oklch(0.87_0.08_295)] uppercase">{cur.kind}</span>
          <span className="mt-0.5 block text-[19px] leading-snug text-white">{cur.text}</span>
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
    label: 'Animação: no celular, quem assiste toca em “Perguntas sem expor”; no projetor, as barras da enquete crescem até 24 de 24 respostas, sem nomes.',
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
    label: 'Animação: no celular, quem assiste toca em “Explicar mais devagar”; no modo apresentador, só você vê o contador subir para 1 e depois 2, sem nomes.',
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
    label: 'Animação: o foco do leitor de tela passa pelo texto, pela lista, pela imagem (com sua descrição) e pelo botão do slide, que depois é ampliado para baixa visão, e a legenda mostra o que é lido em voz alta.',
  },
]

/**
 * A cena é desenhada em 560×520 e encolhe para caber no cartão. Abaixo de 480px o palco
 * fica com 520 de largura (os cartões têm até 480), para a escala não cair tanto no celular.
 */
export function useFit(ref: RefObject<HTMLDivElement | null>) {
  const [fit, setFit] = useState({ k: 1, w: 560 })
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const ro = new ResizeObserver(([e]) => {
      const cw = e.contentRect.width
      const w = cw < 480 ? 520 : 560
      setFit({ k: Math.min(1, cw / w), w })
    })
    ro.observe(el)
    return () => ro.disconnect()
  }, [ref])
  return fit
}

function FeatureRow({ r, flip, paused, reduce }: { r: Row; flip: boolean; paused: boolean; reduce: boolean }) {
  const [ref, inView] = useInView<HTMLDivElement>()
  const { k, w } = useFit(ref)
  const Scene = r.scene
  return (
    <article id={r.id} className={cn('grid scroll-mt-24 items-center gap-10 lg:gap-16', flip ? 'lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]' : 'lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]')}>
      <div
        ref={ref}
        role="img"
        aria-label={r.label}
        className={cn(
          'relative isolate overflow-hidden rounded-[28px] bg-[linear-gradient(180deg,oklch(0.24_0.08_280)_0%,oklch(0.36_0.16_290)_70%,oklch(0.45_0.2_295)_100%)] shadow-[0_40px_80px_-30px_rgb(20_15_60/0.6)]',
          flip && 'lg:order-2',
        )}
      >
        <div style={{ height: 520 * k }}>
          <div aria-hidden="true" className="absolute top-0 left-1/2 h-[520px] origin-top" style={{ width: w, transform: `translateX(-50%) scale(${k})` }}>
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
  // a mesma pausa do botão do topo (uma só para a página)
  const { still: paused, toggle } = useStill()
  return (
    <div>
      {!reduce && (
        <div className="mb-8 flex justify-end">
          <button
            type="button"
            onClick={toggle}
            aria-pressed={paused}
            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-4 text-[14px] font-semibold text-[#1b1530] ring-1 ring-[#e6e1f3] hover:bg-[#f7f5fe]"
          >
            {paused ? <Play className="size-4" aria-hidden="true" /> : <Pause className="size-4" aria-hidden="true" />}
            Pausar animações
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
