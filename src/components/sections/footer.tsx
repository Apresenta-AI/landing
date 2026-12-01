import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ArrowRight, ArrowUp, ChevronLeft, ChevronRight, ExternalLink, LayoutGrid, MessageSquare, Monitor, PenLine, SlidersHorizontal } from 'lucide-react'
import { asset } from '@/lib/asset'
import { cn } from '@/lib/utils'
import { Logo } from '@/components/logo'
import { site } from '@/content'
import { Sparkle, Stars } from '@/components/cosmos/space'
import { useHomeVariants } from '@/lab/home-lab'
import { FooterDeck } from './footer-deck'

/*
 * Rodapé (todas as páginas). Variantes no laboratório, controle "rodape" (referências de footer.design):
 *   marca        sitemap em colunas e a marca gigante cortada embaixo (Baseten, Trove)
 *   eclipse      um eclipse com coroa violeta, rosa e âmbar no centro; links em volta (Eclipse Space)
 *   horizonte    colunas em cima; a marca nasce atrás do horizonte de um planeta (Turion Space)
 *   cartao       sitemap num cartão de vidro com chamada e a equipe com fotos (Langchain, Tactile UI)
 *   constelacao  a equipe desenhada como uma constelação que cintila, ao lado dos links
 *   sala         minimalista: marca e links centralizados; embaixo, a plateia em silhueta vendo um slide do Apresenta.ai
 *   paisagem     cartão com os links sobre um slide de encerramento em largura total (Leedlime, Glossar)
 *   deck         uma apresentação em largura total, com ilha e dock do runtime (footer-deck.tsx)
 *   slide        o último slide ("Obrigado!", 7 / 7) e o roteiro da página como miniaturas de slides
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

/* ---------------------------------------------------------------- F · slide */

/* o roteiro da página como miniaturas de slides: cada uma leva à seção */
const OUTLINE = [
  { n: 1, title: 'Recursos', to: '/#recursos', img: 'assets/hero/oficina-adt-15.jpg' },
  { n: 2, title: 'Para quem', to: '/#para-quem', img: 'assets/hero/oficina-adt-06.jpg' },
  { n: 3, title: 'Exemplos', to: '/#exemplos', img: 'assets/hero/dlw-rio-01.jpg' },
  { n: 4, title: 'Sala cheia', to: '/#numeros', img: 'assets/hero/electron-02.jpg' },
  { n: 5, title: 'Perguntas frequentes', to: '/#faq', img: 'assets/hero/oficina-adt-64.jpg' },
  { n: 6, title: 'Quero testar', to: '/#contato', img: 'assets/decks/ap-capa.jpg' },
]
const LAST = OUTLINE.length + 1

function FooterSlide() {
  return (
    <Shell>
      <div aria-hidden="true" className="pointer-events-none absolute top-24 left-1/2 -z-10 h-[28rem] w-[70%] -translate-x-1/2 rounded-[50%] bg-[oklch(0.46_0.26_295/0.35)] blur-[110px]" />
      <div className="container-page pt-16 pb-8">
        {/* o último slide da apresentação */}
        <div className="relative mx-auto max-w-5xl overflow-hidden rounded-[22px] bg-[radial-gradient(120%_90%_at_85%_10%,oklch(0.36_0.16_300),oklch(0.2_0.08_285)_50%,oklch(0.14_0.05_282))] shadow-[0_50px_120px_-40px_oklch(0.2_0.25_295/0.9)] ring-1 ring-white/15 sm:aspect-video">
          <Stars count={40} className="opacity-70" />
          <div className="relative flex h-full flex-col p-6 sm:p-10 lg:p-14">
            <div className="flex items-center justify-between gap-4 font-mono text-[12px] tracking-[0.08em] text-white/70 uppercase">
              <span>Apresenta.ai · encerramento</span>
              <span>
                {LAST} / {LAST}
              </span>
            </div>
            <div className="mt-8 grid flex-1 items-center gap-8 sm:mt-4 md:grid-cols-[1.3fr_1fr]">
              <div>
                <h2 className="bg-[image:var(--cos-ai-light)] bg-clip-text text-[clamp(3.25rem,8vw,6.5rem)] leading-[1.1] pb-1 font-semibold tracking-[-0.05em] text-transparent">Obrigado!</h2>
                <p className="mt-4 max-w-md text-[clamp(1rem,1.6vw,1.25rem)] text-white/80">{TAGLINE}</p>
                <p className="mt-6 text-sm text-white/65">
                  {site.team.map((m) => m.name.split(' ')[0]).join(', ').replace(/, ([^,]*)$/, ' e $1')} · orientação do {site.advisor}
                </p>
              </div>
              <div className="rounded-[18px] bg-white/[0.07] p-5 ring-1 ring-white/15 backdrop-blur sm:p-6">
                <p className="text-[1.35rem] leading-tight font-semibold">Perguntas?</p>
                <p className="mt-2 text-sm text-white/75">Leve o Apresenta.ai para a sua sala: professores, escolas e apresentadores.</p>
                <Link to="/#contato" className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-5 text-[15px] font-semibold text-[#1b1530] transition-transform hover:-translate-y-0.5">
                  Quero testar <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
            {/* a barra de controles do runtime, embaixo do slide */}
            <div className="mt-8 flex justify-center sm:mt-6">
              <div className="inline-flex items-center gap-1 rounded-full bg-[#0b0a1a]/70 p-1.5 text-white/80 ring-1 ring-white/15 backdrop-blur">
                <span aria-hidden="true" className="grid size-9 place-items-center rounded-full text-white/40">
                  <ChevronLeft className="size-4" />
                </span>
                <span aria-hidden="true" className="px-2 font-mono text-[12px] tabular-nums">
                  {LAST} / {LAST}
                </span>
                <span aria-hidden="true" className="grid size-9 place-items-center rounded-full text-white/40">
                  <ChevronRight className="size-4" />
                </span>
                <span aria-hidden="true" className="mx-1 h-5 w-px bg-white/15" />
                <a href="#conteudo" className="inline-flex min-h-9 items-center gap-1.5 rounded-full px-3 text-[13px] font-semibold hover:bg-white/10 hover:text-white">
                  <ArrowUp className="size-4" aria-hidden="true" /> Voltar ao início
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* o roteiro: as seções da página como slides */}
        <nav aria-label="Roteiro da página" className="mx-auto mt-10 max-w-5xl">
          <h2 className="mb-3 text-xs font-semibold tracking-wide text-white/70 uppercase">Roteiro</h2>
          <ol className="-mx-5 flex snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto px-5 pb-2 sm:mx-0 sm:grid sm:grid-cols-6 sm:overflow-visible sm:px-0">
            {OUTLINE.map((o) => (
              <li key={o.n} className="w-[42vw] max-w-[11rem] shrink-0 snap-start sm:w-auto sm:max-w-none">
                <Link to={o.to} className="group block">
                  <span className="relative block aspect-video overflow-hidden rounded-[10px] ring-1 ring-white/15 transition-[box-shadow,transform] group-hover:-translate-y-1 group-hover:ring-2 group-hover:ring-[oklch(0.8_0.13_300)]">
                    <img src={asset(o.img)} alt="" loading="lazy" className="size-full object-cover opacity-80 transition-opacity group-hover:opacity-100" />
                    <span aria-hidden="true" className="absolute top-1.5 left-1.5 rounded-md bg-[#0b0a1a]/80 px-1.5 py-0.5 font-mono text-[11px] text-white">
                      {o.n}
                    </span>
                  </span>
                  <span className="mt-2 block text-[13px] leading-tight text-white/80 group-hover:text-white">{o.title}</span>
                </Link>
              </li>
            ))}
          </ol>
        </nav>

        <div className="mx-auto mt-10 max-w-5xl">
          <ul className="flex flex-wrap gap-x-6 gap-y-1 text-sm">
            {PROJECT.map((l) => (
              <li key={l.label}>
                <FLink l={l} />
              </li>
            ))}
          </ul>
          <Legal className="mt-6" />
        </div>
      </div>
    </Shell>
  )
}

/* ---------------------------------------------------------------- H · paisagem (slide) */

/**
 * Como os rodapés da Leedlime e da Glossar: um cartão com os links e, embaixo, a "paisagem" em
 * largura total, que aqui é um slide do Apresenta.ai (o de encerramento) desenhado em código, com a
 * ilha e o dock do runtime. O slide é decorativo: entra esmaecendo no topo e o cartão fica por cima.
 */
const SW = 1600
const SH = 900

/** Escala um desenho de SW×SH para a largura do pai (como uma imagem nítida). */
function useSlideScale() {
  const ref = useRef<HTMLDivElement>(null)
  const [k, setK] = useState(1)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const ro = new ResizeObserver(([e]) => setK(e.contentRect.width / SW))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])
  return [ref, k] as const
}

function ClosingSlide() {
  const [box, k] = useSlideScale()
  const icon = 'size-[20px]'
  return (
    <div ref={box} aria-hidden="true" inert className="relative w-full overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,#000_22%)]" style={{ height: SH * k }}>
      <div className="absolute top-0 left-0 origin-top-left bg-[#0a0912] text-white" style={{ width: SW, height: SH, transform: `scale(${k})` }}>
        <div className="absolute inset-0 bg-[linear-gradient(rgb(255_255_255/0.035)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255/0.035)_1px,transparent_1px)] bg-[size:72px_72px]" />
        <div className="absolute top-[60px] left-1/2 h-[620px] w-[1100px] -translate-x-1/2 rounded-[50%] bg-[radial-gradient(closest-side,oklch(0.42_0.16_300/0.6),transparent)]" />
        {/* ilha */}
        <div className="absolute top-[150px] left-1/2 flex -translate-x-1/2 items-center gap-3 rounded-full bg-[#15131f] py-1.5 pr-1.5 pl-2.5 text-[16px] ring-1 ring-white/10">
          <Logo className="size-7" />
          <span className="whitespace-nowrap text-white/65">Apresenta.ai: obrigado</span>
          <span className="font-semibold tabular-nums">21 / 21</span>
          <span className="rounded-full bg-[oklch(0.72_0.18_300)] px-3.5 py-1.5 font-semibold text-[#14101f]">Turma</span>
        </div>
        {/* conteúdo */}
        <div className="absolute top-[300px] right-[130px] left-[130px] grid grid-cols-[1.25fr_1fr] gap-[80px]">
          <div>
            <span className="inline-flex items-center gap-2.5 rounded-full bg-white/[0.04] px-4 py-2 font-mono text-[14px] tracking-[0.14em] text-white/70 uppercase ring-1 ring-white/10">
              <span className="size-2 rounded-full bg-[oklch(0.72_0.18_300)]" /> Apresenta.ai · encerramento
            </span>
            <p className="mt-8 text-[104px] leading-[1] font-semibold tracking-[-0.045em]">
              Obrigado.
              <br />
              <span className="text-[oklch(0.72_0.18_300)]">Agora a plateia responde.</span>
            </p>
          </div>
          <div className="pt-[70px]">
            <p className="text-[26px] leading-relaxed text-white/60">O projetor, o celular de quem apresenta e o celular de cada pessoa da plateia, juntos.</p>
            <div className="mt-8 flex flex-wrap gap-3 text-[18px]">
              {['Projetor', 'Celular de quem apresenta', 'Celular da plateia'].map((c) => (
                <span key={c} className="rounded-2xl bg-white/[0.04] px-4 py-2.5 text-white/85 ring-1 ring-white/12">
                  {c}
                </span>
              ))}
            </div>
          </div>
        </div>
        {/* dock */}
        <div className="absolute bottom-[34px] left-1/2 -translate-x-1/2 overflow-hidden rounded-full bg-[#15131f] ring-1 ring-white/10">
          <div className="flex items-center gap-5 px-6 py-3.5 text-white/70">
            <ChevronLeft className={icon} />
            <span className="font-mono text-[16px] tabular-nums">21 / 21</span>
            <ChevronRight className={cn(icon, 'opacity-40')} />
            <span className="h-6 w-px bg-white/12" />
            <LayoutGrid className={icon} />
            <PenLine className={icon} />
            <Monitor className={icon} />
            <MessageSquare className={icon} />
            <span className="h-6 w-px bg-white/12" />
            <SlidersHorizontal className={icon} />
          </div>
          <span className="absolute inset-x-5 bottom-0 h-[3px] rounded-full bg-[oklch(0.72_0.18_300)]" />
        </div>
      </div>
    </div>
  )
}

/** O cartão com os links, por cima da "paisagem" (variantes H e I). */
function LinkCard() {
  return (
    <div className="rounded-[28px] bg-[#14121e]/85 p-7 shadow-[0_40px_100px_-30px_rgb(0_0_0/0.8)] ring-1 ring-white/10 backdrop-blur-md sm:p-10">
      <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr_1.2fr]">
        <div>
          <Brand />
          <p className="mt-4 max-w-xs text-[15px] leading-relaxed text-white/70">{TAGLINE} Para aulas, escolas e palestras.</p>
          <p className="mt-8 inline-flex items-center gap-2.5 text-[14px] font-medium text-white/85">
            <span className="grid size-5 place-items-center rounded-full bg-[oklch(0.7_0.17_150/0.2)]">
              <span className="size-2 rounded-full bg-[oklch(0.72_0.17_150)]" />
            </span>
            Testes abertos para novos grupos
          </p>
        </div>
        <Column title="Produto" links={PRODUCT} />
        <Column title="Projeto" links={PROJECT} />
        <TeamColumn />
      </div>
      <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 text-sm">
        <span className="text-white/60">© 2026 {site.product.name} · Programa Centelha Alagoas · {site.course}</span>
        <Link to="/#contato" className="inline-flex min-h-10 items-center gap-1.5 font-semibold text-white hover:text-[oklch(0.82_0.12_300)]">
          Quero testar <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </div>
    </div>
  )
}

function FooterLandscape() {
  return (
    <footer className="relative isolate overflow-hidden bg-[#0a0912] text-white">
      <div className="relative z-10 container-page pt-16">
        <LinkCard />
      </div>
      {/* a paisagem: o slide de encerramento, por baixo do cartão */}
      <div className="-mt-16 sm:-mt-40 lg:-mt-56">
        <ClosingSlide />
      </div>
    </footer>
  )
}

/* ---------------------------------------------------------------- I · sala de aula (minimalista) */

/* plateia vista de costas: cabeça e ombros em silhueta, e o brilho do celular de cada um */
const SEATS = [
  // fileira de trás (maior, mais perto)
  ...[90, 250, 410, 570, 1030, 1190, 1350, 1510].map((x, i) => ({ x, y: 560, r: 1, phone: i % 3 !== 1 })),
  // fileira do meio
  ...[180, 330, 480, 630, 970, 1120, 1270, 1420].map((x, i) => ({ x, y: 470, r: 0.82, phone: i % 2 === 0 })),
  // fileira da frente (menor, mais longe)
  ...[290, 420, 550, 1050, 1180, 1310].map((x, i) => ({ x, y: 395, r: 0.66, phone: i % 2 === 1 })),
]

function Person({ x, y, r, phone }: { x: number; y: number; r: number; phone: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${r})`}>
      <path d="M-62 140 C-62 62 -36 38 0 38 C36 38 62 62 62 140 Z" fill="#06050c" stroke="url(#cls-rim)" strokeWidth="2.5" />
      <circle cx="0" cy="0" r="30" fill="#06050c" stroke="url(#cls-rim)" strokeWidth="2.5" />
      {phone && (
        <>
          <ellipse cx="40" cy="30" rx="30" ry="20" fill="url(#cls-phone-glow)" />
          <rect x="33" y="18" width="13" height="22" rx="3" fill="oklch(0.88 0.08 300)" />
        </>
      )}
    </g>
  )
}

function ClassroomScene() {
  return (
    <svg aria-hidden="true" viewBox="0 0 1600 700" className="relative left-1/2 block h-auto w-full min-w-[640px] -translate-x-1/2">
      <defs>
        <radialGradient id="cls-beam" cx="50%" cy="35%" r="55%">
          <stop offset="0" stopColor="oklch(0.5 0.2 300)" stopOpacity="0.5" />
          <stop offset="0.6" stopColor="oklch(0.45 0.18 300)" stopOpacity="0.12" />
          <stop offset="1" stopColor="oklch(0.45 0.18 300)" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="cls-rim" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="oklch(0.78 0.14 300)" stopOpacity="0.85" />
          <stop offset="0.35" stopColor="oklch(0.7 0.14 300)" stopOpacity="0.15" />
          <stop offset="1" stopColor="oklch(0.7 0.14 300)" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="cls-phone-glow">
          <stop offset="0" stopColor="oklch(0.8 0.14 300)" stopOpacity="0.55" />
          <stop offset="1" stopColor="oklch(0.8 0.14 300)" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="cls-floor" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#0a0912" stopOpacity="0" />
          <stop offset="1" stopColor="#0a0912" />
        </linearGradient>
      </defs>
      {/* luz do projetor caindo sobre a sala */}
      <rect x="0" y="0" width="1600" height="700" fill="url(#cls-beam)" />
      {/* a tela: um slide do Apresenta.ai */}
      <g>
        <rect x="430" y="40" width="740" height="416" rx="10" fill="#0a0912" stroke="oklch(1 0 0 / 0.14)" />
        <image href={asset('assets/decks/ap-capa.jpg')} x="434" y="44" width="732" height="408" preserveAspectRatio="xMidYMid slice" />
      </g>
      {SEATS.slice().reverse().map((p, i) => (
        <Person key={i} {...p} />
      ))}
      <rect x="0" y="560" width="1600" height="140" fill="url(#cls-floor)" />
    </svg>
  )
}

function FooterClassroom() {
  const links = [...PRODUCT, ...PROJECT]
  return (
    <footer className="relative isolate overflow-hidden bg-[#0a0912] text-white">
      <div className="container-page flex flex-col items-center pt-20 text-center">
        <Brand />
        <p className="mt-3 text-[15px] text-white/65">{TAGLINE}</p>
        <nav aria-label="Rodapé" className="mt-8">
          <ul className="flex flex-wrap justify-center gap-x-6 gap-y-1 text-[14px]">
            {links.map((l) => (
              <li key={l.label}>
                <FLink l={l} />
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="mt-12 overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,#000_18%)]">
        <ClassroomScene />
      </div>
      <div className="container-page flex flex-wrap items-center justify-between gap-x-6 gap-y-2 pt-2 pb-6 text-[13px] text-white/55">
        <span>© 2026 {site.product.name} · Programa Centelha Alagoas</span>
        <span>
          Feito por {site.team.map((m) => m.name.split(' ')[0]).join(', ').replace(/, ([^,]*)$/, ' e $1')} · orientação do {site.advisor}
        </span>
      </div>
    </footer>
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
  if (which === 'slide') return <FooterSlide />
  if (which === 'deck') return <FooterDeck />
  if (which === 'paisagem') return <FooterLandscape />
  if (which === 'sala') return <FooterClassroom />
  return <FooterMark />
}
