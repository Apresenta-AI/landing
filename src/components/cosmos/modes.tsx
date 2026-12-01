import { useEffect, useRef, useState, type ReactNode } from 'react'
import { useReducedMotion } from 'motion/react'
import { Check, Clock, GraduationCap, Hand, Lock, Mic, Moon, QrCode, Sun, X, type LucideIcon } from 'lucide-react'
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

const TURMA = [
  { n: 'Ana Souza', c: 'oklch(0.52 0.16 30)', s: 'no slide 6' },
  { n: 'Bruno Lima', c: 'oklch(0.5 0.1 215)', s: 'no slide 6' },
  { n: 'Carla Dias', c: 'oklch(0.5 0.13 150)', s: 'revendo o slide 4', back: true },
  { n: 'Davi Rocha', c: 'oklch(0.5 0.2 290)', s: 'no slide 6' },
]
const D_AULA = [700, 600, 600, 700, 900, 2800]

function SceneAula({ run, narrow: nw }: { run: boolean; narrow: boolean }) {
  const step = useLoop(D_AULA, run)
  const last = D_AULA.length - 1
  const turma = nw ? TURMA.slice(0, 3) : TURMA
  const shown = Math.min(turma.length, step + 1)
  const n = useCount(run, step, 18, 24, 650)
  return (
    <div className="absolute inset-0">
      <Slide src="assets/hero/oficina-adt-06.jpg" className={nw ? 'absolute top-[22px] left-[22px] h-[188px] w-[334px]' : 'absolute top-[34px] left-[28px] h-[174px] w-[310px]'} />
      <span className={cn('absolute inline-flex items-center gap-1.5 rounded-full bg-white/80 px-3 py-1.5 text-[13px] font-semibold text-[#3b3355] ring-1 ring-black/5', nw ? 'top-[226px] left-[22px]' : 'top-[222px] left-[28px]')}>
        <span className="size-2 rounded-full bg-[oklch(0.62_0.17_150)]" /> No projetor · slide 6
      </span>
      {/* lista da turma: só no celular de quem apresenta */}
      <div className={cn('absolute rounded-[18px] bg-white p-4 text-[#1b1530] shadow-[0_24px_48px_-20px_rgb(30_10_60/0.45)]', nw ? 'top-[150px] right-[18px] w-[200px]' : 'top-[26px] right-[26px] w-[236px]')}>
        <div className="flex items-baseline justify-between">
          <span className="text-[15px] font-semibold">Turma</span>
          <span className="text-[13px] font-semibold tabular-nums text-[#5a5470]">{n} na aula</span>
        </div>
        <ul className="mt-3 grid gap-2">
          {turma.map((t, i) => (
            <li key={t.n} style={{ opacity: i < shown ? 1 : 0, transform: i < shown ? 'none' : 'translateX(12px)', transition: `opacity 360ms ease, transform 460ms ${EASE}` }} className="flex items-center gap-2.5">
              <span className="grid size-8 shrink-0 place-items-center rounded-full text-[12px] font-bold text-white" style={{ background: t.c }}>
                {t.n.split(' ').map((p) => p[0]).join('')}
              </span>
              <span className="min-w-0 leading-tight">
                <span className="block text-[14px] font-semibold">{t.n}</span>
                <span className={cn('block text-[12px]', t.back ? 'font-semibold text-[oklch(0.5_0.14_60)]' : 'text-[#5a5470]')}>{t.s}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
      <Pop on={step >= last - 1} className={nw ? 'absolute bottom-[20px] left-[22px]' : 'absolute bottom-[26px] left-[28px]'}>
        <span className="inline-flex items-center gap-2 rounded-full bg-[oklch(0.5_0.24_295)] px-4 py-2.5 text-[15px] font-semibold text-white shadow-[0_16px_30px_-12px_oklch(0.45_0.24_295/0.7)]">
          <Hand className="size-[18px]" aria-hidden="true" /> {nw ? 'Mais devagar · 2' : 'Explicar mais devagar · 2'}
        </span>
      </Pop>
    </div>
  )
}

/* ---------------------------------------------------------------- cena: modo palestra */

const D_PALESTRA = [2200, 900, 1100, 3000]

function ScenePalestra({ run, narrow: nw }: { run: boolean; narrow: boolean }) {
  const step = useLoop(D_PALESTRA, run)
  const people = useCount(run, step, 0, 1248, 2000)
  return (
    <div className="absolute inset-0">
      <Slide src="assets/hero/dlw-rio-01.jpg" className={nw ? 'absolute top-[22px] left-[22px] h-[200px] w-[356px]' : 'absolute top-[30px] left-[26px] h-[200px] w-[356px]'} />
      {/* cartão do canto do projetor, para quem chega depois */}
      <div className={cn('absolute flex items-center gap-2 rounded-[12px] bg-white px-2.5 py-2 text-[#1b1530] shadow-[0_12px_24px_-10px_rgb(30_10_60/0.5)]', nw ? 'top-[150px] right-[34px]' : 'top-[156px] left-[300px]')}>
        <QrCode className="size-8" strokeWidth={1.6} aria-hidden="true" />
        <span className="text-[11px] leading-tight font-semibold">
          Entre na
          <br />
          palestra
        </span>
      </div>
      <div className={cn('absolute', nw ? 'top-[238px] left-[22px] w-[176px]' : 'top-[30px] right-[26px] w-[176px]')}>
        <div className="rounded-[18px] bg-white p-4 text-[#1b1530] shadow-[0_24px_48px_-20px_rgb(30_10_60/0.45)]">
          <span className="block text-[34px] leading-none font-semibold tracking-[-0.03em] tabular-nums">{people.toLocaleString('pt-BR')}</span>
          <span className="mt-1.5 block text-[13px] leading-snug text-[#5a5470]">{nw ? 'pessoas acompanhando' : 'pessoas acompanhando, sem cadastro'}</span>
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
            <span className="block text-[12px] font-semibold text-[#5a5470]">Marina R. · aguardando você</span>
            <span className="block truncate text-[15px] font-semibold">Como adaptar isso para a EJA?</span>
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[oklch(0.5_0.24_295)] px-3.5 py-2 text-[13px] font-semibold text-white">
            <Check className="size-4" aria-hidden="true" /> Aprovar
          </span>
        </div>
      </Pop>
    </div>
  )
}

function Pills({ run, step }: { run: boolean; step: number }) {
  return (
    <>
      <Pop on={step >= 1} className="mt-3">
        <span className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-2 text-[13px] font-semibold text-[#1b1530] ring-1 ring-black/5">
          <Clock className="size-4 text-[oklch(0.5_0.14_60)]" aria-hidden="true" /> faltam 12 min
        </span>
      </Pop>
      <Pop on={step >= 2} className="mt-2">
        <span className="inline-flex items-center gap-2 rounded-full bg-[oklch(0.94_0.06_150)] px-3 py-2 text-[13px] font-semibold text-[oklch(0.38_0.12_150)]">
          <span className="relative flex size-2">
            {run && <span className="absolute inset-0 animate-ping rounded-full bg-[oklch(0.62_0.17_150)]" />}
            <span className="relative size-2 rounded-full bg-[oklch(0.55_0.17_150)]" />
          </span>
          Perguntas abertas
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

function IllusRevisao() {
  const s = ['assets/hero/oficina-adt-15.jpg', 'assets/hero/oficina-adt-24.jpg', 'assets/hero/oficina-adt-64.jpg']
  return (
    <div className="relative h-[130px] w-[190px]">
      {s.map((src, i) => (
        <div key={src} className="absolute inset-0" style={{ transform: `rotate(${(i - 1) * 9}deg) translateX(${(i - 1) * 22}px)`, transformOrigin: '50% 100%' }}>
          <Slide src={src} className="absolute top-[18px] left-[30px] h-[72px] w-[128px] !rounded-[8px]" />
        </div>
      ))}
      <span className="absolute right-0 bottom-[10px] left-0 mx-auto w-fit rounded-full bg-white px-3 py-1.5 text-[12px] font-semibold text-[#1b1530] shadow-[0_8px_18px_-8px_rgb(30_10_60/0.45)] ring-1 ring-black/5">
        Aula encerrada · reveja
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
  return (
    <div className="w-[196px] rounded-[14px] bg-white p-3 text-[#1b1530] shadow-[0_16px_32px_-14px_rgb(30_10_60/0.45)] ring-1 ring-black/5">
      <span className="block text-[11px] font-semibold text-[#5a5470]">João P. · nova pergunta</span>
      <span className="mt-1 block text-[13px] leading-snug font-semibold">Os slides ficam disponíveis depois?</span>
      <span className="mt-2.5 flex gap-1.5">
        <span className="inline-flex flex-1 items-center justify-center gap-1 rounded-full bg-[oklch(0.5_0.24_295)] py-1.5 text-[12px] font-semibold text-white">
          <Check className="size-3.5" aria-hidden="true" /> Aprovar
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

export function Modes() {
  return (
    <div className="mt-14 grid gap-5 lg:grid-flow-col lg:grid-cols-2 lg:grid-rows-[auto_auto_auto]">
      <ModeCard
        mode="aula"
        icon={GraduationCap}
        tag="Modo aula"
        title="Para a turma que você conhece."
        body="Cada aluno entra com o nome. Você vê quem está acompanhando e recebe sinais e perguntas só no seu celular."
        points={['Lista da turma e quem está em outro slide', 'Sinais como “Explicar mais devagar”', 'Perguntas só para você, anônimas ou com nome']}
        scene={(run, nw) => <SceneAula run={run} narrow={nw} />}
        label="Modo aula: o slide 6 no projetor e, ao lado, a lista da turma com 24 alunos. Carla está revendo o slide 4. Dois pediram para explicar mais devagar."
      />
      <SmallCard
        mode="aula"
        tag="Depois da aula"
        title="A aula continua depois do sinal."
        body="Ao encerrar, cada aluno revê todos os slides no ritmo dele e ainda manda perguntas para você."
        illus={
          <Illus label="Três slides da aula em leque, com o aviso “Aula encerrada, reveja”.">
            <IllusRevisao />
          </Illus>
        }
      />
      <SmallCard
        mode="aula"
        tag="Ritmo"
        title="Você decide até onde eles vão."
        body="O aluno volta aos slides que já passaram. Se você quiser, ele também pode andar pela aula toda."
        illus={
          <Illus label="Cinco slides: dois já vistos, o atual em destaque e os dois seguintes com cadeado.">
            <IllusRitmo />
          </Illus>
        }
      />
      <ModeCard
        mode="palestra"
        icon={Mic}
        tag="Modo palestra"
        title="Para uma plateia de centenas."
        body="Quem assiste entra pelo QR code, sem nome e sem cadastro. Você abre as perguntas nos momentos que escolher."
        points={['Perguntas abrem e fecham em slides marcados', 'Cronômetro mostra quanto falta', 'QR code no canto do projetor para quem chega depois']}
        scene={(run, nw) => <ScenePalestra run={run} narrow={nw} />}
        label="Modo palestra: o slide de abertura da DLW Rio com o QR code no canto, 1.248 pessoas acompanhando, faltam 12 minutos e as perguntas estão abertas. Uma pergunta aguarda aprovação."
      />
      <SmallCard
        mode="palestra"
        tag="Moderação"
        title="Você aprova antes do telão."
        body="As perguntas chegam com o nome de quem perguntou e só aparecem para todos depois do seu ok."
        illus={
          <Illus label="Uma pergunta nova com os botões Aprovar e Recusar.">
            <IllusModeracao />
          </Illus>
        }
      />
      <SmallCard
        mode="palestra"
        tag="Idioma e tema"
        title="Cada um lê do seu jeito."
        body="Com a tradução no deck, quem assiste escolhe português ou inglês, e o tema claro ou escuro, no próprio celular."
        illus={
          <Illus label="O mesmo título em português, no tema claro, e em inglês, no tema escuro, com a escolha PT ou EN.">
            <IllusIdioma />
          </Illus>
        }
      />
    </div>
  )
}
