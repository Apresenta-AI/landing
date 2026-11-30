import { Link } from 'react-router-dom'
import { asset } from '@/lib/asset'
import { Logo } from '@/components/logo'
import { site } from '@/content'
import { Stars } from '@/components/cosmos/space'

export function Footer() {
  const repoUrl = `https://github.com/${site.repo.owner}/${site.repo.name}`
  const releasesUrl = `https://github.com/${site.releasesRepo.owner}/${site.releasesRepo.name}/releases`

  return (
    <footer className="cos-night-footer space-deep relative isolate overflow-hidden bg-[#0b0a1a] text-white">
      <Stars count={50} className="-z-10" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 left-1/2 -z-10 h-80 w-[80%] -translate-x-1/2 rounded-[50%] bg-[oklch(0.46_0.26_295/0.45)] blur-[90px]"
      />
      <div className="container-page pt-14 pb-4">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr]">
          <div>
            <Link to="/" className="flex items-center gap-2 font-semibold">
              <Logo className="size-7" />
              <span>
                Apresenta<span className="text-[oklch(0.83_0.15_65)]">.ai</span>
              </span>
            </Link>
            <p className="mt-3 max-w-xs text-sm text-white/70">
              {site.product.tagline}
            </p>
            <p className="mt-4 text-xs text-white/70">{site.course}</p>
          </div>

          <div>
            <h4 className="mb-3 text-xs font-semibold tracking-wide uppercase text-white/70">
              Produto
            </h4>
            <ul className="space-y-2 text-sm">
              {site.nav.map((n) => (
                <li key={n.to}>
                  <Link to={n.to} className="text-white/75 hover:text-white">
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-3 text-xs font-semibold tracking-wide uppercase text-white/70">
              Projeto
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/download" className="text-white/75 hover:text-white">
                  Baixar o app (beta)
                </Link>
              </li>
              <li>
                <a href={repoUrl} target="_blank" rel="noopener noreferrer" className="text-white/75 hover:text-white">
                  Repositório no GitHub
                </a>
              </li>
              <li>
                <a href={asset('tecnica/')} target="_blank" rel="noopener noreferrer" className="text-white/75 hover:text-white">
                  Documentação técnica
                </a>
              </li>
              <li>
                <a href={releasesUrl} target="_blank" rel="noopener noreferrer" className="text-white/75 hover:text-white">
                  Todos os releases
                </a>
              </li>
              <li>
                <Link to="/#equipe" className="text-white/75 hover:text-white">
                  Equipe
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-6 text-sm text-white/70">
          <span>© {site.product.name}</span>
          <span className="text-pretty">{site.footerNote}</span>
        </div>
      </div>
      {/* marca gigante sob o céu noturno (como o rodapé da Gamma), cortada embaixo (~15% das letras).
          Uma cópia opaca na cor da noite fica por baixo, para as estrelas não aparecerem através do degradê. */}
      <div aria-hidden="true" className="relative isolate mx-auto mt-6 max-w-[100rem] overflow-hidden px-4">
        <div className="aspect-[1000/130] overflow-hidden">
          <svg viewBox="0 0 1000 200" className="block w-full" preserveAspectRatio="xMidYMin meet">
            <defs>
              <linearGradient id="foot-mark" gradientUnits="userSpaceOnUse" x1="0" y1="40" x2="0" y2="150">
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
              <text x="500" y="150" textLength="980" lengthAdjust="spacing" fill="url(#foot-mark)">
                Apresenta.ai
              </text>
            </g>
          </svg>
        </div>
      </div>
    </footer>
  )
}
