import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { useReducedMotion } from 'motion/react'
import { cn } from '@/lib/utils'
import { ROOMS, STEPS, type Cam, type RoomId, type SceneState, type Shot } from '@/components/landing/story/data'
import { PhoneFig, Room, StillFrame, ZoomDialog, solve, useManifests } from '@/components/landing/story/scroll-story'
import { Space } from './space'

/*
 * A "história" reaproveitada na página cosmos, sem depender da rolagem:
 * - HistoriaTour: um passeio por clique. As cenas ilustradas (sala, palestra, empresa) ficam num
 *   painel; escolher um passo move a câmera até a pessoa e mostra o recurso com as telas reais.
 * - roomStill(): quadros parados das salas para os cartões "Para quem".
 */

const FEATURES = STEPS.filter((s) => s.kind === 'feature')
const ROOM_IDS: RoomId[] = ['sala', 'teatro', 'empresa']

function useSize<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  const [size, setSize] = useState<{ w: number; h: number } | null>(null)
  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    const ro = new ResizeObserver(([e]) => setSize({ w: e.contentRect.width, h: e.contentRect.height }))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])
  return [ref, size] as const
}

function useMobile() {
  const [m, setM] = useState(false)
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)')
    const on = () => setM(mq.matches)
    on()
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])
  return m
}

export function HistoriaTour() {
  const manifests = useManifests()
  const reduce = !!useReducedMotion()
  const mobile = useMobile()
  const [i, setI] = useState(0)
  const [beat, setBeat] = useState<'a' | 'b'>('a')
  const [zoom, setZoom] = useState<Shot | null>(null)
  const [ref, size] = useSize<HTMLDivElement>()
  const step = FEATURES[i]
  const room = step.room

  // passos com dois momentos (a → b): o segundo aparece sozinho depois de um instante
  useEffect(() => {
    setBeat('a')
    if (!step.b || reduce) return
    const t = setTimeout(() => setBeat('b'), 1600)
    return () => clearTimeout(t)
  }, [i, step.b, reduce])

  const st: SceneState = beat === 'b' && step.b ? step.b : step.a
  const cam: Cam = mobile ? (beat === 'b' && step.camMb ? step.camMb : step.camM) : step.cam
  const lastOf = (r: RoomId) => [...FEATURES].reverse().find((s) => s.room === r)!
  const go = (k: number) => setI((k + FEATURES.length) % FEATURES.length)
  const inRoom = FEATURES.map((s, k) => ({ s, k })).filter((x) => x.s.room === room)

  return (
    <section id="na-pratica" aria-labelledby="na-pratica-title" className="space-deep relative isolate scroll-mt-16 overflow-hidden py-24 sm:py-32">
      <Space variant="band" stars={60} className="-z-10" />
      <div className="container-page">
        <p className="font-mono text-[12px] tracking-[0.12em] text-[#cfcce6] uppercase">Na prática</p>
        <h2 id="na-pratica-title" className="mt-3 max-w-3xl text-[2.4rem] leading-[1.05] font-semibold tracking-[-0.04em] text-balance text-white sm:text-[3.25rem]">
          Entre na sala e veja <span className="bg-[image:var(--cos-ai-light)] bg-clip-text text-transparent">quem está do outro lado</span>.
        </h2>
        <p className="mt-4 max-w-2xl text-lg text-[#cfcce6]">Escolha um momento. A câmera vai até a pessoa e mostra o que o celular dela mostra, com telas reais.</p>

        {/* salas */}
        <div role="group" aria-label="Escolha a sala" className="mt-10 flex flex-wrap gap-2">
          {ROOM_IDS.map((r) => (
            <button
              key={r}
              type="button"
              aria-pressed={r === room}
              onClick={() => setI(FEATURES.findIndex((s) => s.room === r))}
              className={cn(
                'min-h-11 rounded-full px-5 text-[15px] font-semibold transition-colors',
                r === room ? 'bg-white text-[#0b0a1a]' : 'text-white ring-1 ring-white/25 hover:bg-white/10',
              )}
            >
              {ROOMS[r].label}
            </button>
          ))}
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1fr)_28rem] lg:gap-8">
          {/* palco com a câmera */}
          <div
            ref={ref}
            aria-hidden="true"
            className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] bg-[#ECE7FF] shadow-[0_40px_80px_-30px_rgb(0_0_0/0.8)] ring-1 ring-white/15 md:aspect-[16/10] dark:bg-[#171A33]"
          >
            {size &&
              ROOM_IDS.map((r) => {
                const m = manifests[r]
                if (!m) return null
                const active = r === room
                const c = active ? cam : mobile ? lastOf(r).camM : lastOf(r).cam
                const t = solve(c, size.w, size.h, false)
                return (
                  <div key={r} className="absolute inset-0 transition-opacity duration-500 motion-reduce:transition-none" style={{ opacity: active ? 1 : 0 }}>
                    <div
                      className="absolute top-0 left-0 h-[900px] w-[1600px] origin-top-left transition-transform duration-[900ms] ease-[cubic-bezier(.65,0,.35,1)] motion-reduce:transition-none"
                      style={{ transform: `translate3d(${t.x}px,${t.y}px,0) scale(${t.s})`, ['--s' as string]: t.s }}
                    >
                      <Room id={r} m={m} st={active ? st : lastOf(r).a} all={FEATURES.filter((s) => s.room === r).flatMap((s) => (s.b ? [s.a, s.b] : [s.a]))} />
                    </div>
                  </div>
                )
              })}
            <span className="absolute bottom-3 left-3 rounded-full bg-white/90 px-2.5 py-1 font-mono text-[11px] font-semibold text-[#3d4466]">Ilustração</span>
          </div>

          {/* passos e legenda */}
          <div className="flex flex-col">
            <ol className="grid gap-1.5">
              {inRoom.map(({ s, k }) => (
                <li key={s.id}>
                  <button
                    type="button"
                    aria-current={k === i ? 'step' : undefined}
                    onClick={() => go(k)}
                    className={cn(
                      'flex min-h-12 w-full items-center gap-3 rounded-2xl px-4 text-left text-[15px] font-semibold transition-colors',
                      k === i ? 'bg-white/12 text-white ring-1 ring-white/25' : 'text-[#cfcce6] hover:bg-white/[0.06] hover:text-white',
                    )}
                  >
                    <span className={cn('size-2 shrink-0 rounded-full', k === i ? 'bg-[oklch(0.83_0.15_65)]' : 'bg-white/30')} aria-hidden="true" />
                    {s.title}
                  </button>
                </li>
              ))}
            </ol>

            <div aria-live="polite" className="mt-5 flex flex-1 gap-5 rounded-[1.5rem] bg-white p-6 text-[#1b1530] shadow-2xl dark:bg-[#1b1e38] dark:text-[#f1f0fa]">
              <div className="min-w-0 flex-1">
                <p className="font-mono text-[12px] font-semibold tracking-[0.08em] text-[oklch(0.45_0.22_295)] uppercase dark:text-[oklch(0.8_0.12_295)]">{step.eyebrow}</p>
                <h3 className="mt-2 text-[1.45rem] leading-tight font-semibold tracking-[-0.03em]">{step.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-[#4a4560] dark:text-[#c9c7e0]">{step.body}</p>
                {step.chip && <p className="mt-3 inline-flex rounded-full bg-[#ECE7FF] px-3 py-1 text-[13px] font-semibold text-[#1b1530] dark:bg-[#2A2D52] dark:text-[#f1f0fa]">{step.chip}</p>}
                {step.source?.map((s) => (
                  <p key={s} className="mt-3 font-mono text-[11px] text-[#5d5875] dark:text-[#a9a6c8]">
                    {s}
                  </p>
                ))}
              </div>
              <div className="flex shrink-0 flex-col gap-3 [&_figcaption]:whitespace-normal [&_figcaption]:text-center [&_figcaption]:text-[10px] [&_figcaption]:leading-3 [&_figure]:w-[5.75rem] [&_button]:rounded-[18px] [&_button]:border-[5px] [&_img]:rounded-[13px] [&_span.absolute]:size-7">
                {step.phones?.map((p) => <PhoneFig key={p.src} shot={p} onZoom={setZoom} />)}
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between gap-3">
              <button type="button" onClick={() => go(i - 1)} className="inline-flex min-h-11 items-center gap-2 rounded-full px-4 font-semibold text-white ring-1 ring-white/25 hover:bg-white/10">
                <ArrowLeft className="size-4" aria-hidden="true" /> Anterior
              </button>
              <span className="font-mono text-[12px] text-[#cfcce6]">
                {i + 1} de {FEATURES.length}
              </span>
              <button type="button" onClick={() => go(i + 1)} className="inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-4 font-semibold text-[#0b0a1a] hover:bg-white/90">
                Próximo <ArrowRight className="size-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
      <ZoomDialog shot={zoom} onClose={() => setZoom(null)} />
    </section>
  )
}

/** Quadro parado de uma sala (plano aberto, celulares acesos) para cartões. */
export function RoomStill({ room, className }: { room: RoomId; className?: string }) {
  const manifests = useManifests()
  const first = FEATURES.find((s) => s.room === room)!
  const cams: Record<RoomId, Cam> = {
    sala: { fx: 50, fy: 48, z: 1.15, ax: 50, ay: 50 },
    teatro: { fx: 50, fy: 52, z: 1.05, ax: 50, ay: 50 },
    empresa: { fx: 50, fy: 50, z: 1.15, ax: 50, ay: 50 },
  }
  return <StillFrame room={room} m={manifests[room]} st={first.b ?? first.a} cam={cams[room]} mobile={false} className={className} />
}
