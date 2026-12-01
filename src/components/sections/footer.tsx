import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ArrowRight, ExternalLink } from 'lucide-react'
import { asset } from '@/lib/asset'
import { cn } from '@/lib/utils'
import { Logo } from '@/components/logo'
import { site } from '@/content'
import { Sparkle, Stars } from '@/components/cosmos/space'
import { useHomeVariants } from '@/lab/home-lab'

/*
 * Rodapé (todas as páginas). Variantes no laboratório, controle "rodape" (referências de footer.design):
 *   marca        sitemap em colunas e a marca gigante cortada embaixo (Baseten, Trove)
 *   eclipse      um eclipse com coroa violeta, rosa e âmbar no centro; links em volta (Eclipse Space)
 *   horizonte    colunas em cima; a marca nasce atrás do horizonte de um planeta (Turion Space)
 *   cartao       sitemap num cartão de vidro com chamada e a equipe com fotos (Langchain, Tactile UI)
 *   constelacao  a equipe desenhada como uma constelação que cintila, ao lado dos links
 * A equipe aparece no rodapé desde que a seção Equipe saiu da página.
 */

const repoUrl = `https://github.com/${site.repo.owner}/${site.repo.name}`
const releasesUrl = `https://github.com/${site.releasesRepo.owner}/${site.releasesRepo.name}/releases`

type FootLink = { label: string; to: string; external?: boolean }
const PRODUCT: FootLink[] = [
  { label: 'Recursos', to: '/#recursos' },
  { label: 'Para quem', to: '/#para-quem' },
  { label: 'Exemplos', to: '/#exemplos' },
  { label: 'Perguntas frequentes', to: '/#faq' },
  { label: 'Quero testar', to: '/#contato' },
]
const PROJECT: FootLink[] = [
  { label: 'Baixar o app (beta)', to: '/download' },
  { label: 'Repositório no GitHub', to: repoUrl, external: true },
  { label: 'Documentação técnica', to: asset('tecnica/'), external: true },
  { label: 'Todos os releases', to: releasesUrl, external: true },
]
const TAGLINE = 'Seus slides falam. Agora a plateia responde.'

function FLink({ l, className }: { l: FootLink; className?: string }) {
  const cls = cn('inline-flex min-h-8 items-center gap-1 text-white/75 transition-colors hover:text-white', className)
  return l.external ? (
    <a href={l.to} target="_blank" rel="noopener noreferrer" className={cls}>
      {l.label}
      <ExternalLink className="size-3 opacity-60" aria-hidden="true" />
      <span className="sr-only"> (abre em nova aba)</span>
    </a>
  ) : (
    <Link to={l.to} className={cls}>
      {l.label}
    </Link>
  )
}

function Brand({ className }: { className?: string }) {
  return (
    <Link to="/" className={cn('inline-flex items-center gap-2 text-[17px] font-semibold', className)}>
      <Logo className="size-7" />
      <span>
        Apresenta<span className="text-[oklch(0.83_0.15_65)]">.ai</span>
      </span>
    </Link>
  )
}

function Column({ title, links }: { title: string; links: FootLink[] }) {
  return (
    <div>
      <h2 className="mb-3 text-xs font-semibold tracking-wide text-white/70 uppercase">{title}</h2>
      <ul className="space-y-1 text-sm">
        {links.map((l) => (
          <li key={l.label}>
            <FLink l={l} />
          </li>
        ))}
      </ul>
    </div>
  )
}

function TeamColumn() {
  return (
    <div>
      <h2 className="mb-3 text-xs font-semibold tracking-wide text-white/70 uppercase">Equipe</h2>
      <ul className="space-y-1.5 text-sm text-white/75">
        {site.team.map((m) => (
          <li key={m.github}>
            <a href={`https://github.com/${m.github}`} target="_blank" rel="noopener noreferrer" className="hover:text-white">
              {m.name}
              <span className="sr-only"> no GitHub (abre em nova aba)</span>
            </a>
          </li>
        ))}
        <li className="pt-1 text-white/60">Orientação: {site.advisor}</li>
      </ul>
    </div>
  )
}

function Legal({ className }: { className?: string }) {
  return (
    <div className={cn('flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-white/15 pt-6 text-sm text-white/70', className)}>
      <span>© 2026 {site.product.name} · Programa Centelha Alagoas</span>
      <span>{site.course}</span>
    </div>
  )
}

function Wordmark({ id, className }: { id: string; className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 1000 200" className={cn('block w-full', className)} preserveAspectRatio="xMidYMin meet">
      <defs>
        <linearGradient id={id} gradientUnits="userSpaceOnUse" x1="0" y1="40" x2="0" y2="150">
          <stop offset="0" stopColor="oklch(0.82 0.12 295)" stopOpacity="0.55" />
          <stop offset="0.6" stopColor="oklch(0.6 0.22 320)" stopOpacity="0.25" />
          <stop offset="1" stopColor="oklch(0.6 0.22 320)" stopOpacity="0" />
        </linearGradient>
      </defs>
      <g fontFamily="Geist, system-ui, sans-serif" fontWeight="700" fontSize="190" letterSpacing="-8" textAnchor="middle">
        <text x="500" y="150" textLength="980" lengthAdjust="spacing" fill="#0b0a1a">
          Apresenta.ai
        </text>
        <text x="500" y="149" textLength="980" lengthAdjust="spacing" fill="rgb(255 255 255 / 0.12)">
          Apresenta.ai
        </text>
        <text x="500" y="150" textLength="980" lengthAdjust="spacing" fill={`url(#${id})`}>
          Apresenta.ai
        </text>
      </g>
    </svg>
  )
}

function Shell({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <footer className={cn('cos-night-footer space-deep relative isolate overflow-hidden bg-[#0b0a1a] text-white', className)}>
      <Stars count={50} className="-z-10" />
      {children}
    </footer>
  )
}

/* ---------------------------------------------------------------- A · marca */

function FooterMark() {
  return (
    <Shell>
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-40 left-1/2 -z-10 h-80 w-[80%] -translate-x-1/2 rounded-[50%] bg-[oklch(0.46_0.26_295/0.45)] blur-[90px]" />
      <div className="container-page pt-14 pb-4">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <Brand />
            <p className="mt-3 max-w-xs text-sm text-white/70">{TAGLINE}</p>
          </div>
          <Column title="Produto" links={PRODUCT} />
          <Column title="Projeto" links={PROJECT} />
          <TeamColumn />
        </div>
        <Legal className="mt-10" />
      </div>
      {/* marca gigante cortada embaixo (~15% das letras), como o rodapé da Gamma */}
      <div aria-hidden="true" className="relative isolate mx-auto mt-6 max-w-[100rem] overflow-hidden px-4">
        <div className="aspect-[1000/130] overflow-hidden">
          <Wordmark id="foot-mark-a" />
        </div>
      </div>
    </Shell>
  )
}

/* ---------------------------------------------------------------- B · eclipse */

function FooterEclipse() {
  return (
    <Shell>
      <div className="container-page flex flex-col items-center pt-20 pb-8 text-center">
        <Brand />
        <p className="mt-3 text-[15px] text-white/75">{TAGLINE}</p>
        {/* o eclipse: disco escuro com coroa em degradê girando devagar */}
        <div aria-hidden="true" className="relative my-14 grid size-[clamp(200px,28vw,320px)] place-items-center">
          <div className="cos-eclipse-corona absolute inset-[-14%] rounded-full blur-2xl" />
          <div className="cos-eclipse-ring absolute inset-[-3%] rounded-full" />
          <div className="relative size-full rounded-full bg-[#07060f] shadow-[inset_0_0_40px_oklch(0.4_0.2_295/0.5)]" />
          <Sparkle className="absolute -top-6 right-[8%] size-4 text-[oklch(0.85_0.13_65)]" />
          <Sparkle className="absolute bottom-[4%] -left-8 size-3 text-[oklch(0.82_0.12_295)]" />
        </div>
        <nav aria-label="Rodapé">
          <ul className="flex flex-wrap justify-center gap-x-7 gap-y-1 text-[15px]">
            {[...PRODUCT, ...PROJECT].map((l) => (
              <li key={l.label}>
                <FLink l={l} />
              </li>
            ))}
          </ul>
        </nav>
        <p className="mt-8 max-w-2xl text-sm text-white/65">
          Feito por {site.team.map((m) => m.name.split(' ')[0]).join(', ').replace(/, ([^,]*)$/, ' e $1')}, com orientação do {site.advisor}.
        </p>
        <Legal className="mt-10 w-full" />
      </div>
    </Shell>
  )
}

/* ---------------------------------------------------------------- C · horizonte */

function FooterHorizon() {
  return (
    <Shell>
      <div className="container-page pt-14">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <Brand />
            <p className="mt-3 max-w-xs text-sm text-white/70">{TAGLINE}</p>
          </div>
          <Column title="Produto" links={PRODUCT} />
          <Column title="Projeto" links={PROJECT} />
          <TeamColumn />
        </div>
      </div>
      {/* a marca nasce atrás do horizonte: o planeta fica na frente e esconde a base das letras */}
      <div aria-hidden="true" className="relative mt-10 h-[clamp(11rem,22vw,22rem)] overflow-hidden">
        <div className="absolute inset-x-0 top-[10%] mx-auto max-w-[90rem] px-8 opacity-70 mix-blend-screen">
          <Wordmark id="foot-mark-c" />
        </div>
        <div className="absolute top-[52%] left-1/2 size-[260vw] -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_50%_0%,oklch(0.7_0.16_300/0.6),oklch(0.28_0.12_295)_2.5%,oklch(0.14_0.05_288)_9%,#0b0a1a_22%)] shadow-[0_-20px_80px_4px_oklch(0.6_0.22_300/0.55),0_-50px_140px_oklch(0.7_0.17_50/0.28),0_-6px_30px_oklch(0.68_0.2_345/0.5)]" />
      </div>
      <div className="relative container-page -mt-16 pb-6">
        <Legal className="border-white/10" />
      </div>
    </Shell>
  )
}

/* ---------------------------------------------------------------- D · cartão */

function FooterCard() {
  return (
    <Shell>
      <div aria-hidden="true" className="pointer-events-none absolute top-10 left-1/2 -z-10 h-96 w-[70%] -translate-x-1/2 rounded-[50%] bg-[oklch(0.46_0.26_295/0.3)] blur-[100px]" />
      <div className="container-page pt-14 pb-8">
        <div className="grid gap-10 rounded-[32px] bg-white/[0.05] p-7 ring-1 ring-white/12 backdrop-blur sm:p-10 lg:grid-cols-[1.3fr_1fr_1fr_1.3fr]">
          <div>
            <Brand />
            <p className="mt-3 max-w-xs text-sm text-white/70">{TAGLINE}</p>
            <p className="mt-6 inline-flex items-center gap-2 rounded-full bg-white/[0.06] px-3 py-1.5 text-[13px] text-white/80 ring-1 ring-white/12">
              <span className="relative flex size-2">
                <span className="absolute inset-0 animate-ping rounded-full bg-[oklch(0.75_0.17_150)] motion-reduce:hidden" />
                <span className="relative size-2 rounded-full bg-[oklch(0.7_0.17_150)]" />
              </span>
              Testes abertos para novos grupos
            </p>
          </div>
          <Column title="Produto" links={PRODUCT} />
          <Column title="Projeto" links={PROJECT} />
          <div className="rounded-[22px] bg-[linear-gradient(150deg,oklch(0.42_0.2_298),oklch(0.32_0.14_320))] p-6 ring-1 ring-white/15">
            <p className="text-[1.2rem] leading-snug font-semibold">Leve o Apresenta.ai para a sua sala.</p>
            <p className="mt-2 text-sm text-white/80">Professores, escolas e apresentadores.</p>
            <Link to="/#contato" className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-5 text-[15px] font-semibold text-[#1b1530] transition-transform hover:-translate-y-0.5">
              Quero testar <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
        <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <ul className="flex flex-wrap gap-1.5 sm:flex-nowrap sm:gap-0 sm:-space-x-2.5" aria-label="Equipe">
              {site.team.map((m) => (
                <li key={m.github}>
                  <a href={`https://github.com/${m.github}`} target="_blank" rel="noopener noreferrer" className="block rounded-full ring-2 ring-[#0b0a1a] transition-transform hover:-translate-y-1">
                    <img src={`https://github.com/${m.github}.png?size=80`} alt={`${m.name} no GitHub`} width={36} height={36} loading="lazy" className="size-9 rounded-full bg-white/10" />
                  </a>
                </li>
              ))}
            </ul>
            <p className="text-sm text-white/70">Equipe do IFAL, com orientação do {site.advisor}.</p>
          </div>
        </div>
        <Legal className="mt-8" />
      </div>
    </Shell>
  )
}

/* ---------------------------------------------------------------- E · constelação */

/* posições das estrelas (em %) no quadro da constelação; a última é a orientação */
const STARS_AT = [
  { x: 10, y: 62 },
  { x: 26, y: 30 },
  { x: 44, y: 54 },
  { x: 60, y: 20 },
  { x: 76, y: 46 },
  { x: 90, y: 74 },
]
const ADVISOR_AT = { x: 58, y: 84 }
/* no celular: zigue-zague descendo, com todos os nomes à direita da estrela */
const STARS_AT_NARROW = [
  { x: 8, y: 6 },
  { x: 42, y: 19 },
  { x: 8, y: 32 },
  { x: 42, y: 45 },
  { x: 8, y: 58 },
  { x: 42, y: 71 },
]
const ADVISOR_AT_NARROW = { x: 8, y: 90 }

function useWide() {
  const q = '(min-width: 640px)'
  const [wide, setWide] = useState(() => typeof window !== 'undefined' && window.matchMedia(q).matches)
  useEffect(() => {
    const m = window.matchMedia(q)
    const on = () => setWide(m.matches)
    m.addEventListener('change', on)
    return () => m.removeEventListener('change', on)
  }, [])
  return wide
}

function FooterConstellation() {
  const wide = useWide()
  const team = wide ? STARS_AT : STARS_AT_NARROW
  const adv = wide ? ADVISOR_AT : ADVISOR_AT_NARROW
  const pts = [...team, adv]
  return (
    <Shell>
      <div className="container-page grid gap-12 pt-16 pb-8 lg:grid-cols-[1fr_1.4fr]">
        <div className="grid content-start gap-10 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <Brand />
            <p className="mt-3 max-w-xs text-sm text-white/70">{TAGLINE}</p>
          </div>
          <Column title="Produto" links={PRODUCT} />
          <Column title="Projeto" links={PROJECT} />
        </div>
        <div>
          <h2 className="text-xs font-semibold tracking-wide text-white/70 uppercase">A tripulação</h2>
          <div className="relative mt-4 h-[440px] sm:h-[340px]">
            <svg aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full">
              <polyline points={team.map((p) => `${p.x},${p.y}`).join(' ')} fill="none" stroke="oklch(0.8 0.12 300 / 0.45)" strokeWidth="0.6" vectorEffect="non-scaling-stroke" strokeDasharray="3 4" />
              <polyline points={wide ? `${team[2].x},${team[2].y} ${adv.x},${adv.y} ${team[4].x},${team[4].y}` : `${team[5].x},${team[5].y} ${adv.x},${adv.y}`} fill="none" stroke="oklch(0.85 0.13 65 / 0.45)" strokeWidth="0.6" vectorEffect="non-scaling-stroke" strokeDasharray="3 4" />
            </svg>
            <ul className="absolute inset-0">
              {pts.map((p, i) => {
                const advisor = i === pts.length - 1
                const m = advisor ? null : site.team[i]
                const name = advisor ? site.advisor : m!.name
                const right = wide && p.x > 70
                return (
                  <li key={name} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${p.x}%`, top: `${p.y}%` }}>
                    <span
                      aria-hidden="true"
                      className={cn('cos-constellation-star block rounded-full', advisor ? 'size-3.5 bg-[oklch(0.88_0.13_70)]' : 'size-2.5 bg-white')}
                      style={{ animationDelay: `${i * -0.7}s` }}
                    />
                    <span className={cn('absolute top-1/2 -translate-y-1/2 text-[13px] leading-tight whitespace-nowrap', right ? 'right-5 text-right' : 'left-5', advisor ? 'font-semibold text-[oklch(0.9_0.1_70)]' : 'text-white/85')}>
                      {m ? (
                        <a href={`https://github.com/${m.github}`} target="_blank" rel="noopener noreferrer" className="hover:text-white hover:underline">
                          {name}
                          <span className="sr-only"> no GitHub (abre em nova aba)</span>
                        </a>
                      ) : (
                        <>
                          {name}
                          <span className="block text-[11px] font-normal text-white/60">orientação</span>
                        </>
                      )}
                    </span>
                  </li>
                )
              })}
            </ul>
          </div>
        </div>
      </div>
      <div className="container-page pb-6">
        <Legal />
      </div>
    </Shell>
  )
}

export function Footer() {
  const v = useHomeVariants()
  // as variantes só valem na página inicial; as outras páginas ficam com a marca (a atual)
  const home = useLocation().pathname === '/'
  const which = home ? v.rodape : 'marca'
  if (which === 'eclipse') return <FooterEclipse />
  if (which === 'horizonte') return <FooterHorizon />
  if (which === 'cartao') return <FooterCard />
  if (which === 'constelacao') return <FooterConstellation />
  return <FooterMark />
}
