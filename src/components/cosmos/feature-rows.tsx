import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode, type RefObject } from 'react'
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
import { useMsgs } from '@/i18n'
import { EASE, VIOLET, easeOut, useInView, useLoop, useTween } from './anim'
import { useStill } from './still'

/*
 * Recursos no estilo da Gamma: linhas alternadas com um cartão animado (como um GIF em loop,
 * mas desenhado em código: nítido, leve e acessível) e o texto ao lado.
 * Cada cena conta uma história curta em "tomadas" (Shot) que se trocam com fade, escala e desfoque,
 * com um cursor que se move e clica. A linha do tempo é uma lista de passos (useLoop) que só roda
 * quando o cartão está na tela. "Pausar animações" vale para todas; com movimento reduzido (ou
 * pausada) a cena mostra o último passo, parado e sem cursor.
 */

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
    // a fonte pode terminar de carregar depois; ignora se o alvo já mudou
    let live = true
    document.fonts?.ready.then(() => live && measure())
    return () => {
      live = false
    }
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

// porcentagem final de cada opção (o texto vem de SCENE_INTERACAO.opts, na mesma ordem)
/** Cada cena recebe se está rodando e o passo atual do loop (o passo vem da linha, que desenha a barra de progresso). */
type SceneProps = { run: boolean; s: number }

const OPTS = [{ end: 48 }, { end: 22 }, { end: 30 }]
const SCENE_INTERACAO = {
  pt: {
    phone: 'No celular de quem assiste',
    live: 'Enquete ao vivo',
    q: 'Qual recurso você quer ver primeiro?',
    opts: ['Perguntas sem expor', 'Mural da turma', 'Modo acessível'],
    projector: 'No projetor',
    yourVote: 'seu voto',
    count: (n: number) => `${n} de 24 · sem nomes`,
  },
  en: {
    phone: 'On the audience’s phone',
    live: 'Live poll',
    q: 'Which feature do you want to see first?',
    opts: ['Questions, no exposure', 'Class board', 'Accessible mode'],
    projector: 'On the projector',
    yourVote: 'your vote',
    count: (n: number) => `${n} of 24 · no names`,
  },
  es: {
    phone: 'En el celular del público',
    live: 'Encuesta en vivo',
    q: '¿Qué función quieres ver primero?',
    opts: ['Preguntas sin exponerse', 'Mural de la clase', 'Modo accesible'],
    projector: 'En el proyector',
    yourVote: 'tu voto',
    count: (n: number) => `${n} de 24 · sin nombres`,
  },
}
const D_INTERACAO = [900, 800, 450, 750, 650, 1700, 1700]
function SceneInteracao({ run, s }: SceneProps) {
  // 0 entra · 1 vai à opção · 2 toca · 3 marcada · 4 projetor · 5 barras e contagem · 6 segura
  const m = useMsgs(SCENE_INTERACAO)
  const root = useRef<HTMLDivElement>(null)
  const opt = useRef<HTMLLIElement>(null)
  const t = useTween(run && s === 5, 1500, 24)
  const prog = s < 5 ? 0 : s === 5 && run ? easeOut(t) : 1
  const picked = s >= 2
  return (
    <div ref={root} className="relative h-full">
      <Shot at={0} cur={s >= 4 ? 1 : 0}>
        <Chip icon={Smartphone}>{m.phone}</Chip>
        <Card className="mt-5 w-[480px] p-7">
          <p className="text-[16px] font-semibold tracking-[0.08em] text-[oklch(0.45_0.22_295)] uppercase">{m.live}</p>
          <p className="mt-2 text-[27px] leading-[1.15] font-semibold tracking-[-0.02em]">{m.q}</p>
          <ul className="mt-5 grid gap-3">
            {OPTS.map((_, k) => {
              const on = k === 0 && picked
              return (
                <li
                  key={k}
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
                  {m.opts[k]}
                </li>
              )
            })}
          </ul>
        </Card>
      </Shot>
      <Shot at={1} cur={s >= 4 ? 1 : 0}>
        <Chip icon={Presentation}>{m.projector}</Chip>
        <Card className="mt-4 w-[480px] px-7 py-6">
          <p className="text-[16px] font-semibold tracking-[0.08em] text-[oklch(0.45_0.22_295)] uppercase">{m.live}</p>
          <p className="mt-2 text-[27px] leading-[1.15] font-semibold tracking-[-0.02em]">{m.q}</p>
          <ul className="mt-4 grid gap-3">
            {OPTS.map((o, k) => (
              <li key={k}>
                <p className="flex items-center justify-between text-[20px] font-medium">
                  <span className="flex items-center gap-2">
                    {m.opts[k]}
                    {k === 0 && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-[oklch(0.95_0.04_295)] px-2 py-0.5 text-[16px] font-semibold text-[oklch(0.42_0.22_295)]">
                        <Check className="size-4" strokeWidth={3} aria-hidden="true" /> {m.yourVote}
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
          {m.count(Math.round(24 * prog))}
        </Chip>
      </Shot>
      <Cursor root={root} to={s >= 1 && s <= 3 ? opt : null} at={[0.8, 0.95]} tap={s >= 2 ? 1 : 0} show={run && s <= 3} />
    </div>
  )
}

/* ---------------------------------------------------------------- 2 · feedback */

const SCENE_FEEDBACK = {
  pt: {
    phone: 'No celular de quem assiste',
    slide: 'Física · slide 6',
    q: 'Como está o ritmo?',
    slower: 'Explicar mais devagar',
    ok: 'Tudo certo',
    presenter: 'No modo apresentador · só você vê',
    signals: 'Sinais da turma',
    meta: 'sem nomes · últimos 3 min',
    asked: '2 pessoas pediram mais devagar',
  },
  en: {
    phone: 'On the audience’s phone',
    slide: 'Physics · slide 6',
    q: 'How’s the pace?',
    slower: 'Explain more slowly',
    ok: 'All good',
    presenter: 'In presenter view · only you see it',
    signals: 'Class signals',
    meta: 'no names · last 3 min',
    asked: '2 people asked to slow down',
  },
  es: {
    phone: 'En el celular del público',
    slide: 'Física · diapositiva 6',
    q: '¿Qué tal el ritmo?',
    slower: 'Explicar más despacio',
    ok: 'Todo bien',
    presenter: 'Vista del presentador · solo tú lo ves',
    signals: 'Señales de la clase',
    meta: 'sin nombres · últimos 3 min',
    asked: '2 personas pidieron ir más despacio',
  },
}
const D_FEEDBACK = [1000, 450, 650, 600, 750, 800, 2400]
function SceneFeedback({ run, s }: SceneProps) {
  // 0 vai ao botão · 1 toque · 2 afasta · 3 outro toque · 4 modo apresentador · 5 conta 1 · 6 conta 2
  const m = useMsgs(SCENE_FEEDBACK)
  const root = useRef<HTMLDivElement>(null)
  const pill = useRef<HTMLDivElement>(null)
  const count = s >= 6 ? 2 : s >= 5 ? 1 : 0
  const press = s === 1 || s === 3
  const tap = s >= 3 ? 2 : s >= 1 ? 1 : 0
  return (
    <div ref={root} className="relative h-full">
      <Shot at={0} cur={s >= 4 ? 1 : 0}>
        <Chip icon={Smartphone}>{m.phone}</Chip>
        <Card className="mt-5 w-[460px] p-7">
          <p className="text-[16px] font-semibold tracking-[0.08em] text-[oklch(0.45_0.22_295)] uppercase">{m.slide}</p>
          <p className="mt-2 text-[27px] leading-[1.15] font-semibold tracking-[-0.02em]">{m.q}</p>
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
              <Hand className="size-6" aria-hidden="true" /> {m.slower}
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
          <div className="mt-3 flex h-14 items-center justify-center rounded-full text-[19px] font-medium text-[#5d5875] ring-1 ring-[#e6e1f3]">{m.ok}</div>
        </Card>
      </Shot>
      <Shot at={1} cur={s >= 4 ? 1 : 0}>
        <Chip icon={Monitor}>{m.presenter}</Chip>
        <Card className="mt-5 w-[460px] p-7">
          <p className="text-[27px] leading-[1.15] font-semibold tracking-[-0.02em]">{m.signals}</p>
          <div className="mt-5 flex items-center gap-4">
            <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-[oklch(0.95_0.04_295)] text-[oklch(0.45_0.22_295)]">
              <Hand className="size-7" aria-hidden="true" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-[20px] leading-tight font-semibold">{m.slower}</p>
              <p className="mt-1 text-[17px] text-[#5d5875]">{m.meta}</p>
            </div>
            <span
              key={count}
              className="w-12 animate-[cos-count_.3s_cubic-bezier(.34,1.56,.64,1)] text-right text-[72px] leading-none font-bold tracking-[-0.04em] text-[oklch(0.5_0.24_295)] tabular-nums"
            >
              {count}
            </span>
          </div>
          <div className="mt-5 flex items-center justify-between border-t border-[#ece8f6] pt-4 text-[18px] text-[#5d5875]">
            <span>{m.ok}</span>
            <span className="font-semibold tabular-nums">14</span>
          </div>
        </Card>
        <Chip
          icon={Hand}
          className={cn('mt-4 text-[17px] transition-[opacity,transform] duration-500', count === 2 ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0')}
        >
          {m.asked}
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

// a pergunta digitada: o comprimento (Q.length) define o tempo de digitação; mantenha perto do português
const SCENE_ANONIMA = {
  pt: {
    q: 'Pode explicar de novo a diferença?',
    phone: 'No celular de quem assiste',
    yourQ: 'Sua pergunta',
    who: 'Quem vê',
    only: 'Só o professor',
    classNoName: 'Turma, sem nome',
    send: 'Enviar',
    sent: 'Enviada',
    presenter: 'No modo apresentador',
    questions: 'Perguntas',
    isNew: 'NOVA',
    onlyYou: 'Só você vê',
    meta: 'Anônima · agora',
    reply: 'Responder',
    project: 'Projetar',
    hidden: 'A turma e o projetor não veem',
  },
  en: {
    q: 'Can you re-explain the difference?',
    phone: 'On the audience’s phone',
    yourQ: 'Your question',
    who: 'Who sees it',
    only: 'Only the teacher',
    classNoName: 'Class, no name',
    send: 'Send',
    sent: 'Sent',
    presenter: 'In presenter view',
    questions: 'Questions',
    isNew: 'NEW',
    onlyYou: 'Only you see it',
    meta: 'Anonymous · just now',
    reply: 'Reply',
    project: 'Project',
    hidden: 'The class and projector can’t see it',
  },
  es: {
    q: '¿Explicas otra vez la diferencia?',
    phone: 'En el celular del público',
    yourQ: 'Tu pregunta',
    who: 'Quién la ve',
    only: 'Solo el docente',
    classNoName: 'Clase, sin nombre',
    send: 'Enviar',
    sent: 'Enviada',
    presenter: 'En la vista del presentador',
    questions: 'Preguntas',
    isNew: 'NUEVA',
    onlyYou: 'Solo tú la ves',
    meta: 'Anónima · ahora',
    reply: 'Responder',
    project: 'Proyectar',
    hidden: 'Ni la clase ni el proyector la ven',
  },
}
const D_ANONIMA = [800, 1600, 800, 450, 800, 650, 2700]
function SceneAnonima({ run, s }: SceneProps) {
  // 0 vai à caixa · 1 digita · 2 vai a "Só o professor" · 3 marca · 4 vai a Enviar · 5 envia · 6 chega ao professor
  const m = useMsgs(SCENE_ANONIMA)
  const Q = m.q
  const root = useRef<HTMLDivElement>(null)
  const box = useRef<HTMLDivElement>(null)
  const only = useRef<HTMLDivElement>(null)
  const send = useRef<HTMLDivElement>(null)
  const t = useTween(run && s === 1, 1450, Q.length)
  const typed = s === 0 ? 0 : s === 1 && run ? Math.round(Q.length * t) : Q.length
  const picked = s >= 3
  const sent = s >= 5
  const target = s <= 1 ? box : s <= 3 ? only : send
  return (
    <div ref={root} className="relative h-full">
      <Shot at={0} cur={s >= 6 ? 1 : 0} fly>
        <Chip icon={Smartphone}>{m.phone}</Chip>
        <Card className="mt-5 w-[480px] p-7">
          <p className="text-[17px] font-semibold text-[#5d5875]">{m.yourQ}</p>
          <div ref={box} className="mt-2 flex h-[68px] items-center overflow-hidden rounded-2xl bg-[#f6f4fc] px-5 text-[22px] leading-[30px] ring-1 ring-[#e6e1f3]">
            <p className="min-w-0 whitespace-nowrap">
              {Q.slice(0, typed)}
              {s < 5 && <span className="ml-0.5 inline-block h-[24px] w-[2px] translate-y-[4px] animate-[cos-caret_1s_steps(1)_infinite] bg-[oklch(0.55_0.24_295)]" />}
            </p>
          </div>
          <p className="mt-5 text-[17px] font-semibold text-[#5d5875]">{m.who}</p>
          <div className="mt-2 grid grid-cols-2 gap-3">
            <div
              ref={only}
              className={cn(
                'flex h-[52px] items-center justify-center gap-2 rounded-xl px-3 text-[18px] font-semibold transition-all duration-300',
                picked ? 'bg-[oklch(0.96_0.03_295)] text-[oklch(0.42_0.22_295)] ring-2 ring-[oklch(0.55_0.24_295)]' : 'ring-1 ring-[#e6e1f3]',
                s === 3 && 'scale-[.97]',
              )}
            >
              <Lock className="size-[18px]" aria-hidden="true" /> {m.only}
            </div>
            <div className="flex h-[52px] items-center justify-center gap-2 rounded-xl px-3 text-[18px] font-medium text-[#5d5875] ring-1 ring-[#e6e1f3]">
              {m.classNoName}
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
            {sent ? m.sent : m.send}
          </div>
        </Card>
      </Shot>
      <Shot at={1} cur={s >= 6 ? 1 : 0}>
        <Chip icon={Monitor}>{m.presenter}</Chip>
        <Card className="mt-5 w-[480px] p-7">
          <p className="flex items-center justify-between">
            <span className="text-[17px] font-semibold tracking-[0.08em] text-[#5d5875] uppercase">{m.questions}</span>
            <span className="flex items-center gap-2">
              <span className="rounded-full bg-[oklch(0.5_0.24_295)] px-2.5 py-0.5 text-[16px] font-bold tracking-[0.04em] text-white">{m.isNew}</span>
              <span className="flex items-center gap-1.5 rounded-full bg-[oklch(0.95_0.04_295)] px-2.5 py-0.5 text-[16px] font-semibold text-[oklch(0.42_0.22_295)]">
                <Lock className="size-4" aria-hidden="true" /> {m.onlyYou}
              </span>
            </span>
          </p>
          <p className="mt-4 text-[22px] leading-[1.3] font-semibold tracking-[-0.01em]">“{Q}”</p>
          <p className="mt-2 text-[17px] text-[#5d5875]">{m.meta}</p>
          <div className="mt-5 grid grid-cols-2 gap-3 text-[18px] font-semibold">
            <span className="flex h-[52px] items-center justify-center rounded-full bg-[oklch(0.5_0.24_295)] text-white">{m.reply}</span>
            <span className="flex h-[52px] items-center justify-center rounded-full bg-white text-[#1b1530] ring-1 ring-[#e6e1f3]">{m.project}</span>
          </div>
        </Card>
        <Chip icon={EyeOff} className="mt-4">
          {m.hidden}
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
const READ = [{ at: 1 }, { at: 2 }, { at: 3 }, { at: 4 }, { at: 4, zoom: true }, { at: 0 }]
// o que é lido em cada passo (mesma ordem de READ)
const SCENE_LEITOR = {
  pt: {
    title: 'Uma aula para todos',
    text: 'O slide vira texto com títulos.',
    list: ['Leitor de tela', 'Baixa visão', 'Modo calmo'],
    btn: 'Explicar mais devagar',
    read: [
      { kind: 'Texto', text: 'O slide vira texto com títulos.' },
      { kind: 'Lista, 3 itens', text: 'Leitor de tela, Baixa visão, Modo calmo' },
      { kind: 'Imagem', text: 'Turma em roda, cada um com o celular' },
      { kind: 'Botão', text: 'Explicar mais devagar' },
      { kind: 'Baixa visão · até 250%', text: 'Ampliado e lido em voz alta' },
      { kind: 'Título nível 2', text: 'Uma aula para todos' },
    ],
  },
  en: {
    title: 'A class for everyone',
    text: 'The slide as text, with headings.',
    list: ['Screen reader', 'Low vision', 'Calm mode'],
    btn: 'Explain more slowly',
    read: [
      { kind: 'Text', text: 'The slide as text, with headings.' },
      { kind: 'List, 3 items', text: 'Screen reader, Low vision, Calm mode' },
      { kind: 'Image', text: 'Class in a circle, each with a phone' },
      { kind: 'Button', text: 'Explain more slowly' },
      { kind: 'Low vision · up to 250%', text: 'Zoomed in and read aloud' },
      { kind: 'Heading level 2', text: 'A class for everyone' },
    ],
  },
  es: {
    title: 'Una clase para todos',
    text: 'La diapositiva, en texto y títulos.',
    list: ['Lector de pantalla', 'Baja visión', 'Modo calmo'],
    btn: 'Explicar más despacio',
    read: [
      { kind: 'Texto', text: 'La diapositiva, en texto y títulos.' },
      { kind: 'Lista, 3 elementos', text: 'Lector de pantalla, Baja visión, Modo calmo' },
      { kind: 'Imagen', text: 'Clase en ronda, cada uno con su celular' },
      { kind: 'Botón', text: 'Explicar más despacio' },
      { kind: 'Baja visión · hasta 250%', text: 'Ampliado y leído en voz alta' },
      { kind: 'Encabezado nivel 2', text: 'Una clase para todos' },
    ],
  },
}
const D_LEITOR = [1500, 1700, 1600, 1300, 1900, 1700]
type Box = { x: number; y: number; w: number; h: number }
function SceneLeitor({ run, s }: SceneProps) {
  const m = useMsgs(SCENE_LEITOR)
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
    let live = true
    document.fonts?.ready.then(() => live && measure())
    return () => {
      live = false
    }
    // mede de novo quando o idioma muda (o texto muda de tamanho)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [m])
  const cur = { ...READ[s], ...m.read[s] }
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
              {m.title}
            </p>
            <p ref={rT} className="mt-3 w-fit text-[19px] leading-[1.3] text-[#4a4560]">
              {m.text}
            </p>
            <ul ref={rL} className="mt-4 grid w-fit text-[19px] leading-[1.35] text-[#1b1530]">
              {m.list.map((x) => (
                <li key={x} className="flex items-center gap-2.5">
                  <span className="size-2 rounded-full bg-[oklch(0.55_0.24_295)]" /> {x}
                </li>
              ))}
            </ul>
            <span ref={rB} className="mt-[18px] inline-flex h-10 items-center gap-2 rounded-full bg-[oklch(0.5_0.24_295)] px-4 text-[17px] font-semibold text-white">
              <Hand className="size-[18px]" aria-hidden="true" /> {m.btn}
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
  scene: (p: SceneProps) => ReactNode
  steps: number[]
  label: string
  cta?: boolean
}

/** O que não muda com o idioma (ícones, cenas, âncora, CTA). O texto vem de ROWS_MSGS, na mesma ordem. */
const ROWS: (Pick<Row, 'id' | 'icon' | 'scene' | 'steps' | 'cta'> & { bullets: LucideIcon[] })[] = [
  { icon: BarChart3, bullets: [Smartphone, BarChart3, EyeOff], scene: SceneInteracao, steps: D_INTERACAO, cta: true },
  { icon: Hand, bullets: [Hand, Smartphone, EyeOff], scene: SceneFeedback, steps: D_FEEDBACK },
  { icon: Lock, bullets: [MessageCircle, Lock, Check], scene: SceneAnonima, steps: D_ANONIMA },
  { id: 'acessibilidade', icon: Accessibility, bullets: [Accessibility, AudioLines, Smartphone], scene: SceneLeitor, steps: D_LEITOR },
]

type RowText = { tag: string; title: string; body: string; bullets: string[]; label: string }

const ROWS_MSGS: { pt: RowText[]; en: RowText[]; es: RowText[] } = {
  pt: [
    {
      tag: 'Interação',
      title: 'A turma toda responde ao mesmo tempo.',
      body: 'Quem assiste entra pelo QR code, sem app e sem login, e responde enquetes, quiz e mural no próprio celular. O projetor mostra só o total da sala.',
      bullets: ['Responde no celular, do lugar', 'Resultado ao vivo no projetor', 'Ninguém vê quem votou em quê'],
      label: 'Animação: no celular, quem assiste toca em “Perguntas sem expor”; no projetor, as barras da enquete crescem até 24 de 24 respostas, sem nomes.',
    },
    {
      tag: 'Feedback',
      title: 'Se alguém se perdeu, você fica sabendo.',
      body: 'Um toque em “Explicar mais devagar” chega ao seu celular como uma contagem, sem nomes. A aula não para e ninguém precisa levantar a mão.',
      bullets: ['Um toque, sem interromper', 'Contagem no modo apresentador e no seu celular', 'O projetor não mostra nada'],
      label: 'Animação: no celular, quem assiste toca em “Explicar mais devagar”; no modo apresentador, só você vê o contador subir para 1 e depois 2, sem nomes.',
    },
    {
      tag: 'Perguntas anônimas',
      title: 'A dúvida chega, mesmo de quem não falaria.',
      body: 'Antes de enviar, a pessoa escolhe quem vê. Com “Só o professor”, a pergunta vai direto para você. Para alunos tímidos, ansiosos ou com TEA, perguntar deixa de ser uma barreira.',
      bullets: ['Pergunta escrita, no próprio ritmo', '“Só o professor” ou a turma, sem nome', 'Você decide o que projetar'],
      label: 'Animação: quem assiste escreve uma pergunta, escolhe “Só o professor” e envia; ela chega como nova no modo apresentador, marcada “Só você vê”.',
    },
    {
      tag: 'Leitor de tela',
      title: 'O mesmo slide, para quem não enxerga a tela.',
      body: 'No modo leitor de tela, o slide vira texto organizado por títulos para VoiceOver, TalkBack e NVDA. Em baixa visão, amplia até 250% com leitura em voz alta.',
      bullets: ['Texto por títulos, navegável', 'Leitura em voz alta e baixa visão', 'Cada pessoa escolhe no celular'],
      label: 'Animação: o foco do leitor de tela passa pelo texto, pela lista, pela imagem (com sua descrição) e pelo botão do slide, que depois é ampliado para baixa visão, e a legenda mostra o que é lido em voz alta.',
    },
  ],
  en: [
    {
      tag: 'Interaction',
      title: 'The whole class answers at once.',
      body: 'The audience joins with a QR code, no app and no login, and answers polls, quizzes and the class board on their own phones. The projector only shows the room’s totals.',
      bullets: ['Answer on your phone, from your seat', 'Live results on the projector', 'No one sees who voted for what'],
      label: 'Animation: on their phone, an audience member taps “Questions, no exposure”; on the projector, the poll bars grow to 24 of 24 answers, with no names.',
    },
    {
      tag: 'Feedback',
      title: 'If someone gets lost, you’ll know.',
      body: 'One tap on “Explain more slowly” reaches your phone as a count, with no names. The class keeps going and no one has to raise a hand.',
      bullets: ['One tap, no interruption', 'A count in presenter view and on your phone', 'The projector shows nothing'],
      label: 'Animation: on their phone, an audience member taps “Explain more slowly”; in presenter view, only you see the counter go up to 1 and then 2, with no names.',
    },
    {
      tag: 'Anonymous questions',
      title: 'Questions arrive, even from those who wouldn’t speak up.',
      body: 'Before sending, each person chooses who sees it. With “Only the teacher”, the question comes straight to you. For shy, anxious or autistic students, asking stops being a barrier.',
      bullets: ['Written questions, at their own pace', '“Only the teacher” or the class, no name', 'You decide what to project'],
      label: 'Animation: an audience member types a question, picks “Only the teacher” and sends it; it arrives as new in presenter view, marked “Only you see it”.',
    },
    {
      tag: 'Screen reader',
      title: 'The same slide, for those who can’t see the screen.',
      body: 'In screen reader mode, the slide becomes text organized by headings for VoiceOver, TalkBack and NVDA. In low vision mode, it zooms up to 250% and reads aloud.',
      bullets: ['Text by headings, easy to navigate', 'Read aloud and low vision', 'Each person chooses on their phone'],
      label: 'Animation: the screen reader focus moves through the slide’s text, list, image (with its description) and button, which is then zoomed in for low vision, while the caption shows what is read aloud.',
    },
  ],
  es: [
    {
      tag: 'Interacción',
      title: 'Toda la clase responde a la vez.',
      body: 'El público entra con un código QR, sin app y sin registro, y responde encuestas, quiz y mural desde su propio celular. El proyector muestra solo el total de la sala.',
      bullets: ['Responde en el celular, desde su lugar', 'Resultados en vivo en el proyector', 'Nadie ve quién votó qué'],
      label: 'Animación: en el celular, alguien del público toca “Preguntas sin exponerse”; en el proyector, las barras de la encuesta crecen hasta 24 de 24 respuestas, sin nombres.',
    },
    {
      tag: 'Feedback',
      title: 'Si alguien se pierde, te enteras.',
      body: 'Un toque en “Explicar más despacio” llega a tu celular como un conteo, sin nombres. La clase no se detiene y nadie tiene que levantar la mano.',
      bullets: ['Un toque, sin interrumpir', 'Conteo en la vista del presentador y en tu celular', 'El proyector no muestra nada'],
      label: 'Animación: en el celular, alguien del público toca “Explicar más despacio”; en la vista del presentador, solo tú ves el contador subir a 1 y luego a 2, sin nombres.',
    },
    {
      tag: 'Preguntas anónimas',
      title: 'La duda llega, incluso de quien no hablaría.',
      body: 'Antes de enviar, cada persona elige quién la ve. Con “Solo el docente”, la pregunta te llega directo. Para estudiantes tímidos, ansiosos o con TEA, preguntar deja de ser una barrera.',
      bullets: ['Pregunta escrita, a su propio ritmo', '“Solo el docente” o la clase, sin nombre', 'Tú decides qué proyectar'],
      label: 'Animación: alguien del público escribe una pregunta, elige “Solo el docente” y la envía; llega como nueva a la vista del presentador, marcada “Solo tú la ves”.',
    },
    {
      tag: 'Lector de pantalla',
      title: 'La misma diapositiva, para quien no ve la pantalla.',
      body: 'En el modo lector de pantalla, la diapositiva se vuelve texto organizado por títulos para VoiceOver, TalkBack y NVDA. En baja visión, se amplía hasta 250% con lectura en voz alta.',
      bullets: ['Texto por títulos, navegable', 'Lectura en voz alta y baja visión', 'Cada persona elige en su celular'],
      label: 'Animación: el foco del lector de pantalla pasa por el texto, la lista, la imagen (con su descripción) y el botón de la diapositiva, que luego se amplía para baja visión, y el subtítulo muestra lo que se lee en voz alta.',
    },
  ],
}

const UI = {
  pt: { pause: 'Pausar animações', cta: 'Quero testar', seeIt: 'Quer ver de verdade?', demo: 'Entre numa apresentação de exemplo', newTab: ' (abre em nova aba)' },
  en: { pause: 'Pause animations', cta: 'I want to try it', seeIt: 'Want to see it for real?', demo: 'Join a sample presentation', newTab: ' (opens in a new tab)' },
  es: { pause: 'Pausar animaciones', cta: 'Quiero probarlo', seeIt: '¿Quieres verlo de verdad?', demo: 'Entra a una presentación de ejemplo', newTab: ' (se abre en una pestaña nueva)' },
}

/**
 * A cena é desenhada em 560×520 e encolhe para caber no cartão. Abaixo de 480px o palco
 * fica com 520 de largura (os cartões têm até 480), para a escala não cair tanto no celular.
 */
function useFit(ref: RefObject<HTMLDivElement | null>) {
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

/**
 * Barra de progresso da cena, ao lado do cartão, no vão até o texto (embaixo dele, no celular):
 * enche junto com o loop, para quem assiste saber quando a cena terminou e pode seguir. Cada passo
 * anima só o seu trecho (de `from` a `to`, na duração do passo), então a barra fica em sincronia
 * com a cena sem renders por quadro. Parada (pausa, fora da tela) mostra a cena no fim, e a barra cheia.
 */
function SceneProgress({ steps, s, run, side }: { steps: number[]; s: number; run: boolean; side: 'left' | 'right' }) {
  const total = steps.reduce((a, b) => a + b, 0)
  const from = steps.slice(0, s).reduce((a, b) => a + b, 0) / total
  const to = from + steps[s] / total
  return (
    <div
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute inset-x-8 -bottom-5 h-1.5 overflow-hidden rounded-full bg-[#e6e1f3] lg:inset-x-auto lg:inset-y-10 lg:h-auto lg:w-1.5',
        side === 'right' ? 'lg:-right-7' : 'lg:-left-7',
      )}
    >
      <div
        key={run ? s : 'still'}
        className={cn('size-full origin-left rounded-full bg-[oklch(0.55_0.24_295)] lg:origin-top', run && 'animate-[cos-prog-x_linear_forwards] lg:animate-[cos-prog-y_linear_forwards]')}
        style={run ? ({ '--from': from, '--to': to, animationDuration: `${steps[s]}ms` } as CSSProperties) : undefined}
      />
    </div>
  )
}

function FeatureRow({ r, flip, paused, reduce }: { r: Row; flip: boolean; paused: boolean; reduce: boolean }) {
  const ui = useMsgs(UI)
  const [ref, inView] = useInView<HTMLDivElement>()
  const { k, w } = useFit(ref)
  const Scene = r.scene
  const run = inView && !paused && !reduce
  const s = useLoop(r.steps, run)
  return (
    <article id={r.id} className={cn('grid scroll-mt-24 items-center gap-10 lg:gap-16', flip ? 'lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]' : 'lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]')}>
      <div className={cn('relative', flip && 'lg:order-2')}>
        <div
          ref={ref}
          role="img"
          aria-label={r.label}
          className="relative isolate overflow-hidden rounded-[28px] bg-[linear-gradient(180deg,oklch(0.24_0.08_280)_0%,oklch(0.36_0.16_290)_70%,oklch(0.45_0.2_295)_100%)] shadow-[0_40px_80px_-30px_rgb(20_15_60/0.6)]"
        >
          <div style={{ height: 520 * k }}>
            <div aria-hidden="true" className="absolute top-0 left-1/2 h-[520px] origin-top" style={{ width: w, transform: `translateX(-50%) scale(${k})` }}>
              <Scene run={run} s={s} />
            </div>
          </div>
        </div>
        {!reduce && <SceneProgress steps={r.steps} s={s} run={run} side={flip ? 'left' : 'right'} />}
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
            {ui.cta} <ArrowRight className="size-4" aria-hidden="true" />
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
  const ui = useMsgs(UI)
  const text = useMsgs(ROWS_MSGS)
  const rows: Row[] = ROWS.map((base, i) => {
    const tx = text[i]
    return { ...base, ...tx, bullets: base.bullets.map((icon, k) => ({ icon, text: tx.bullets[k] })) }
  })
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
            {ui.pause}
          </button>
        </div>
      )}
      <div className="grid gap-24 lg:gap-32">
        {rows.map((r, i) => (
          <FeatureRow key={i} r={r} flip={i % 2 === 1} paused={paused} reduce={reduce} />
        ))}
      </div>
      <p className="mt-16 text-center text-[15px] text-[#5d5875]">
        {ui.seeIt}{' '}
        <a href={hero.primary.href} target="_blank" rel="noopener noreferrer" className="font-semibold text-[oklch(0.45_0.22_295)] underline underline-offset-4">
          {ui.demo}<span className="sr-only">{ui.newTab}</span>
        </a>
      </p>
    </div>
  )
}
