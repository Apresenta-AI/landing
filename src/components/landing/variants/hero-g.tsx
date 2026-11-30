import { useEffect, useId, useState } from 'react'
import { useReducedMotion } from 'motion/react'
import { ArrowRight, ChevronRight, Pause, Play, X } from 'lucide-react'
import { asset } from '@/lib/asset'
import { cn } from '@/lib/utils'
import { hero } from '@/content/landing'
import { Phone } from '../devices'

/*
 * Hero G: cenas ilustradas e interativas (sala de aula, palestra, empresa).
 * Cada cena vem em camadas (public/assets/scenes/<cena>/) com um manifest.json de
 * coordenadas num quadro de 1600×900. O slide real vai na tela; os celulares da
 * plateia acendem um a um e cada pessoa é um botão que abre o que o celular dela
 * mostra (telas reais da Oficina ADT, DLW Rio e Electron). Clicar na tela passa o
 * slide. As cenas são ilustrações geradas, marcadas como "Ilustração".
 */

interface Rect {
  x: number
  y: number
  w: number
  h: number
}
interface Manifest {
  canvas: { width: number; height: number }
  stackOrder: string[]
  darkMode?: { replace?: Record<string, string> }
  screen: Rect
  presenter: { box: Rect }
  people: { id: string; layer: string; box: Rect; phoneScreen: Rect }[]
}

interface Moment {
  shot: string
  label: string
  detail: string
}

const SCENES: {
  id: 'sala' | 'teatro' | 'empresa'
  label: string
  slides: { src: string; alt: string }[]
  moments: Moment[]
}[] = [
  {
    id: 'sala',
    label: 'Sala de aula',
    slides: [
      { src: 'assets/decks/proj-hero.jpg', alt: 'Enquete “O que te trouxe a esta oficina?” com 6 de 6 respostas.' },
      { src: 'assets/decks/oficina-capa.jpg', alt: 'Capa da Oficina ADT Studio.' },
      { src: 'assets/decks/oficina-enquete.jpg', alt: 'A mesma enquete antes dos votos.' },
    ],
    moments: [
      { shot: 'assets/decks/phone-poll.jpg', label: 'Votou na enquete', detail: 'O voto aparece no projetor só como total da sala.' },
      { shot: 'assets/decks/phone-ask.jpg', label: 'Só o professor vê', detail: 'A pergunta vai direto para o celular de quem apresenta.' },
      { shot: 'assets/decks/phone-slow.jpg', label: 'Explicar mais devagar', detail: 'Um toque avisa, sem interromper e sem expor ninguém.' },
      { shot: 'assets/decks/phone-reader.jpg', label: 'Leitor de tela', detail: 'A aula vira texto por títulos para VoiceOver, TalkBack e NVDA.' },
      { shot: 'assets/decks/phone-calm.jpg', label: 'Modo calmo', detail: 'Fundo creme, leitura facilitada e nada se mexendo sozinho.' },
    ],
  },
  {
    id: 'teatro',
    label: 'Palestra',
    slides: [
      { src: 'assets/decks/dlw-capa.jpg', alt: 'Capa da palestra na Digital Learning Week Rio 2026.' },
      { src: 'assets/decks/dlw-taxonomia.jpg', alt: 'Slide sobre imersividade e aprendizagem ativa.' },
    ],
    moments: [
      { shot: 'assets/decks/phone-dlw.jpg', label: 'Acompanha em inglês', detail: 'Cada pessoa escolhe o idioma no próprio celular.' },
      { shot: 'assets/decks/phone-ask.jpg', label: 'Pergunta moderada', detail: 'No modo palestra, você aprova antes de aparecer.' },
      { shot: 'assets/decks/phone-slow.jpg', label: 'Explicar mais devagar', detail: 'O palestrante vê a contagem, sem nomes.' },
      { shot: 'assets/decks/phone-lowvision.jpg', label: 'Baixa visão', detail: 'Slide ampliado, descrição em letra grande e leitura em voz alta.' },
      { shot: 'assets/decks/phone-poll.jpg', label: 'Votou', detail: 'Milhares de celulares na mesma sala: 3.000 no teste de carga.' },
    ],
  },
  {
    id: 'empresa',
    label: 'Empresa',
    slides: [
      { src: 'assets/decks/electron-enquete.jpg', alt: 'Enquete “Você já ouviu falar de Electron?”.' },
      { src: 'assets/decks/electron-capa.jpg', alt: 'Capa do seminário de Electron.' },
    ],
    moments: [
      { shot: 'assets/decks/phone-electron.jpg', label: 'Respondeu a enquete', detail: 'Escuta da equipe enquanto você apresenta.' },
      { shot: 'assets/decks/phone-board.jpg', label: 'Escreveu no mural', detail: 'Ideias sem o nome do autor no projetor.' },
      { shot: 'assets/decks/phone-ask.jpg', label: 'Pergunta só para você', detail: 'Ninguém mais vê, nem no projetor.' },
      { shot: 'assets/decks/phone-reader.jpg', label: 'Leitor de tela', detail: 'Acessível para toda a equipe, sem preparar outra versão.' },
    ],
  },
]

const pct = (v: number, of: number) => `${(v / of) * 100}%`

function useManifest(id: string) {
  const [m, setM] = useState<Manifest | null>(null)
  useEffect(() => {
    let alive = true
    fetch(asset(`assets/scenes/${id}/manifest.json`))
      .then((r) => r.json())
      .then((j) => alive && setM(j))
      .catch(() => alive && setM(null))
    return () => {
      alive = false
    }
  }, [id])
  return m
}

function Stage({ sceneIndex, playing }: { sceneIndex: number; playing: boolean }) {
  const scene = SCENES[sceneIndex]
  const m = useManifest(scene.id)
  const reduce = !!useReducedMotion()
  const uid = useId()
  const [slide, setSlide] = useState(0)
  const [open, setOpen] = useState<number | null>(null)
  const [lit, setLit] = useState(reduce ? 99 : 0)

  useEffect(() => {
    setSlide(0)
    setOpen(null)
    setLit(reduce ? 99 : 0)
  }, [sceneIndex, reduce])

  // Os celulares acendem um a um, uma vez (para quando pausado; tudo aceso com movimento reduzido).
  useEffect(() => {
    if (reduce || !playing || !m) return
    if (lit >= m.people.length) return
    const t = setTimeout(() => setLit((n) => n + 1), lit === 0 ? 700 : 650)
    return () => clearTimeout(t)
  }, [lit, playing, reduce, m])

  if (!m) return <div className="aspect-[16/9] w-full rounded-[1.5rem] bg-muted" aria-hidden="true" />
  const W = m.canvas.width
  const H = m.canvas.height
  const box = (r: Rect) => ({ left: pct(r.x, W), top: pct(r.y, H), width: pct(r.w, W), height: pct(r.h, H) })
  const dark = m.darkMode?.replace ?? {}
  const people = m.people.slice(0, scene.moments.length)
  const active = open !== null ? scene.moments[open] : null

  return (
    <div className="relative">
      <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[1.5rem] border border-border bg-card shadow-[0_40px_80px_-30px_rgb(27_34_64/0.4)] dark:shadow-none">
        {m.stackOrder.map((f) => (
          <span key={f} aria-hidden="true">
            <img
              src={asset(`assets/scenes/${scene.id}/${f}`)}
              alt=""
              className={cn('pointer-events-none absolute inset-0 size-full select-none', dark[f] && 'dark:hidden')}
              draggable={false}
            />
            {dark[f] && (
              <img
                src={asset(`assets/scenes/${scene.id}/${dark[f]}`)}
                alt=""
                className="pointer-events-none absolute inset-0 hidden size-full select-none dark:block"
                draggable={false}
              />
            )}
            {f === 'screen.svg' && (
              <img
                key={scene.slides[slide].src}
                src={asset(scene.slides[slide].src)}
                alt=""
                className="pointer-events-none absolute animate-in fade-in object-cover duration-500 motion-reduce:animate-none"
                style={box(m.screen)}
              />
            )}
          </span>
        ))}

        {/* telas dos celulares: acendem e mostram a tela real */}
        {people.map((p, i) => (
          <img
            key={p.id}
            aria-hidden="true"
            src={asset(scene.moments[i].shot)}
            alt=""
            className={cn(
              'pointer-events-none absolute rounded-[3px] object-cover object-top transition-[opacity,box-shadow] duration-500 motion-reduce:transition-none',
              i < lit ? 'opacity-100 shadow-[0_0_14px_3px_rgb(255_169_77/0.75)]' : 'opacity-0',
              open === i && 'shadow-[0_0_0_3px_#5b4bc4,0_0_18px_4px_rgb(91_75_196/0.6)]',
            )}
            style={box(p.phoneScreen)}
          />
        ))}

        {/* a tela do projetor é um botão: passa o slide */}
        <button
          type="button"
          onClick={() => setSlide((s) => (s + 1) % scene.slides.length)}
          className="group absolute rounded-sm focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring"
          style={box(m.screen)}
          aria-label={`Passar o slide (${slide + 1} de ${scene.slides.length}): ${scene.slides[slide].alt}`}
        >
          <span className="absolute -right-2 -bottom-3 inline-flex items-center gap-1 rounded-full bg-band px-2.5 py-1 text-[0.72rem] font-semibold text-band-foreground opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 sm:text-xs">
            Passar slide <ChevronRight className="size-3.5" aria-hidden="true" />
          </span>
        </button>

        {/* cada pessoa é um botão que abre o celular dela */}
        {people.map((p, i) => (
          <button
            key={p.id}
            type="button"
            aria-label={`Ver o celular: ${scene.moments[i].label}`}
            aria-expanded={open === i}
            aria-controls={`${uid}-card`}
            onClick={() => setOpen(open === i ? null : i)}
            onMouseEnter={() => setOpen(i)}
            className="absolute rounded-2xl focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring"
            style={box(p.box)}
          />
        ))}

        <span className="absolute bottom-3 left-3 rounded-full bg-card/90 px-2.5 py-1 font-mono text-[0.7rem] font-semibold text-muted-foreground ring-1 ring-border">
          Ilustração
        </span>
      </div>

      {/* cartão com o celular de verdade da pessoa escolhida */}
      <div id={`${uid}-card`} aria-live="polite">
        {active && open !== null && (
          <div
            className={cn(
              'z-20 mt-4 flex items-start gap-4 rounded-2xl border border-border bg-card p-4 shadow-[0_24px_48px_-20px_rgb(27_34_64/0.45)] animate-in fade-in zoom-in-95 duration-200 motion-reduce:animate-none',
              'md:absolute md:mt-0 md:w-80',
            )}
            style={
              typeof window !== 'undefined' && window.innerWidth >= 768
                ? (() => {
                    const p = people[open].box
                    const right = p.x + p.w / 2 > W / 2
                    return {
                      top: pct(Math.min(p.y - 40, H - 420), H),
                      ...(right ? { right: pct(W - p.x + 12, W) } : { left: pct(p.x + p.w + 12, W) }),
                    }
                  })()
                : undefined
            }
          >
            <Phone src={active.shot} alt={`Tela real do celular: ${active.label}.`} className="w-24 shrink-0 border-[4px]" />
            <div className="min-w-0 flex-1">
              <p className="text-[0.95rem] font-bold">{active.label}</p>
              <p className="mt-1 text-sm text-muted-foreground">{active.detail}</p>
              <p className="mt-3 font-mono text-[0.7rem] text-muted-foreground">Tela real · {scene.id === 'teatro' ? 'DLW Rio' : scene.id === 'empresa' ? 'Electron e Oficina ADT' : 'Oficina ADT'}</p>
            </div>
            <button type="button" onClick={() => setOpen(null)} className="grid size-8 shrink-0 place-items-center rounded-full hover:bg-muted" aria-label="Fechar">
              <X className="size-4" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export function HeroG() {
  const [i, setI] = useState(0)
  const reduce = !!useReducedMotion()
  const [playing, setPlaying] = useState(true)
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden pt-32 pb-20 sm:pt-40">
      <div aria-hidden="true" className="pointer-events-none absolute top-0 left-1/2 -z-10 h-[36rem] w-[64rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,var(--fill-lilac),transparent)]" />
      <div className="container-page text-center">
        <h1 id="hero-title" className="mx-auto max-w-5xl text-[2.6rem] leading-[1] font-extrabold tracking-[-0.045em] text-balance sm:text-7xl">
          Seus slides falam. <span className="text-link">Agora a plateia responde.</span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground text-pretty sm:text-xl">
          {hero.lead} <span className="font-semibold text-foreground">{hero.a11y}</span>
        </p>
        <div className="mt-9 flex flex-col items-center gap-3">
          <a
            href={hero.primary.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-14 items-center gap-2 rounded-full bg-primary px-8 text-[17px] font-bold text-primary-foreground shadow-[0_14px_30px_-12px_rgb(255_169_77/0.9)] hover:bg-primary-hover"
          >
            {hero.primary.label}
            <ArrowRight className="size-5" aria-hidden="true" />
            <span className="sr-only"> (abre em nova aba)</span>
          </a>
          <a href={hero.secondary.href} className="font-bold text-link underline-offset-4 hover:underline">
            ou {hero.secondary.label.toLowerCase()}
          </a>
        </div>
      </div>

      <div className="container-page mt-14">
        <div className="mx-auto max-w-6xl">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div role="group" aria-label="Escolha a sala" className="flex flex-wrap gap-2">
              {SCENES.map((s, j) => (
                <button
                  key={s.id}
                  type="button"
                  aria-pressed={j === i}
                  onClick={() => setI(j)}
                  className={cn(
                    'min-h-11 rounded-full border px-4 text-[0.95rem] font-bold transition-colors',
                    j === i ? 'border-foreground bg-foreground text-background' : 'border-input/60 bg-card hover:bg-muted',
                  )}
                >
                  {s.label}
                </button>
              ))}
            </div>
            <p className="text-sm text-muted-foreground">Toque numa pessoa para ver o celular dela. Toque na tela para passar o slide.</p>
            {!reduce && (
              <button
                type="button"
                onClick={() => setPlaying((p) => !p)}
                className="inline-flex min-h-10 items-center gap-2 rounded-full border border-input/60 bg-card px-4 text-sm font-semibold"
              >
                {playing ? <Pause className="size-4" aria-hidden="true" /> : <Play className="size-4" aria-hidden="true" />}
                {playing ? 'Pausar' : 'Continuar'}
              </button>
            )}
          </div>
          <p className="sr-only" aria-live="polite">
            Sala: {SCENES[i].label}
          </p>
          <Stage key={SCENES[i].id} sceneIndex={i} playing={playing} />
        </div>
      </div>
    </section>
  )
}
