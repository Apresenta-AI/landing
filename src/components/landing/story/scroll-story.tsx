import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { useReducedMotion } from 'motion/react'
import { ArrowDown, ArrowRight, Maximize2, Pause, Play, X } from 'lucide-react'
import { asset } from '@/lib/asset'
import { cn } from '@/lib/utils'
import { hero } from '@/content/landing'
import { ROOMS, ROOM_FILL, STEPS, type Cam, type RoomId, type SceneState, type Shot, type Step } from './data'

/*
 * História com rolagem: um palco fixo com a cena ilustrada (sala, palestra, empresa) e uma
 * "câmera" (translate + scale) que vai até cada pessoa conforme a página rola. Cada passo é um
 * <article> de verdade, com o texto no fluxo da página. Rolagem nativa, sem sequestro.
 * Movimento reduzido, pausa ou tela baixa: a mesma lista de passos com quadros parados.
 * Spec: .context/landing-redesign/scroll-story/spec.md
 */

interface Rect {
  x: number
  y: number
  w: number
  h: number
}
export interface Manifest {
  canvas: { width: number; height: number }
  stackOrder: string[]
  darkMode?: { replace?: Record<string, string> }
  screen: Rect
  presenter: { box: Rect }
  presenterPhone?: Rect & { suggestedShot?: string; thumbOverlay?: { layer: string } }
  people: { id: string; box: Rect; phoneScreen: Rect }[]
}

const BAR = 72
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v))
const lerp = (a: number, b: number, t: number) => a + (b - a) * t
const ease = (t: number) => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2)
const lerpCam = (a: Cam, b: Cam, t: number): Cam => ({
  fx: lerp(a.fx, b.fx, t),
  fy: lerp(a.fy, b.fy, t),
  z: lerp(a.z, b.z, t),
  ax: lerp(a.ax, b.ax, t),
  ay: lerp(a.ay, b.ay, t),
})

/** Câmera → transform da caixa da cena (1600×900) num palco W×H, sem sair da sangria. */
export function solve(c: Cam, W: number, H: number, mobile: boolean) {
  const s = Math.max((c.z * H) / 900, W / 2080, H / 1170)
  const w = W / s
  const h = H / s
  let left = c.fx * 16 - (c.ax / 100) * w
  let top = c.fy * 9 - (c.ay / 100) * h
  left = clamp(left, -240, Math.max(-240, 1840 - w))
  const maxBottom = mobile ? 1035 + (0.42 * H) / s : 1035
  top = clamp(top, -135, Math.max(-135, maxBottom - h))
  return { s, x: -left * s, y: -top * s }
}

const MANIFEST_CACHE: Partial<Record<RoomId, Promise<Manifest>>> = {}
export function useManifests() {
  const [m, setM] = useState<Partial<Record<RoomId, Manifest>>>({})
  useEffect(() => {
    let alive = true
    ;(['sala', 'teatro', 'empresa'] as RoomId[]).forEach((id) => {
      MANIFEST_CACHE[id] ??= fetch(asset(`assets/scenes/${id}/manifest.json`)).then((r) => r.json())
      MANIFEST_CACHE[id]!.then((j) => alive && setM((p) => ({ ...p, [id]: j }))).catch(() => {})
    })
    return () => {
      alive = false
    }
  }, [])
  return m
}

const px = (r: Rect, pad = 0): CSSProperties => ({ left: r.x - pad, top: r.y - pad, width: r.w + pad * 2, height: r.h + pad * 2 })

/* ---------------------------------------------------------------- cena */

function Spotlight({ m, ids, on }: { m: Manifest; ids: string[]; on: boolean }) {
  const raw = useId()
  const uid = raw.replace(/[^a-zA-Z0-9]/g, '')
  const shapes = ids
    .map((id) => {
      if (id === 'screen') return { ...m.screen, k: 1.0 }
      if (id === 'presenter') return { ...m.presenter.box, k: 0.8 }
      const p = m.people.find((q) => q.id === id)
      return p ? { ...p.box, k: 0.8 } : null
    })
    .filter(Boolean) as (Rect & { k: number })[]
  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute transition-opacity duration-500 motion-reduce:transition-none"
      style={{ left: -240, top: -135, width: 2080, height: 1170, opacity: on ? 1 : 0 }}
      viewBox="-240 -135 2080 1170"
    >
      <defs>
        <radialGradient id={`${uid}g`}>
          <stop offset="0.55" stopColor="black" />
          <stop offset="1" stopColor="white" />
        </radialGradient>
        <mask id={`${uid}m`}>
          <rect x={-240} y={-135} width={2080} height={1170} fill="white" />
          {shapes.map((r, i) => (
            <ellipse key={i} cx={r.x + r.w / 2} cy={r.y + r.h / 2} rx={r.w * r.k + 40} ry={r.h * r.k * 0.85 + 30} fill={`url(#${uid}g)`} />
          ))}
        </mask>
      </defs>
      <rect x={-240} y={-135} width={2080} height={1170} mask={`url(#${uid}m)`} className="fill-[#1B2240] [fill-opacity:0.38] dark:fill-[#12142A] dark:[fill-opacity:0.6]" />
    </svg>
  )
}

/** Uma sala inteira na escala do desenho (1600×900). Quem chama posiciona com transform. */
export function Room({ id, m, st, all = [] }: { id: RoomId; m: Manifest; st: SceneState; all?: SceneState[] }) {
  const dark = m.darkMode?.replace ?? {}
  const fill = ROOM_FILL[id]
  const slides = Array.from(new Set([st.slide, ...all.map((s) => s.slide)]))
  const spots = Array.from(new Set([st, ...all].filter((s) => s.spot?.length).map((s) => s.spot!.join())))
  const ringRect = (rid: string) => (rid === 'presenter' ? m.presenterPhone : m.people.find((p) => p.id === rid)?.phoneScreen)
  return (
    <>
      <div
        className="absolute bg-[linear-gradient(var(--ft)_0_50%,var(--fb)_50%_100%)] dark:bg-[linear-gradient(var(--ftd)_0_50%,var(--fbd)_50%_100%)]"
        style={{ left: -240, top: -135, width: 2080, height: 1170, ['--ft' as string]: fill.top, ['--fb' as string]: fill.bottom, ['--ftd' as string]: fill.topDark, ['--fbd' as string]: fill.bottomDark }}
      />
      {m.stackOrder.map((f) => (
        <span key={f}>
          <img src={asset(`assets/scenes/${id}/${f}`)} alt="" draggable={false} className={cn('absolute top-0 left-0 h-[900px] w-[1600px] max-w-none select-none', dark[f] && 'dark:hidden')} />
          {dark[f] && (
            <img src={asset(`assets/scenes/${id}/${dark[f]}`)} alt="" draggable={false} className="absolute top-0 left-0 hidden h-[900px] w-[1600px] max-w-none select-none dark:block" />
          )}
          {f === 'screen.svg' &&
            slides.map((s) => (
              <img
                key={s}
                src={asset(s)}
                alt=""
                className="absolute max-w-none object-cover transition-opacity duration-500 motion-reduce:transition-none"
                style={{ ...px(m.screen), opacity: s === st.slide ? 1 : 0 }}
              />
            ))}
        </span>
      ))}

      {/* telas dos celulares da plateia: acendem com a tela real */}
      {m.people.map((p, i) => {
        const src = st.phones[p.id]
        return (
          <img
            key={p.id + (src ?? '')}
            src={src ? asset(src) : undefined}
            alt=""
            className={cn(
              'absolute max-w-none rounded-[3px] bg-white object-cover object-top transition-opacity duration-500 motion-reduce:transition-none',
              !src && 'invisible',
            )}
            style={{ ...px(p.phoneScreen), opacity: src ? 1 : 0, transitionDelay: `${i * 90}ms` }}
          />
        )
      })}

      {/* celular de quem apresenta: é ele que passa os slides (o polegar fica por cima da tela) */}
      {m.presenterPhone && (
        <>
          <img
            key={st.presenter ?? 'remote'}
            src={asset(st.presenter ?? m.presenterPhone.suggestedShot ?? 'assets/decks/remote-assist.jpg')}
            alt=""
            className="absolute max-w-none rounded-[2px] bg-white object-cover object-top"
            style={px(m.presenterPhone)}
          />
          {m.presenterPhone.thumbOverlay && (
            <img src={asset(`assets/scenes/${id}/${m.presenterPhone.thumbOverlay.layer}`)} alt="" className="absolute top-0 left-0 h-[900px] w-[1600px] max-w-none" />
          )}
        </>
      )}

      {spots.map((k) => (
        <Spotlight key={k} m={m} ids={k.split(',')} on={k === st.spot?.join()} />
      ))}

      {/* brilho e anel no celular de quem está em destaque */}
      {(st.ring ?? []).map((rid) => {
        const r = ringRect(rid)
        if (!r) return null
        return (
          <span key={rid}>
            <span className="absolute rounded-[10px] bg-[#FFA94D]/35 dark:bg-[#FFB866]/35" style={{ ...px(r, 14), filter: 'blur(10px)' }} />
            <span
              className="absolute rounded-[8px] border-[#5B4BC4] dark:border-[#B8ACFF]"
              style={{ ...px(r, 6), borderWidth: 'calc(3px / var(--s, 1))', borderStyle: 'solid' }}
            />
          </span>
        )
      })}

      {st.en &&
        (() => {
          const r = m.people.find((p) => p.id === st.en)?.phoneScreen
          return r ? (
            <span
              className="absolute rounded-full border-[1.5px] border-[#1B2240] bg-[#FBFAF8] px-1.5 font-mono text-[12px] leading-[18px] font-bold text-[#1B2240] dark:border-[#B8ACFF] dark:bg-[#1B1E38] dark:text-[#F1F0FA]"
              style={{ left: r.x + r.w / 2, top: r.y - 8, transform: 'translate(-50%,-100%) scale(calc(1 / var(--s, 1)))', transformOrigin: '50% 100%' }}
            >
              EN
            </span>
          ) : null
        })()}
    </>
  )
}

/** Quadro parado de uma cena com uma câmera (movimento reduzido, final, miniaturas). */
export function StillFrame({ room, m, st, cam, mobile, className }: { room: RoomId; m?: Manifest; st: SceneState; cam: Cam; mobile: boolean; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const [size, setSize] = useState<{ w: number; h: number } | null>(null)
  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    const ro = new ResizeObserver(([e]) => setSize({ w: e.contentRect.width, h: e.contentRect.height }))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])
  const t = size ? solve(cam, size.w, size.h, mobile) : null
  return (
    <div ref={ref} aria-hidden="true" className={cn('relative overflow-hidden', className)}>
      {m && t && (
        <div
          className="absolute top-0 left-0 h-[900px] w-[1600px] origin-top-left"
          style={{ transform: `translate3d(${t.x}px,${t.y}px,0) scale(${t.s})`, ['--s' as string]: t.s }}
        >
          <Room id={room} m={m} st={st} />
        </div>
      )}
    </div>
  )
}

/* ---------------------------------------------------------------- legendas */

export function ZoomDialog({ shot, onClose }: { shot: Shot | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const d = ref.current
    if (!d) return
    if (shot && !d.open) d.showModal()
    if (!shot && d.open) d.close()
  }, [shot])
  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
      aria-label={shot ? `Tela ampliada: ${shot.label}` : 'Tela ampliada'}
      className="m-auto max-h-[92svh] w-[min(26rem,92vw)] rounded-[1.75rem] bg-transparent p-0 backdrop:bg-[#12142A]/70"
    >
      {shot && (
        <div className="relative rounded-[1.75rem] bg-card p-4 shadow-2xl">
          <div className="mb-3 flex items-center justify-between gap-3">
            <p className="font-mono text-[0.8rem] font-semibold text-foreground">{shot.label}</p>
            <button type="button" onClick={onClose} className="grid size-10 place-items-center rounded-full hover:bg-muted" aria-label="Fechar">
              <X className="size-5" aria-hidden="true" />
            </button>
          </div>
          <img src={asset(shot.src)} alt={shot.alt} className="mx-auto block max-h-[78svh] w-auto rounded-[1.25rem] border-[6px] border-[#1B2240]" />
        </div>
      )}
    </dialog>
  )
}

export function PhoneFig({ shot, onZoom, className }: { shot: Shot; onZoom: (s: Shot) => void; className?: string }) {
  return (
    <figure className={cn('flex w-[168px] shrink-0 flex-col items-center gap-2 [@media(max-height:960px)]:w-[136px]', className)}>
      <figcaption className="max-w-[16rem] rounded-full border border-border bg-background px-2.5 py-0.5 font-mono text-[12px] leading-4 font-semibold whitespace-nowrap text-foreground">
        {shot.label}
      </figcaption>
      <button
        type="button"
        onClick={() => onZoom(shot)}
        aria-label={`Ampliar tela: ${shot.alt}`}
        className="group relative block w-full rounded-[28px] border-[8px] border-[#1B2240] bg-[#1B2240] shadow-[0_18px_40px_-18px_rgb(27_34_64/0.6)] dark:border-[#2E3254] dark:bg-[#2E3254]"
      >
        <img src={asset(shot.src)} alt="" loading="lazy" className="block aspect-[390/844] w-full rounded-[20px] bg-white object-cover object-top" />
        <span aria-hidden="true" className="absolute right-2 bottom-2 grid size-9 place-items-center rounded-full bg-card text-foreground shadow-md ring-1 ring-border group-hover:bg-muted">
          <Maximize2 className="size-4" />
        </span>
      </button>
    </figure>
  )
}

function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="font-mono text-[12px] leading-4 font-semibold tracking-[0.08em] text-link uppercase">{children}</p>
}

function Card({ step, children, className }: { step: Step; children?: ReactNode; className?: string }) {
  return (
    <div className={cn('rounded-[24px] border border-border bg-card p-7 shadow-[0_12px_32px_rgb(27_34_64/0.12)] dark:shadow-none', className)}>
      <Eyebrow>{step.eyebrow}</Eyebrow>
      <h3 className="mt-3 text-[2rem] leading-[2.25rem] font-extrabold tracking-[-0.02em] text-balance">{step.title}</h3>
      <p className="mt-3 text-[1.125rem] leading-7 text-muted-foreground">{step.body}</p>
      {step.chip && <p className="mt-4 inline-flex rounded-full bg-fill-lilac px-3 py-1 text-sm font-bold text-foreground dark:bg-[#2A2D52]">{step.chip}</p>}
      {step.source?.map((s) => (
        <p key={s} className="mt-3 font-mono text-[12px] leading-4 text-muted-foreground first-of-type:mt-4">
          {s}
        </p>
      ))}
      {children}
    </div>
  )
}

/** Grupo da legenda no computador: celulares em cima (visual), cartão embaixo. */
function DesktopCaption({ step, onZoom }: { step: Step; onZoom: (s: Shot) => void }) {
  return (
    <div className="pointer-events-auto flex w-[400px] flex-col gap-3 [@media(max-height:860px)]:w-auto [@media(max-height:860px)]:flex-row [@media(max-height:860px)]:items-end">
      <Card step={step} className="w-[400px] shrink-0" />
      <div className="order-first flex items-end justify-center gap-6">
        {step.phones?.map((p) => <PhoneFig key={p.src} shot={p} onZoom={onZoom} />)}
      </div>
    </div>
  )
}

/** Legenda no celular: folha presa embaixo, como legenda de filme. */
function MobileSheet({ step, beat, onZoom }: { step: Step; beat: 'a' | 'b'; onZoom: (s: Shot) => void }) {
  const thumbs = step.thumbs ?? step.phones ?? []
  return (
    <div className="pointer-events-auto sticky bottom-4 mx-4 rounded-[20px] border border-border bg-card p-4 shadow-[0_12px_32px_rgb(27_34_64/0.18)]">
      <Eyebrow>{step.eyebrow}</Eyebrow>
      <h3 className="mt-2 text-[1.375rem] leading-7 font-extrabold tracking-[-0.01em] text-balance">{step.title}</h3>
      <div className="mt-2 grid grid-cols-[104px_1fr] gap-3">
        <div className="grid">
          {thumbs.map((t, i) => {
            const shown = thumbs.length === 1 || (i === 0 ? beat === 'a' : beat === 'b')
            return (
              <figure key={t.src} className={cn('col-start-1 row-start-1 transition-opacity duration-300 motion-reduce:transition-none', shown ? 'opacity-100' : 'pointer-events-none opacity-0')}>
                <button
                  type="button"
                  onClick={() => onZoom(t)}
                  tabIndex={shown ? 0 : -1}
                  aria-label={`Ampliar tela: ${t.alt}`}
                  className="relative block h-[150px] w-[104px] overflow-hidden rounded-[18px] border-[5px] border-b-0 border-[#1B2240] bg-white dark:border-[#2E3254]"
                >
                  <img src={asset(t.src)} alt="" loading="lazy" className="block w-full object-cover object-top" />
                  <span aria-hidden="true" className="absolute right-1.5 bottom-1.5 grid size-8 place-items-center rounded-full bg-card text-foreground shadow ring-1 ring-border">
                    <Maximize2 className="size-3.5" />
                  </span>
                </button>
                <figcaption className="mt-1.5 font-mono text-[11px] leading-[14px] font-semibold text-foreground">{t.label}</figcaption>
              </figure>
            )
          })}
        </div>
        <div>
          <p className="text-base leading-6 text-muted-foreground">{step.body}</p>
          {step.chip && <p className="mt-2 inline-flex rounded-full bg-fill-lilac px-2.5 py-0.5 text-[0.8rem] font-bold text-foreground dark:bg-[#2A2D52]">{step.chip}</p>}
        </div>
      </div>
      {step.source?.map((s) => (
        <p key={s} className="mt-2 font-mono text-[11px] leading-4 text-muted-foreground">
          {s}
        </p>
      ))}
    </div>
  )
}

function HeroCopy({ mobile }: { mobile?: boolean }) {
  return (
    <>
      <p className="font-mono text-[12px] font-semibold tracking-[0.08em] text-link uppercase">Ao vivo · feito com IA</p>
      <h1 id="hero-title" className={cn('mt-4 font-extrabold tracking-[-0.04em] text-balance', mobile ? 'text-[2.4rem] leading-[1.02]' : 'text-[3.6rem] leading-[1] xl:text-[4rem]')}>
        Seus slides falam. <span className="text-link">Agora a plateia responde.</span>
      </h1>
      <p className={cn('mt-5 text-muted-foreground text-pretty', mobile ? 'text-[1.05rem]' : 'text-lg')}>
        O Apresenta.ai transforma o seu conteúdo em apresentações interativas. Quem assiste entra pelo QR code, responde, pergunta e acompanha do próprio lugar.{' '}
        <span className="font-semibold text-foreground">Inclusive quem é cego ou tem baixa visão.</span>
      </p>
      <div className="mt-7 flex flex-col items-start gap-3">
        <a
          href={hero.primary.href}
          target="_blank"
          rel="noopener noreferrer"
          className="pointer-events-auto inline-flex min-h-13 items-center gap-2 rounded-full bg-primary px-7 text-[17px] font-bold text-primary-foreground shadow-[0_14px_30px_-12px_rgb(255_169_77/0.9)] hover:bg-primary-hover"
        >
          Entrar numa apresentação de exemplo
          <ArrowRight className="size-5" aria-hidden="true" />
          <span className="sr-only"> (abre em nova aba)</span>
        </a>
        <a href="#contato" className="pointer-events-auto min-h-11 content-center font-bold text-link underline-offset-4 hover:underline">
          Quero testar o Apresenta.ai
        </a>
      </div>
      <p className="mt-6 flex items-center gap-2 text-sm font-semibold text-muted-foreground">
        <ArrowDown className="size-4" aria-hidden="true" /> Role para ver na sala, na palestra e na reunião
      </p>
    </>
  )
}

/* ---------------------------------------------------------------- trilho */

function Rail({ room, paused, reduce, onToggle, mobile }: { room: RoomId; paused: boolean; reduce: boolean; onToggle: () => void; mobile: boolean }) {
  return (
    <div className="pointer-events-none sticky top-[88px] z-20 h-0">
      <nav aria-label="Capítulos da história" className="pointer-events-auto absolute left-4 flex max-w-[calc(100vw-2rem)] items-center gap-1 rounded-full border border-border bg-card/95 p-1.5 shadow-[0_8px_24px_-12px_rgb(27_34_64/0.35)] backdrop-blur sm:left-6">
        <a href="#contato" className="sr-only rounded-full px-3 py-2 text-sm font-bold focus:not-sr-only">
          Pular a história
        </a>
        <ul className="flex items-center">
          {(Object.keys(ROOMS) as RoomId[]).map((r) => (
            <li key={r} className={cn(mobile && r !== room && 'hidden')}>
              <a
                href={`#${ROOMS[r].first}`}
                aria-current={r === room ? 'step' : undefined}
                className={cn(
                  'inline-flex min-h-10 items-center rounded-full px-3 text-[14px] font-semibold',
                  r === room ? 'font-extrabold text-foreground underline decoration-2 underline-offset-[6px]' : 'text-muted-foreground hover:text-foreground',
                )}
              >
                {ROOMS[r].label}
              </a>
            </li>
          ))}
        </ul>
        {reduce ? (
          <span className="px-3 text-[13px] text-muted-foreground">Animações reduzidas pelo sistema</span>
        ) : (
          <button
            type="button"
            aria-pressed={paused}
            onClick={onToggle}
            aria-label={mobile ? (paused ? 'Retomar animações' : 'Pausar animações') : undefined}
            className={cn(
              'inline-flex min-h-10 min-w-10 items-center justify-center gap-1.5 rounded-full px-3 text-[14px] font-semibold',
              paused ? 'bg-link text-white dark:text-[#12142A]' : 'bg-fill-lilac text-foreground dark:bg-[#2A2D52]',
            )}
          >
            {paused ? <Play className="size-4" aria-hidden="true" /> : <Pause className="size-4" aria-hidden="true" />}
            {!mobile && (paused ? 'Retomar animações' : 'Pausar animações')}
          </button>
        )}
        <a href="#contato" aria-label={mobile ? 'Pular a história' : undefined} className="inline-flex min-h-10 items-center rounded-full px-3 text-[14px] font-bold text-link underline underline-offset-4">
          {mobile ? 'Pular' : 'Pular a história'}
        </a>
      </nav>
    </div>
  )
}

/* ---------------------------------------------------------------- história */

function useMedia(q: string) {
  const [v, setV] = useState(() => (typeof window !== 'undefined' ? window.matchMedia(q).matches : false))
  useEffect(() => {
    const mq = window.matchMedia(q)
    const on = () => setV(mq.matches)
    on()
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [q])
  return v
}

const ROOM_IDS: RoomId[] = ['sala', 'teatro', 'empresa']

export function ScrollStory() {
  const manifests = useManifests()
  const reduce = !!useReducedMotion()
  const mobile = useMedia('(max-width: 1023px)')
  const short = useMedia('(max-height: 559px)')
  const [paused, setPaused] = useState(false)
  const [zoom, setZoom] = useState<Shot | null>(null)
  const still = reduce || paused || short
  const [cur, setCur] = useState(0)
  const [beat, setBeat] = useState<'a' | 'b'>('a')

  const stageRef = useRef<HTMLDivElement>(null)
  const roomRefs = useRef<Record<string, HTMLDivElement | null>>({})
  const wrapRefs = useRef<Record<string, HTMLDivElement | null>>({})
  const veilRef = useRef<HTMLDivElement>(null)
  const artRefs = useRef<(HTMLElement | null)[]>([])
  const resumeTo = useRef<string | null>(null)

  const update = useCallback(() => {
    const stage = stageRef.current
    if (!stage) return
    const W = stage.clientWidth
    const H = stage.clientHeight
    const vh = window.innerHeight
    const t: number[] = []
    const h: number[] = []
    artRefs.current.forEach((el, i) => {
      if (!el) return
      const r = el.getBoundingClientRect()
      t[i] = clamp((vh - r.top) / (vh - BAR), 0, 1)
      h[i] = clamp((BAR - r.top) / r.height, 0, 1)
    })
    let i = 0
    for (let k = 0; k < STEPS.length; k++) if ((t[k] ?? 0) > 0) i = k
    let current = 0
    for (let k = 0; k < STEPS.length; k++) if ((t[k] ?? 0) >= 0.5) current = k
    const camOf = (k: number, hk = 0): Cam => {
      const s = STEPS[k]
      if (!mobile) return s.cam
      if (s.camMb) return lerpCam(s.camM, s.camMb, ease(clamp((hk - 0.35) / 0.3, 0, 1)))
      return s.camM
    }
    // câmera de cada sala: o último passo daquela sala que já entrou
    const camByRoom: Partial<Record<RoomId, Cam>> = {}
    const op: Record<RoomId, number> = { sala: 0, teatro: 0, empresa: 0 }
    const step = STEPS[i]
    const prev = STEPS[Math.max(0, i - 1)]
    const ti = ease(t[i] ?? 0)
    if (i === 0 || prev.room === step.room) {
      camByRoom[step.room] = lerpCam(camOf(Math.max(0, i - 1), h[i - 1]), camOf(i, h[i]), i === 0 ? 1 : ti)
      op[step.room] = 1
    } else {
      camByRoom[prev.room] = camOf(i - 1, h[i - 1])
      camByRoom[step.room] = camOf(i, h[i])
      op[prev.room] = 1 - ti
      op[step.room] = ti
    }
    // véu de papel nos capítulos
    let veil = 0
    STEPS.forEach((s, k) => {
      if (s.kind === 'chapter') veil = Math.max(veil, 0.75 * clamp(((t[k] ?? 0) - 0.3) / 0.7, 0, 1) * (1 - ease(t[k + 1] ?? 0)))
    })
    for (const r of ROOM_IDS) {
      const wrap = wrapRefs.current[r]
      const box = roomRefs.current[r]
      if (wrap) wrap.style.opacity = String(op[r])
      const c = camByRoom[r]
      if (box && c) {
        const tr = solve(c, W, H, mobile)
        box.style.transform = `translate3d(${tr.x}px,${tr.y}px,0) scale(${tr.s})`
        box.style.setProperty('--s', String(tr.s))
      }
    }
    if (veilRef.current) veilRef.current.style.opacity = String(veil)
    setCur(current)
    setBeat((h[current] ?? 0) >= 0.5 ? 'b' : 'a')
  }, [mobile])

  useEffect(() => {
    if (still) return
    let raf = 0
    const on = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(update)
    }
    on()
    window.addEventListener('scroll', on, { passive: true })
    window.addEventListener('resize', on)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', on)
      window.removeEventListener('resize', on)
    }
  }, [still, update, manifests])

  // pausar/retomar: continua no mesmo passo
  const toggle = () => {
    resumeTo.current = STEPS[cur].id
    setPaused((p) => !p)
  }
  useEffect(() => {
    const id = resumeTo.current
    if (!id) return
    resumeTo.current = null
    requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ block: 'start' }))
  }, [paused])

  // trilho no modo parado: segue o artigo visível
  useEffect(() => {
    if (!still) return
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setCur(STEPS.findIndex((s) => s.id === e.target.id))),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    artRefs.current.forEach((el) => el && io.observe(el))
    return () => io.disconnect()
  }, [still])

  const stateOf = (s: Step, b: 'a' | 'b') => (b === 'b' && s.b ? s.b : s.a)
  const currentState = (r: RoomId): SceneState => {
    const step = STEPS[cur]
    if (step.room === r) return stateOf(step, beat)
    // a sala que está saindo mantém o último estado; a que vai entrar mostra o primeiro
    const idx = STEPS.findIndex((s) => s.room === r)
    const lastBefore = [...STEPS.slice(0, cur)].reverse().find((s) => s.room === r)
    return lastBefore ? stateOf(lastBefore, 'b') : STEPS[idx].a
  }
  const room = STEPS[cur]?.room ?? 'sala'

  if (still) {
    return (
      <section id="historia" aria-labelledby="hero-title" className="relative pt-[72px]">
        <Rail room={room} paused={paused} reduce={reduce} onToggle={toggle} mobile={mobile} />
        <div className="container-page pt-24 pb-10">
          {STEPS.map((s, k) => (
            <article key={s.id} id={s.id} ref={(el) => void (artRefs.current[k] = el)} className="scroll-mt-28 py-10">
              {s.id === 'sala-enquete' && <h2 className="sr-only">1 · Sala de aula</h2>}
              {s.kind === 'hero' && (
                <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,26rem)_1fr]">
                  <div>
                    <HeroCopy mobile={mobile} />
                  </div>
                  <StillFrame room={s.room} m={manifests[s.room]} st={s.a} cam={mobile ? s.camM : s.cam} mobile={mobile} className="aspect-[4/5] rounded-[24px] border border-border lg:aspect-[16/10]" />
                </div>
              )}
              {s.kind === 'chapter' && (
                <div className="mx-auto max-w-xl py-8 text-center">
                  <Eyebrow>{s.eyebrow}</Eyebrow>
                  <h2 className="mt-3 text-[2.5rem] leading-[2.75rem] font-extrabold tracking-[-0.03em]">{s.title}</h2>
                  <p className="mt-3 text-lg text-muted-foreground">{s.body}</p>
                </div>
              )}
              {s.kind === 'feature' && (
                <div className="grid items-start gap-6 lg:grid-cols-[1fr_auto]">
                  <StillFrame room={s.room} m={manifests[s.room]} st={s.b ?? s.a} cam={mobile ? s.camM : s.cam} mobile={mobile} className="aspect-[4/5] rounded-[24px] border border-border lg:aspect-video" />
                  <div className="flex flex-col gap-5 lg:w-[400px]">
                    <Card step={s} />
                    <div className="order-first flex flex-wrap justify-center gap-6 lg:order-none">
                      {s.phones?.map((p) => <PhoneFig key={p.src} shot={p} onZoom={setZoom} />)}
                    </div>
                  </div>
                </div>
              )}
            </article>
          ))}
        </div>
        <ZoomDialog shot={zoom} onClose={() => setZoom(null)} />
      </section>
    )
  }

  return (
    <section id="historia" aria-labelledby="hero-title" className="relative pt-[72px]">
      {/* palco fixo: a cena e a câmera (decorativo; o texto está nos artigos) */}
      <div ref={stageRef} aria-hidden="true" className="sticky top-[72px] h-[calc(100svh-72px)] overflow-hidden bg-[#ECE7FF] dark:bg-[#171A33]">
        {ROOM_IDS.map((r) => {
          const m = manifests[r]
          return (
            <div key={r} ref={(el) => void (wrapRefs.current[r] = el)} className="absolute inset-0" style={{ opacity: r === 'sala' ? 1 : 0 }}>
              <div ref={(el) => void (roomRefs.current[r] = el)} className="absolute top-0 left-0 h-[900px] w-[1600px] origin-top-left will-change-transform">
                {m && <Room id={r} m={m} st={currentState(r)} all={STEPS.filter((s) => s.room === r).flatMap((s) => (s.b ? [s.a, s.b] : [s.a]))} />}
              </div>
            </div>
          )
        })}
        <div ref={veilRef} className="absolute inset-0 bg-background" style={{ opacity: 0 }} />
        <span className="absolute bottom-3 left-3 rounded-full bg-card/90 px-2.5 py-1 font-mono text-[0.7rem] font-semibold text-muted-foreground ring-1 ring-border">Ilustração</span>
      </div>

      {/* passos: texto real, rolagem nativa, por cima do palco */}
      <div className="pointer-events-none relative z-10 -mt-[calc(100svh-72px)]">
        <Rail room={room} paused={paused} reduce={reduce} onToggle={toggle} mobile={mobile} />
        {STEPS.map((s, k) => (
          <article
            key={s.id}
            id={s.id}
            ref={(el) => void (artRefs.current[k] = el)}
            className={cn(
              'relative flex scroll-mt-[72px]',
              s.kind === 'hero' && (mobile ? 'flex-col justify-start' : 'items-stretch'),
              s.kind === 'chapter' && 'items-center justify-center px-5',
              s.kind === 'feature' && (mobile ? 'flex-col justify-end pb-4' : cn('items-center px-16', s.side === 'right' ? 'justify-end' : 'justify-start')),
            )}
            style={{ minHeight: `calc((100svh - 72px) * ${(mobile ? (s.vhMobile ?? s.vh) : s.vh) / 100})` }}
          >
            {s.id === 'sala-enquete' && <h2 className="sr-only">1 · Sala de aula</h2>}
            {s.kind === 'hero' &&
              (mobile ? (
                <div className="pointer-events-auto bg-background px-5 pt-24 pb-8 shadow-[0_24px_24px_-8px_var(--background)]">
                  <HeroCopy mobile />
                </div>
              ) : (
                <div className="pointer-events-auto flex w-[min(40rem,46vw)] flex-col justify-center bg-[linear-gradient(90deg,var(--background)_0,var(--background)_78%,transparent)] py-24 pr-24 pl-16">
                  <HeroCopy />
                </div>
              ))}
            {s.kind === 'chapter' && (
              <div className="pointer-events-auto w-[480px] max-w-full rounded-[24px] border border-border bg-card p-8 text-center shadow-[0_12px_32px_rgb(27_34_64/0.12)]">
                <Eyebrow>{s.eyebrow}</Eyebrow>
                <h2 className="mt-3 text-[2.5rem] leading-[2.75rem] font-extrabold tracking-[-0.03em]">{s.title}</h2>
                <p className="mt-3 text-lg text-muted-foreground">{s.body}</p>
              </div>
            )}
            {s.kind === 'feature' &&
              (mobile ? <MobileSheet step={s} beat={k === cur ? beat : 'a'} onZoom={setZoom} /> : <DesktopCaption step={s} onZoom={setZoom} />)}
          </article>
        ))}
      </div>
      <ZoomDialog shot={zoom} onClose={() => setZoom(null)} />
    </section>
  )
}
