import { useEffect, useRef, useState, type ReactNode } from 'react'
import { useReducedMotion } from 'motion/react'
import { Check, Clock, GraduationCap, Hand, Lock, Mic, Moon, QrCode, Sun, X, type LucideIcon } from 'lucide-react'
import { useLang, useMsgs, type Locale } from '@/i18n'
import { asset } from '@/lib/asset'
import { cn } from '@/lib/utils'
import { EASE, easeOut, useInView, useLoop, useTween } from './anim'
import { useStill } from './still'

/*
 * Dois modos, no estilo do "Uma ideia, todos os formatos" da Gamma: uma grade de cartões brancos,
 * cada um com etiqueta, título curto, texto e uma ilustração. Uma coluna por modo (aula à esquerda,
 * palestra à direita): o cartão grande de cada modo tem uma cena animada; os pequenos, ilustrações
 * paradas. No celular, os cartões de cada modo ficam juntos.
 * O que cada modo faz vem do runtime (runtime/core/boot.js e plugins/questions.js: "mode": "palestra").
 */

type Mode = 'aula' | 'palestra'

const NUM_LOCALE: Record<Locale, string> = { pt: 'pt-BR', en: 'en-US', es: 'es' }

const TONE: Record<Mode, { chip: string; stage: string; ink: string }> = {
  aula: {
    chip: 'bg-[oklch(0.94_0.04_295)] text-[oklch(0.42_0.2_295)]',
    stage: 'bg-[linear-gradient(160deg,oklch(0.95_0.035_295),oklch(0.9_0.07_295))]',
    ink: 'oklch(0.5 0.24 295)',
  },
  palestra: {
    chip: 'bg-[oklch(0.95_0.035_350)] text-[oklch(0.45_0.19_350)]',
    stage: 'bg-[linear-gradient(160deg,oklch(0.96_0.03_40),oklch(0.91_0.06_350))]',
    ink: 'oklch(0.52 0.2 350)',
  },
}

function Tag({ mode, children }: { mode: Mode; children: ReactNode }) {
  return <span className={cn('inline-flex rounded-full px-2.5 py-1 text-[12px] font-bold tracking-[0.06em] uppercase', TONE[mode].chip)}>{children}</span>
}

/**
 * Palco da cena. Largo (a partir de 480px): desenho de 600×330, lado a lado. Estreito (celular):
 * desenho de 400×420, empilhado, para o texto não encolher demais. Escala para caber na largura.
 */
function Stage({ mode, label, children }: { mode: Mode; label: string; children: (run: boolean, narrow: boolean) => ReactNode }) {
  const box = useRef<HTMLDivElement>(null)
  const [cw, setCw] = useState(600)
  useEffect(() => {
    const el = box.current
    if (!el) return
    const ro = new ResizeObserver(([e]) => setCw(e.contentRect.width))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])
  const narrow = cw < 480
  const w = narrow ? 400 : 600
  const h = narrow ? 440 : 330
  const k = Math.min(1.15, cw / w)
  const [view, seen] = useInView<HTMLDivElement>()
  const reduce = !!useReducedMotion()
  const { still } = useStill()
  const run = seen && !reduce && !still
  return (
    <div ref={view} role="img" aria-label={label} className={cn('relative overflow-hidden rounded-[20px]', TONE[mode].stage)}>
      <div ref={box} style={{ height: h * k }} className="relative w-full">
        <div aria-hidden="true" className="absolute top-0 left-1/2 origin-top" style={{ width: w, height: h, transform: `translateX(-50%) scale(${k})` }}>
          {children(run, narrow)}
        </div>
      </div>
    </div>
  )
}

/** Entra de baixo com fade quando `on` (some igual quando sai). */
function Pop({ on, children, className, from = 14 }: { on: boolean; children: ReactNode; className?: string; from?: number }) {
  return (
    <div
      className={className}
      style={{
        opacity: on ? 1 : 0,
        transform: on ? 'none' : `translateY(${from}px) scale(.97)`,
        transition: `opacity 420ms ease, transform 520ms ${EASE}`,
      }}
    >
      {children}
    </div>
  )
}

function Slide({ src, className }: { src: string; className?: string }) {
  return (
    <div className={cn('overflow-hidden rounded-[14px] bg-[#0b0a1a] shadow-[0_24px_48px_-20px_rgb(30_10_60/0.45),0_6px_16px_-8px_rgb(30_10_60/0.3)] ring-1 ring-black/5', className)}>
      <img src={asset(src)} alt="" className="block size-full object-cover object-top" loading="lazy" />
    </div>
  )
}

/** Conta de `from` até `to` no primeiro passo do loop; depois fica no total. */
function useCount(run: boolean, step: number, from: number, to: number, ms: number) {
  // um degrau por número (no máximo 40), não um render por quadro
  const t = useTween(run && step === 0, ms, Math.min(40, Math.abs(to - from)))
  return !run || step > 0 ? to : Math.round(from + (to - from) * easeOut(t))
}

/* ---------------------------------------------------------------- cena: modo aula */

const AULA_MSGS = {
  pt: {
    projector: 'No projetor · slide 6',
    turma: 'Turma',
    inClass: 'na aula',
    onSlide: 'no slide 6',
    reviewing: 'revendo o slide 4',
    slower: 'Mais devagar · 2',
    slowerLong: 'Explicar mais devagar · 2',
  },
  en: {
    projector: 'On screen · slide 6',
    turma: 'Class',
    inClass: 'in class',
    onSlide: 'on slide 6',
    reviewing: 'reviewing slide 4',
    slower: 'Slower · 2',
    slowerLong: 'Explain more slowly · 2',
  },
  es: {
    projector: 'En pantalla · diap. 6',
    turma: 'Clase',
    inClass: 'en clase',
    onSlide: 'en la diap. 6',
    reviewing: 'repasando la diap. 4',
    slower: 'Más despacio · 2',
    slowerLong: 'Explicar más despacio · 2',
  },
}

const TURMA = [
  { n: 'Ana Souza', c: 'oklch(0.52 0.16 30)' },
  { n: 'Bruno Lima', c: 'oklch(0.5 0.1 215)' },
  { n: 'Carla Dias', c: 'oklch(0.5 0.13 150)', back: true },
  { n: 'Davi Rocha', c: 'oklch(0.5 0.2 290)' },
]
const D_AULA = [700, 600, 600, 700, 900, 2800]

function SceneAula({ run, narrow: nw }: { run: boolean; narrow: boolean }) {
  const step = useLoop(D_AULA, run)
  const last = D_AULA.length - 1
  const turma = nw ? TURMA.slice(0, 3) : TURMA
  const shown = Math.min(turma.length, step + 1)
  const n = useCount(run, step, 18, 24, 650)
  const t = useMsgs(AULA_MSGS)
  return (
    <div className="absolute inset-0">
      <Slide src="assets/hero/oficina-adt-06.jpg" className={nw ? 'absolute top-[22px] left-[22px] h-[188px] w-[334px]' : 'absolute top-[34px] left-[28px] h-[174px] w-[310px]'} />
      <span className={cn('absolute inline-flex items-center gap-1.5 rounded-full bg-white/80 px-3 py-1.5 text-[13px] font-semibold text-[#3b3355] ring-1 ring-black/5', nw ? 'top-[226px] left-[22px]' : 'top-[222px] left-[28px]')}>
        <span className="size-2 rounded-full bg-[oklch(0.62_0.17_150)]" /> {t.projector}
      </span>
      {/* lista da turma: só no celular de quem apresenta */}
      <div className={cn('absolute rounded-[18px] bg-white p-4 text-[#1b1530] shadow-[0_24px_48px_-20px_rgb(30_10_60/0.45)]', nw ? 'top-[150px] right-[18px] w-[200px]' : 'top-[26px] right-[26px] w-[236px]')}>
        <div className="flex items-baseline justify-between">
          <span className="text-[15px] font-semibold">{t.turma}</span>
          <span className="text-[13px] font-semibold tabular-nums text-[#5a5470]">{n} {t.inClass}</span>
        </div>
        <ul className="mt-3 grid gap-2">
          {turma.map((p, i) => (
            <li key={p.n} style={{ opacity: i < shown ? 1 : 0, transform: i < shown ? 'none' : 'translateX(12px)', transition: `opacity 360ms ease, transform 460ms ${EASE}` }} className="flex items-center gap-2.5">
              <span className="grid size-8 shrink-0 place-items-center rounded-full text-[12px] font-bold text-white" style={{ background: p.c }}>
                {p.n.split(' ').map((p) => p[0]).join('')}
              </span>
              <span className="min-w-0 leading-tight">
                <span className="block text-[14px] font-semibold">{p.n}</span>
                <span className={cn('block text-[12px]', p.back ? 'font-semibold text-[oklch(0.5_0.14_60)]' : 'text-[#5a5470]')}>{p.back ? t.reviewing : t.onSlide}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
      <Pop on={step >= last - 1} className={nw ? 'absolute bottom-[20px] left-[22px]' : 'absolute bottom-[26px] left-[28px]'}>
        <span className="inline-flex items-center gap-2 rounded-full bg-[oklch(0.5_0.24_295)] px-4 py-2.5 text-[15px] font-semibold text-white shadow-[0_16px_30px_-12px_oklch(0.45_0.24_295/0.7)]">
          <Hand className="size-[18px]" aria-hidden="true" /> {nw ? t.slower : t.slowerLong}
        </span>
      </Pop>
    </div>
  )
}

/* ---------------------------------------------------------------- cena: modo palestra */

const D_PALESTRA = [2200, 900, 1100, 3000]

const PALESTRA_MSGS = {
  pt: {
    qr1: 'Entre na',
    qr2: 'palestra',
    watching: 'pessoas acompanhando',
    watchingLong: 'pessoas acompanhando, sem cadastro',
    waiting: 'Marina R. · aguardando você',
    question: 'Como adaptar isso para a EJA?',
    approve: 'Aprovar',
    left: 'faltam 12 min',
    open: 'Perguntas abertas',
  },
  en: {
    qr1: 'Join the',
    qr2: 'talk',
    watching: 'people following',
    watchingLong: 'people following, no sign-up',
    waiting: 'Marina R. · waiting for you',
    question: 'How do I adapt this for adults?',
    approve: 'Approve',
    left: '12 min left',
    open: 'Questions open',
  },
  es: {
    qr1: 'Entra a la',
    qr2: 'charla',
    watching: 'personas siguiendo',
    watchingLong: 'personas siguiendo, sin registro',
    waiting: 'Marina R. · esperándote',
    question: '¿Cómo lo adapto para adultos?',
    approve: 'Aprobar',
    left: 'quedan 12 min',
    open: 'Preguntas abiertas',
  },
}

function ScenePalestra({ run, narrow: nw }: { run: boolean; narrow: boolean }) {
  const step = useLoop(D_PALESTRA, run)
  const people = useCount(run, step, 0, 1248, 2000)
  const t = useMsgs(PALESTRA_MSGS)
  const { locale } = useLang()
  return (
    <div className="absolute inset-0">
      <Slide src="assets/hero/dlw-rio-01.jpg" className={nw ? 'absolute top-[22px] left-[22px] h-[200px] w-[356px]' : 'absolute top-[30px] left-[26px] h-[200px] w-[356px]'} />
      {/* cartão do canto do projetor, para quem chega depois */}
      <div className={cn('absolute flex items-center gap-2 rounded-[12px] bg-white px-2.5 py-2 text-[#1b1530] shadow-[0_12px_24px_-10px_rgb(30_10_60/0.5)]', nw ? 'top-[150px] right-[34px]' : 'top-[156px] left-[300px]')}>
        <QrCode className="size-8" strokeWidth={1.6} aria-hidden="true" />
        <span className="text-[11px] leading-tight font-semibold">
          {t.qr1}
          <br />
          {t.qr2}
        </span>
      </div>
      <div className={cn('absolute', nw ? 'top-[238px] left-[22px] w-[176px]' : 'top-[30px] right-[26px] w-[176px]')}>
        <div className="rounded-[18px] bg-white p-4 text-[#1b1530] shadow-[0_24px_48px_-20px_rgb(30_10_60/0.45)]">
          <span className="block text-[34px] leading-none font-semibold tracking-[-0.03em] tabular-nums">{people.toLocaleString(NUM_LOCALE[locale])}</span>
          <span className="mt-1.5 block text-[13px] leading-snug text-[#5a5470]">{nw ? t.watching : t.watchingLong}</span>
        </div>
        {!nw && <Pills run={run} step={step} />}
      </div>
      {nw && (
        <div className="absolute top-[238px] right-[22px] flex flex-col items-end">
          <Pills run={run} step={step} />
        </div>
      )}
      <Pop on={step >= 3} className={nw ? 'absolute right-[22px] bottom-[18px] left-[22px]' : 'absolute right-[26px] bottom-[24px] left-[200px]'}>
        <div className="flex items-center gap-3 rounded-[16px] bg-white p-3 pl-4 text-[#1b1530] shadow-[0_20px_40px_-16px_rgb(30_10_60/0.5)]">
          <span className="min-w-0 flex-1 leading-tight">
            <span className="block text-[12px] font-semibold text-[#5a5470]">{t.waiting}</span>
            <span className="line-clamp-2 block text-[15px] leading-snug font-semibold">{t.question}</span>
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[oklch(0.5_0.24_295)] px-3.5 py-2 text-[13px] font-semibold text-white">
            <Check className="size-4" aria-hidden="true" /> {t.approve}
          </span>
        </div>
      </Pop>
    </div>
  )
}

function Pills({ run, step }: { run: boolean; step: number }) {
  const t = useMsgs(PALESTRA_MSGS)
  return (
    <>
      <Pop on={step >= 1} className="mt-3">
        <span className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-2 text-[13px] font-semibold text-[#1b1530] ring-1 ring-black/5">
          <Clock className="size-4 text-[oklch(0.5_0.14_60)]" aria-hidden="true" /> {t.left}
        </span>
      </Pop>
      <Pop on={step >= 2} className="mt-2">
        <span className="inline-flex items-center gap-2 rounded-full bg-[oklch(0.94_0.06_150)] px-3 py-2 text-[13px] font-semibold text-[oklch(0.38_0.12_150)]">
          <span className="relative flex size-2">
            {run && <span className="absolute inset-0 animate-ping rounded-full bg-[oklch(0.62_0.17_150)]" />}
            <span className="relative size-2 rounded-full bg-[oklch(0.55_0.17_150)]" />
          </span>
          {t.open}
        </span>
      </Pop>
    </>
  )
}

/* ---------------------------------------------------------------- ilustrações paradas */

function Illus({ children, label }: { children: ReactNode; label: string }) {
  return (
    <div role="img" aria-label={label} className="relative h-[130px] w-full shrink-0 sm:h-[150px] sm:w-[200px] [mask-image:linear-gradient(180deg,#000_70%,transparent)]">
      <div aria-hidden="true" className="absolute inset-0 grid place-items-center">
        {children}
      </div>
    </div>
  )
}

const ILLUS_MSGS = {
  pt: { closed: 'Aula encerrada · reveja', newQ: 'João P. · nova pergunta', question: 'Os slides ficam disponíveis depois?', approve: 'Aprovar' },
  en: { closed: 'Class ended · review', newQ: 'João P. · new question', question: 'Will the slides be available later?', approve: 'Approve' },
  es: { closed: 'Clase terminada · repasa', newQ: 'João P. · nueva pregunta', question: '¿Compartirás las diapositivas después?', approve: 'Aprobar' },
}

function IllusRevisao() {
  const t = useMsgs(ILLUS_MSGS)
  const s = ['assets/hero/oficina-adt-15.jpg', 'assets/hero/oficina-adt-24.jpg', 'assets/hero/oficina-adt-64.jpg']
  return (
    <div className="relative h-[130px] w-[190px]">
      {s.map((src, i) => (
        <div key={src} className="absolute inset-0" style={{ transform: `rotate(${(i - 1) * 9}deg) translateX(${(i - 1) * 22}px)`, transformOrigin: '50% 100%' }}>
          <Slide src={src} className="absolute top-[18px] left-[30px] h-[72px] w-[128px] !rounded-[8px]" />
        </div>
      ))}
      <span className="absolute right-0 bottom-[10px] left-0 mx-auto w-fit rounded-full bg-white px-3 py-1.5 text-[12px] font-semibold text-[#1b1530] shadow-[0_8px_18px_-8px_rgb(30_10_60/0.45)] ring-1 ring-black/5">
        {t.closed}
      </span>
    </div>
  )
}

function IllusRitmo() {
  return (
    <div className="flex w-[196px] items-center gap-1.5">
      {[1, 2, 3, 4, 5].map((i) => {
        const past = i < 3
        const now = i === 3
        return (
          <div
            key={i}
            className={cn(
              'grid aspect-[3/4] flex-1 place-items-center rounded-[8px] text-[12px] font-bold',
              past && 'bg-[oklch(0.9_0.07_295)] text-[oklch(0.42_0.2_295)]',
              now && 'scale-110 bg-[oklch(0.5_0.24_295)] text-white shadow-[0_10px_20px_-8px_oklch(0.45_0.24_295/0.8)]',
              !past && !now && 'bg-[#efedf5] text-[#6b6585]',
            )}
          >
            {i > 3 ? <Lock className="size-3.5" aria-hidden="true" /> : i}
          </div>
        )
      })}
    </div>
  )
}

function IllusModeracao() {
  const t = useMsgs(ILLUS_MSGS)
  return (
    <div className="w-[196px] rounded-[14px] bg-white p-3 text-[#1b1530] shadow-[0_16px_32px_-14px_rgb(30_10_60/0.45)] ring-1 ring-black/5">
      <span className="block text-[11px] font-semibold text-[#5a5470]">{t.newQ}</span>
      <span className="mt-1 block text-[13px] leading-snug font-semibold">{t.question}</span>
      <span className="mt-2.5 flex gap-1.5">
        <span className="inline-flex flex-1 items-center justify-center gap-1 rounded-full bg-[oklch(0.5_0.24_295)] py-1.5 text-[12px] font-semibold text-white">
          <Check className="size-3.5" aria-hidden="true" /> {t.approve}
        </span>
        <span className="grid size-[28px] place-items-center rounded-full bg-[#efedf5] text-[#5a5470]">
          <X className="size-3.5" aria-hidden="true" />
        </span>
      </span>
    </div>
  )
}

function IllusIdioma() {
  return (
    <div className="relative h-[130px] w-[196px]">
      <div className="absolute top-[6px] left-0 w-[104px] rotate-[-5deg] rounded-[12px] bg-white p-3 text-[#1b1530] shadow-[0_12px_24px_-12px_rgb(30_10_60/0.45)] ring-1 ring-black/5">
        <Sun className="size-3.5 text-[oklch(0.6_0.15_70)]" aria-hidden="true" />
        <span className="mt-1.5 block text-[12px] leading-tight font-semibold">Materiais didáticos digitais</span>
      </div>
      <div className="absolute top-[12px] right-0 w-[104px] rotate-[5deg] rounded-[12px] bg-[#14112a] p-3 text-white shadow-[0_16px_28px_-12px_rgb(30_10_60/0.6)]">
        <Moon className="size-3.5 text-[oklch(0.8_0.1_295)]" aria-hidden="true" />
        <span className="mt-1.5 block text-[12px] leading-tight font-semibold">Digital learning materials</span>
      </div>
      <span className="absolute bottom-[4px] left-1/2 inline-flex -translate-x-1/2 rounded-full bg-white p-1 text-[12px] font-bold shadow-[0_8px_18px_-8px_rgb(30_10_60/0.45)] ring-1 ring-black/5">
        <span className="rounded-full bg-[oklch(0.52_0.2_350)] px-2.5 py-1 text-white">PT</span>
        <span className="px-2.5 py-1 text-[#5a5470]">EN</span>
      </span>
    </div>
  )
}

/* ---------------------------------------------------------------- cartões */

const CARD = 'rounded-[24px] bg-white text-[#1b1530] shadow-[0_1px_2px_rgb(30_20_60/0.05),0_20px_44px_-24px_rgb(60_30_140/0.3)] ring-1 ring-[#ebe7f5]'

function ModeCard({
  mode,
  icon: I,
  tag,
  title,
  body,
  points,
  scene,
  label,
}: {
  mode: Mode
  icon: LucideIcon
  tag: string
  title: string
  body: string
  points: string[]
  scene: (run: boolean, narrow: boolean) => ReactNode
  label: string
}) {
  return (
    <article className={cn(CARD, 'flex flex-col p-3')}>
      <div className="px-5 pt-6 pb-6 sm:px-7 sm:pt-8">
        <div className="flex items-center gap-2.5">
          <span className="grid size-9 place-items-center rounded-full text-white" style={{ background: TONE[mode].ink }}>
            <I className="size-[18px]" aria-hidden="true" />
          </span>
          <Tag mode={mode}>{tag}</Tag>
        </div>
        <h3 className="mt-4 text-[clamp(1.75rem,2.6vw,2.25rem)] leading-[1.08] font-semibold tracking-[-0.035em] text-balance">{title}</h3>
        <p className="mt-3 max-w-[46ch] text-[16px] leading-relaxed text-[#4a4560]">{body}</p>
        <ul className="mt-4 grid gap-2 text-[15px] text-[#2c2640]">
          {points.map((p) => (
            <li key={p} className="flex gap-2.5">
              <Check className="mt-0.5 size-[18px] shrink-0" style={{ color: TONE[mode].ink }} aria-hidden="true" />
              {p}
            </li>
          ))}
        </ul>
      </div>
      <Stage mode={mode} label={label}>
        {scene}
      </Stage>
    </article>
  )
}

function SmallCard({ mode, tag, title, body, illus }: { mode: Mode; tag: string; title: string; body: string; illus: ReactNode }) {
  return (
    <article className={cn(CARD, 'flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:gap-6 sm:p-8')}>
      <div className="min-w-0 flex-1">
        <Tag mode={mode}>{tag}</Tag>
        <h3 className="mt-3 text-[1.45rem] leading-[1.12] font-semibold tracking-[-0.03em] text-balance">{title}</h3>
        <p className="mt-2 text-[15px] leading-relaxed text-[#4a4560]">{body}</p>
      </div>
      {illus}
    </article>
  )
}

const MODES_MSGS = {
  pt: {
    aula: {
      tag: 'Modo aula',
      title: 'Para a turma que você conhece.',
      body: 'Cada aluno entra com o nome. Você vê quem está acompanhando e recebe sinais e perguntas só no seu celular.',
      points: ['Lista da turma e quem está em outro slide', 'Sinais como “Explicar mais devagar”', 'Perguntas só para você, anônimas ou com nome'],
      label: 'Modo aula: o slide 6 no projetor e, ao lado, a lista da turma com 24 alunos. Carla está revendo o slide 4. Dois pediram para explicar mais devagar.',
    },
    revisao: {
      tag: 'Depois da aula',
      title: 'A aula continua depois do sinal.',
      body: 'Ao encerrar, cada aluno revê todos os slides no ritmo dele e ainda manda perguntas para você.',
      label: 'Três slides da aula em leque, com o aviso “Aula encerrada, reveja”.',
    },
    ritmo: {
      tag: 'Ritmo',
      title: 'Você decide até onde eles vão.',
      body: 'O aluno volta aos slides que já passaram. Se você quiser, ele também pode andar pela aula toda.',
      label: 'Cinco slides: dois já vistos, o atual em destaque e os dois seguintes com cadeado.',
    },
    palestra: {
      tag: 'Modo palestra',
      title: 'Para uma plateia de centenas.',
      body: 'Quem assiste entra pelo QR code, sem nome e sem cadastro. Você abre as perguntas nos momentos que escolher.',
      points: ['Perguntas abrem e fecham em slides marcados', 'Cronômetro mostra quanto falta', 'QR code no canto do projetor para quem chega depois'],
      label: (n: string) =>
        `Modo palestra: o slide de abertura da DLW Rio com o QR code no canto, ${n} pessoas acompanhando, faltam 12 minutos e as perguntas estão abertas. Uma pergunta aguarda aprovação.`,
    },
    moderacao: {
      tag: 'Moderação',
      title: 'Você aprova antes do telão.',
      body: 'As perguntas chegam com o nome de quem perguntou e só aparecem para todos depois do seu ok.',
      label: 'Uma pergunta nova com os botões Aprovar e Recusar.',
    },
    idioma: {
      tag: 'Idioma e tema',
      title: 'Cada um lê do seu jeito.',
      body: 'Com a tradução no deck, quem assiste escolhe português ou inglês, e o tema claro ou escuro, no próprio celular.',
      label: 'O mesmo título em português, no tema claro, e em inglês, no tema escuro, com a escolha PT ou EN.',
    },
  },
  en: {
    aula: {
      tag: 'Class mode',
      title: 'For the class you know.',
      body: 'Each student joins by name. You see who is following along and get signals and questions on your phone only.',
      points: ['Class list and who is on another slide', 'Signals like “Explain more slowly”', 'Questions just for you, anonymous or named'],
      label: 'Class mode: slide 6 on the projector and, beside it, the class list with 24 students. Carla is reviewing slide 4. Two asked you to explain more slowly.',
    },
    revisao: {
      tag: 'After class',
      title: 'Class goes on after the bell.',
      body: 'When you wrap up, each student reviews every slide at their own pace and can still send you questions.',
      label: 'Three class slides fanned out, with the note “Class ended, review”.',
    },
    ritmo: {
      tag: 'Pace',
      title: 'You decide how far they go.',
      body: 'Students can go back to slides you have already shown. If you want, they can also move through the whole class.',
      label: 'Five slides: two already seen, the current one highlighted and the next two locked.',
    },
    palestra: {
      tag: 'Talk mode',
      title: 'For an audience of hundreds.',
      body: 'The audience joins by QR code, with no name and no sign-up. You open questions at the moments you choose.',
      points: ['Questions open and close on marked slides', 'A timer shows how much time is left', 'QR code in the projector corner for latecomers'],
      label: (n: string) =>
        `Talk mode: the DLW Rio opening slide with the QR code in the corner, ${n} people following, 12 minutes left and questions open. One question awaits approval.`,
    },
    moderacao: {
      tag: 'Moderation',
      title: 'You approve before the big screen.',
      body: 'Questions arrive with the name of whoever asked and only show up for everyone after your OK.',
      label: 'A new question with Approve and Decline buttons.',
    },
    idioma: {
      tag: 'Language and theme',
      title: 'Everyone reads their own way.',
      body: 'With a translated deck, the audience picks Portuguese or English, and a light or dark theme, on their own phone.',
      label: 'The same title in Portuguese, in the light theme, and in English, in the dark theme, with a PT or EN switch.',
    },
  },
  es: {
    aula: {
      tag: 'Modo clase',
      title: 'Para la clase que conoces.',
      body: 'Cada alumno entra con su nombre. Ves quién está siguiendo y recibes señales y preguntas solo en tu celular.',
      points: ['Lista de la clase y quién está en otra diapositiva', 'Señales como “Explicar más despacio”', 'Preguntas solo para ti, anónimas o con nombre'],
      label: 'Modo clase: la diapositiva 6 en el proyector y, al lado, la lista de la clase con 24 alumnos. Carla está repasando la diapositiva 4. Dos pidieron explicar más despacio.',
    },
    revisao: {
      tag: 'Después de clase',
      title: 'La clase sigue después del timbre.',
      body: 'Al terminar, cada alumno repasa todas las diapositivas a su ritmo y todavía puede enviarte preguntas.',
      label: 'Tres diapositivas de la clase en abanico, con el aviso “Clase terminada, repasa”.',
    },
    ritmo: {
      tag: 'Ritmo',
      title: 'Tú decides hasta dónde llegan.',
      body: 'El alumno vuelve a las diapositivas que ya pasaron. Si quieres, también puede recorrer toda la clase.',
      label: 'Cinco diapositivas: dos ya vistas, la actual destacada y las dos siguientes con candado.',
    },
    palestra: {
      tag: 'Modo charla',
      title: 'Para un público de cientos.',
      body: 'El público entra con el código QR, sin nombre y sin registro. Tú abres las preguntas en los momentos que elijas.',
      points: ['Las preguntas se abren y cierran en diapositivas marcadas', 'Un cronómetro muestra cuánto falta', 'Código QR en la esquina del proyector para quien llega tarde'],
      label: (n: string) =>
        `Modo charla: la diapositiva de apertura de DLW Rio con el código QR en la esquina, ${n} personas siguiendo, quedan 12 minutos y las preguntas están abiertas. Una pregunta espera aprobación.`,
    },
    moderacao: {
      tag: 'Moderación',
      title: 'Tú apruebas antes de la pantalla grande.',
      body: 'Las preguntas llegan con el nombre de quien pregunta y solo aparecen para todos después de tu visto bueno.',
      label: 'Una pregunta nueva con los botones Aprobar y Rechazar.',
    },
    idioma: {
      tag: 'Idioma y tema',
      title: 'Cada quien lee a su manera.',
      body: 'Con la traducción en la presentación, el público elige portugués o inglés, y el tema claro u oscuro, en su propio celular.',
      label: 'El mismo título en portugués, con tema claro, y en inglés, con tema oscuro, con la opción PT o EN.',
    },
  },
}

export function Modes() {
  const t = useMsgs(MODES_MSGS)
  const { locale } = useLang()
  return (
    <div className="mt-14 grid gap-5 lg:grid-flow-col lg:grid-cols-2 lg:grid-rows-[auto_auto_auto]">
      <ModeCard
        mode="aula"
        icon={GraduationCap}
        tag={t.aula.tag}
        title={t.aula.title}
        body={t.aula.body}
        points={t.aula.points}
        scene={(run, nw) => <SceneAula run={run} narrow={nw} />}
        label={t.aula.label}
      />
      <SmallCard
        mode="aula"
        tag={t.revisao.tag}
        title={t.revisao.title}
        body={t.revisao.body}
        illus={
          <Illus label={t.revisao.label}>
            <IllusRevisao />
          </Illus>
        }
      />
      <SmallCard
        mode="aula"
        tag={t.ritmo.tag}
        title={t.ritmo.title}
        body={t.ritmo.body}
        illus={
          <Illus label={t.ritmo.label}>
            <IllusRitmo />
          </Illus>
        }
      />
      <ModeCard
        mode="palestra"
        icon={Mic}
        tag={t.palestra.tag}
        title={t.palestra.title}
        body={t.palestra.body}
        points={t.palestra.points}
        scene={(run, nw) => <ScenePalestra run={run} narrow={nw} />}
        label={t.palestra.label((1248).toLocaleString(NUM_LOCALE[locale]))}
      />
      <SmallCard
        mode="palestra"
        tag={t.moderacao.tag}
        title={t.moderacao.title}
        body={t.moderacao.body}
        illus={
          <Illus label={t.moderacao.label}>
            <IllusModeracao />
          </Illus>
        }
      />
      <SmallCard
        mode="palestra"
        tag={t.idioma.tag}
        title={t.idioma.title}
        body={t.idioma.body}
        illus={
          <Illus label={t.idioma.label}>
            <IllusIdioma />
          </Illus>
        }
      />
    </div>
  )
}
