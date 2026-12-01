import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'motion/react'
import { Accessibility, BarChart3, Hand, Lock, Pause, Play, type LucideIcon } from 'lucide-react'
import { asset } from '@/lib/asset'
import { cn } from '@/lib/utils'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

/*
 * "Como funciona", em quatro gravações curtas do produto de verdade: uma sala do runtime com o
 * projetor, celulares de alunos e o celular do professor na mesma tela, com alunos roteirizados.
 * Abas do shadcn/ui; a aba seguinte entra sozinha quando o vídeo termina (para assim que a pessoa
 * escolhe uma aba ou pausa). Movimento reduzido: só o quadro final, sem tocar.
 * Gravações: .context/landing-redesign (script record.mjs no scratchpad da sessão).
 */

interface Demo {
  id: string
  icon: LucideIcon
  tab: string
  title: string
  body: string
  steps: string[]
  video: string
  poster: string
  alt: string
  dur: number
}

const DEMOS: Demo[] = [
  {
    id: 'interacao',
    icon: BarChart3,
    tab: 'A turma toda responde',
    title: 'Cada voto aparece no projetor na hora.',
    body: 'Enquetes, quiz e mural no meio da apresentação. Quem assiste responde no próprio celular, e o projetor mostra só o total da sala.',
    steps: ['Ana e Bruno votam no celular', 'As barras crescem no projetor', 'Ninguém vê quem votou em quê'],
    video: 'assets/demo/poll.mp4',
    poster: 'assets/demo/poll.jpg',
    dur: 10,
    alt: 'Gravação: dois alunos votam na enquete pelo celular e os resultados aparecem no projetor, em porcentagem e sem nomes.',
  },
  {
    id: 'feedback',
    icon: Hand,
    tab: 'O que a turma sente, na hora',
    title: 'Se alguém se perdeu, você fica sabendo.',
    body: 'Um toque em “Explicar mais devagar” chega ao seu celular como uma contagem, sem nomes. A aula não para e ninguém precisa levantar a mão.',
    steps: ['Ana toca em “Explicar mais devagar”', 'O celular do professor conta: 2', 'O projetor não mostra nada'],
    video: 'assets/demo/sinais.mp4',
    poster: 'assets/demo/sinais.jpg',
    dur: 7,
    alt: 'Gravação: uma aluna toca em “Explicar mais devagar” e o celular do professor passa a mostrar “Explicar mais devagar: 2”.',
  },
  {
    id: 'anonimo',
    icon: Lock,
    tab: 'Perguntar sem se expor',
    title: 'A dúvida chega, mesmo de quem não falaria.',
    body: 'Antes de enviar, a pessoa escolhe quem vê. Com “Só o professor”, a pergunta vai direto para o seu celular. Para alunos tímidos, ansiosos ou com TEA, a dúvida deixa de ficar guardada.',
    steps: ['Ana escreve e escolhe “Só o professor”', 'A pergunta chega ao celular do professor', 'A turma e o projetor não veem'],
    video: 'assets/demo/pergunta.mp4',
    poster: 'assets/demo/pergunta.jpg',
    dur: 9,
    alt: 'Gravação: uma aluna escreve uma pergunta, escolhe “Só o professor” e ela aparece como nova no celular do professor.',
  },
  {
    id: 'leitor',
    icon: Accessibility,
    tab: 'Acessível com leitor de tela',
    title: 'O mesmo slide, lido em voz alta.',
    body: 'No modo leitor de tela, o slide vira texto organizado por títulos para VoiceOver, TalkBack e NVDA. Em baixa visão, ele amplia com letra grande. Cada pessoa escolhe no próprio celular.',
    steps: ['Um celular no modo leitor de tela', 'Outro em baixa visão', 'A legenda mostra o que o leitor lê'],
    video: 'assets/demo/leitor.mp4',
    poster: 'assets/demo/leitor.jpg',
    dur: 12,
    alt: 'Gravação: o mesmo slide em dois celulares, um no modo leitor de tela, com o foco passando de título em título, e outro em baixa visão.',
  },
]

function Player({ d, active, playing, onEnded }: { d: Demo; active: boolean; playing: boolean; onEnded: () => void }) {
  const ref = useRef<HTMLVideoElement>(null)
  useEffect(() => {
    const v = ref.current
    if (!v) return
    if (active && playing) {
      v.currentTime = 0
      v.play().catch(() => {})
    } else v.pause()
  }, [active, playing])
  return (
    <video
      ref={ref}
      src={asset(d.video)}
      poster={asset(d.poster)}
      muted
      playsInline
      preload={active ? 'auto' : 'none'}
      onEnded={onEnded}
      aria-label={d.alt}
      className="block aspect-video w-full rounded-[1.25rem] bg-[#0b0a1a] object-cover"
    />
  )
}

export function HowItWorks() {
  const reduce = !!useReducedMotion()
  const [tab, setTab] = useState(DEMOS[0].id)
  const [auto, setAuto] = useState(true)
  const [playing, setPlaying] = useState(true)
  const live = playing && !reduce
  const next = () => {
    if (!auto) return
    const i = DEMOS.findIndex((d) => d.id === tab)
    setTab(DEMOS[(i + 1) % DEMOS.length].id)
  }
  return (
    <Tabs
      value={tab}
      onValueChange={(v) => {
        setTab(v)
        setAuto(false)
      }}
      orientation="vertical"
      className="grid gap-8 lg:grid-cols-[minmax(0,24rem)_minmax(0,1fr)] lg:gap-12"
    >
      <TabsList aria-label="Como funciona" className="flex h-auto w-full flex-col items-stretch gap-2 bg-transparent p-0">
        {DEMOS.map((d) => (
          <TabsTrigger
            key={d.id}
            value={d.id}
            className="group relative h-auto w-full flex-col items-start justify-start gap-2 overflow-hidden rounded-2xl border border-transparent bg-transparent px-5 py-4 text-left whitespace-normal text-[#4a4560] shadow-none transition-colors hover:bg-white/70 data-[state=active]:border-[#e6e1f3] data-[state=active]:bg-white data-[state=active]:text-[#1b1530] data-[state=active]:shadow-[0_12px_30px_-16px_rgb(30_20_60/0.35)]"
          >
            <span className="flex items-center gap-3 text-[17px] font-semibold">
              <span className="grid size-9 shrink-0 place-items-center rounded-full bg-[#ece7ff] text-[oklch(0.45_0.22_295)] group-data-[state=active]:bg-[oklch(0.55_0.24_295)] group-data-[state=active]:text-white">
                <d.icon className="size-[18px]" aria-hidden="true" />
              </span>
              {d.tab}
            </span>
            <span className="hidden pl-12 text-[15px] leading-relaxed font-normal text-[#4a4560] group-data-[state=active]:block">{d.body}</span>
            {/* barra de progresso da aba ativa (decorativa) */}
            <span aria-hidden="true" className="absolute inset-x-5 bottom-0 hidden h-[3px] overflow-hidden rounded-full bg-[#ece7ff] group-data-[state=active]:block">
              <span
                key={`${tab}-${live && auto}`}
                className={cn('block h-full origin-left bg-[oklch(0.55_0.24_295)]', live && auto ? 'animate-[cos-progress_var(--dur)_linear_forwards]' : 'scale-x-100')}
                style={{ ['--dur' as string]: `${d.dur}s` }}
              />
            </span>
          </TabsTrigger>
        ))}
      </TabsList>

      {DEMOS.map((d) => (
        <TabsContent key={d.id} value={d.id} forceMount className="mt-0 data-[state=inactive]:hidden">
          <figure className="space-deep relative overflow-hidden rounded-[1.75rem] p-2 shadow-[0_40px_80px_-30px_rgb(11_10_26/0.6)] ring-1 ring-black/5 sm:p-3">
            <Player d={d} active={tab === d.id} playing={live} onEnded={next} />
            {!reduce && (
              <button
                type="button"
                onClick={() => setPlaying((p) => !p)}
                aria-pressed={!playing}
                className="absolute right-5 bottom-5 inline-flex min-h-11 items-center gap-2 rounded-full bg-[#0b0a1a]/70 px-4 text-[14px] font-semibold text-white ring-1 ring-white/20 backdrop-blur hover:bg-[#0b0a1a]/85"
              >
                {playing ? <Pause className="size-4" aria-hidden="true" /> : <Play className="size-4" aria-hidden="true" />}
                {playing ? 'Pausar vídeo' : 'Tocar vídeo'}
              </button>
            )}
          </figure>
          <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <h3 className="max-w-md text-[1.6rem] leading-tight font-semibold tracking-[-0.03em] text-[#1b1530]">{d.title}</h3>
            <ol className="grid gap-2 text-[15px] text-[#4a4560] sm:max-w-xs">
              {d.steps.map((s, i) => (
                <li key={s} className="flex gap-2.5">
                  <span className="grid size-6 shrink-0 place-items-center rounded-full bg-[#ece7ff] text-[12px] font-bold text-[oklch(0.45_0.22_295)]">{i + 1}</span>
                  {s}
                </li>
              ))}
            </ol>
          </div>
          <p className="mt-4 font-mono text-[12px] text-[#5d5875]">Gravação real do Apresenta.ai. Os nomes dos alunos são de exemplo.</p>
        </TabsContent>
      ))}
    </Tabs>
  )
}
