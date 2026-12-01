import { RefreshCw, Smartphone, WifiOff, type LucideIcon } from 'lucide-react'
import { useMsgs } from '@/i18n'

/*
 * "Feito para a sala cheia", sem jargão: um número grande (3.000 pessoas) com uma plateia de pontos
 * que acende em onda, como celulares recebendo o slide ao mesmo tempo, e três frases simples ao lado.
 * A onda é só CSS (cos-crowd no index.css) e para com movimento reduzido.
 */

/** Ícones das três frases (na mesma ordem de `points` em CROWD_MSGS); o id fica estável entre idiomas. */
const POINT_ICONS: { id: string; icon: LucideIcon }[] = [
  { id: 'sync', icon: RefreshCw },
  { id: 'offline', icon: WifiOff },
  { id: 'install', icon: Smartphone },
]

const CROWD_MSGS = {
  pt: {
    big: '3.000',
    people: 'pessoas acompanhando a mesma apresentação, cada uma no próprio celular.',
    note: 'No nosso teste de carga, em novembro de 2026.',
    points: [
      {
        title: 'O slide muda para todos juntos',
        body: 'Você passa o slide e ele aparece no celular de cada pessoa na mesma hora, do fundo da sala à primeira fila.',
      },
      {
        title: 'Funciona até sem internet',
        body: 'Sem sinal na escola? O seu computador abre a sala na rede Wi-Fi do lugar e os celulares entram pelo QR code. Com internet fraca, volta sozinho se a conexão cair.',
      },
      {
        title: 'Nada para instalar',
        body: 'Sem app e sem conta. Quem assiste lê o QR code e já está dentro.',
      },
    ],
  },
  en: {
    big: '3,000',
    people: 'people following the same presentation, each on their own phone.',
    note: 'In our load test, November 2026.',
    points: [
      {
        title: 'Every phone changes slide at once',
        body: 'You move to the next slide and it shows up on everyone’s phone at the same moment, from the back row to the front.',
      },
      {
        title: 'Works even without internet',
        body: 'No signal at school? Your computer opens the room on the local Wi-Fi and phones join through the QR code. On a weak connection, it reconnects on its own if the signal drops.',
      },
      {
        title: 'Nothing to install',
        body: 'No app, no account. The audience scans the QR code and they’re in.',
      },
    ],
  },
  es: {
    big: '3.000',
    people: 'personas siguiendo la misma presentación, cada una en su propio celular.',
    note: 'En nuestra prueba de carga, en noviembre de 2026.',
    points: [
      {
        title: 'La diapositiva cambia para todos a la vez',
        body: 'Pasas la diapositiva y aparece en el celular de cada persona al mismo tiempo, de la última fila a la primera.',
      },
      {
        title: 'Funciona incluso sin internet',
        body: '¿Sin señal en la escuela? Tu computadora abre la sala en la red Wi-Fi del lugar y los celulares entran por el código QR. Con internet débil, se reconecta solo si se cae la conexión.',
      },
      {
        title: 'Nada que instalar',
        body: 'Sin app y sin cuenta. Quien asiste lee el código QR y ya está dentro.',
      },
    ],
  },
}

const COLS = 32
const ROWS = 10

function CrowdDots() {
  return (
    <div aria-hidden="true" className="grid gap-[5px] sm:gap-[7px]" style={{ gridTemplateColumns: `repeat(${COLS}, minmax(0, 1fr))` }}>
      {Array.from({ length: COLS * ROWS }, (_, i) => {
        const c = i % COLS
        const r = Math.floor(i / COLS)
        // onda do centro para as bordas, como o slide saindo do projetor
        const d = Math.hypot(c - COLS / 2, (r - ROWS / 2) * 1.6)
        return <span key={i} className="cos-crowd aspect-square rounded-full" style={{ animationDelay: `${(d * 0.06).toFixed(2)}s` }} />
      })}
    </div>
  )
}

export function Crowd() {
  const t = useMsgs(CROWD_MSGS)
  const points = POINT_ICONS.map((p, i) => ({ ...p, ...t.points[i] }))
  return (
    <div className="mt-14 grid gap-5 lg:grid-cols-[1.1fr_1fr] lg:gap-6">
      <div className="relative overflow-hidden rounded-[28px] bg-white/[0.05] p-7 ring-1 ring-white/12 sm:p-10">
        <p className="bg-[image:var(--cos-ai-light)] bg-clip-text text-[clamp(4rem,9vw,7.5rem)] leading-none font-semibold tracking-[-0.05em] text-transparent">{t.big}</p>
        <p className="mt-3 max-w-[28ch] text-[18px] leading-snug text-white">{t.people}</p>
        <div className="mt-8 sm:mt-10">
          <CrowdDots />
        </div>
        <p className="mt-6 text-[14px] text-[#cfcce6]">{t.note}</p>
      </div>
      <ul className="grid gap-5 lg:gap-6">
        {points.map((p) => (
          <li key={p.id} className="flex gap-5 rounded-[28px] bg-white/[0.05] p-6 ring-1 ring-white/12 sm:p-8">
            <span className="grid size-12 shrink-0 place-items-center rounded-full bg-[oklch(0.55_0.24_295)] text-white shadow-[0_10px_24px_-10px_oklch(0.55_0.24_295/0.9)]">
              <p.icon className="size-[22px]" aria-hidden="true" />
            </span>
            <div>
              <h3 className="text-[1.3rem] leading-tight font-semibold tracking-[-0.02em] text-white">{p.title}</h3>
              <p className="mt-2 text-[16px] leading-relaxed text-[#cfcce6]">{p.body}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
