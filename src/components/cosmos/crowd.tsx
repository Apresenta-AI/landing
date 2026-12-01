import { RefreshCw, Smartphone, WifiOff, type LucideIcon } from 'lucide-react'

/*
 * "Feito para a sala cheia", sem jargão: um número grande (3.000 pessoas) com uma plateia de pontos
 * que acende em onda, como celulares recebendo o slide ao mesmo tempo, e três frases simples ao lado.
 * A onda é só CSS (cos-crowd no index.css) e para com movimento reduzido.
 */

const POINTS: { icon: LucideIcon; title: string; body: string }[] = [
  {
    icon: RefreshCw,
    title: 'O slide muda para todos juntos',
    body: 'Você passa o slide e ele aparece no celular de cada pessoa na mesma hora, do fundo da sala à primeira fila.',
  },
  {
    icon: WifiOff,
    title: 'Funciona até sem internet',
    body: 'Sem sinal na escola? O seu computador abre a sala na rede Wi-Fi do lugar e os celulares entram pelo QR code. Com internet fraca, volta sozinho se a conexão cair.',
  },
  {
    icon: Smartphone,
    title: 'Nada para instalar',
    body: 'Sem app e sem conta. Quem assiste lê o QR code e já está dentro.',
  },
]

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
  return (
    <div className="mt-14 grid gap-5 lg:grid-cols-[1.1fr_1fr] lg:gap-6">
      <div className="relative overflow-hidden rounded-[28px] bg-white/[0.05] p-7 ring-1 ring-white/12 sm:p-10">
        <p className="bg-[image:var(--cos-ai-light)] bg-clip-text text-[clamp(4rem,9vw,7.5rem)] leading-none font-semibold tracking-[-0.05em] text-transparent">3.000</p>
        <p className="mt-3 max-w-[28ch] text-[18px] leading-snug text-white">pessoas acompanhando a mesma apresentação, cada uma no próprio celular.</p>
        <div className="mt-8 sm:mt-10">
          <CrowdDots />
        </div>
        <p className="mt-6 text-[14px] text-[#cfcce6]">No nosso teste de carga, em novembro de 2026.</p>
      </div>
      <ul className="grid gap-5 lg:gap-6">
        {POINTS.map((p) => (
          <li key={p.title} className="flex gap-5 rounded-[28px] bg-white/[0.05] p-6 ring-1 ring-white/12 sm:p-8">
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
