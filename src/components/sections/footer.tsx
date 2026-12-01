import { Link } from 'react-router-dom'
import { asset } from '@/lib/asset'
import { cn } from '@/lib/utils'
import { Logo } from '@/components/logo'
import { site } from '@/content'
import { Stars } from '@/components/cosmos/space'
import { useMsgs } from '@/i18n'

/*
 * Rodapé de todas as páginas: marca, frase e links centralizados; embaixo, a sala de aula vendo um
 * slide do Apresenta.ai. Continua o céu noturno da seção do formulário (cor, estrelas e nebulosa).
 * Sem links de GitHub, download ou documentação: o projeto está em beta fechado.
 */

type FootLink = { label: string; to: string }
const MSGS: Record<'pt' | 'en' | 'es', { product: FootLink[]; tagline: string; beta: string; nav: string; closing: string }> = {
  pt: {
    product: [
      { label: 'Recursos', to: '/#recursos' },
      { label: 'Para quem', to: '/#para-quem' },
      { label: 'Exemplos', to: '/#exemplos' },
      { label: 'Perguntas frequentes', to: '/#faq' },
      { label: 'Quero testar', to: '/#contato' },
    ],
    tagline: 'Seus slides falam. Agora a plateia responde.',
    beta: 'Em beta fechado com um grupo seleto.',
    nav: 'Rodapé',
    closing: 'Uma apresentação em que ninguém fica de fora.',
  },
  en: {
    product: [
      { label: 'Features', to: '/#recursos' },
      { label: "Who it's for", to: '/#para-quem' },
      { label: 'Examples', to: '/#exemplos' },
      { label: 'FAQ', to: '/#faq' },
      { label: 'Try it', to: '/#contato' },
    ],
    tagline: 'Your slides talk. Now the audience talks back.',
    beta: 'In closed beta with a select group.',
    nav: 'Footer',
    closing: 'A presentation where no one is left out.',
  },
  es: {
    product: [
      { label: 'Funciones', to: '/#recursos' },
      { label: 'Para quién', to: '/#para-quem' },
      { label: 'Ejemplos', to: '/#exemplos' },
      { label: 'Preguntas frecuentes', to: '/#faq' },
      { label: 'Quiero probar', to: '/#contato' },
    ],
    tagline: 'Tus diapositivas hablan. Ahora el público responde.',
    beta: 'En beta cerrada con un grupo selecto.',
    nav: 'Pie de página',
    closing: 'Una presentación en la que nadie se queda fuera.',
  },
}

function FLink({ l }: { l: FootLink }) {
  return (
    <Link to={l.to} className="inline-flex min-h-8 items-center text-white/75 transition-colors hover:text-white">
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

/*
 * A sala de aula (ilustração gerada, public/assets/footer/sala.webp, 1672×941). A tela do projetor
 * vem vazia: o slide real do Apresenta.ai entra por cima, no retângulo medido na imagem
 * (x 456–1216, y 179–560). A tela é mais larga que 16:9, então o slide ocupa a altura e fica centrado.
 */
const SCREEN = { left: (456 / 1672) * 100, top: (179 / 941) * 100, width: (760 / 1672) * 100, height: (381 / 941) * 100 }

function ClassroomScene() {
  return (
    <div aria-hidden="true" className="relative left-[min(0px,calc((100%-520px)*0.2))] aspect-[1672/941] w-full min-w-[520px]">
      <img src={asset('assets/footer/sala.webp')} alt="" loading="lazy" className="absolute inset-0 size-full" />
      <div className="absolute flex items-center justify-center overflow-hidden" style={{ left: `${SCREEN.left}%`, top: `${SCREEN.top}%`, width: `${SCREEN.width}%`, height: `${SCREEN.height}%` }}>
        <img src={asset('assets/decks/ap-capa.jpg')} alt="" loading="lazy" className="aspect-video h-full max-w-none shadow-[0_0_40px_oklch(0.5_0.22_300/0.5)]" />
      </div>
    </div>
  )
}

export function Footer() {
  const t = useMsgs(MSGS)
  return (
    // mesmo céu da seção do formulário (cor da noite, estrelas e nebulosa violeta), para o rodapé continuar a página
    <footer className="cos-night-footer relative isolate overflow-hidden bg-[var(--night)] text-white">
      <Stars count={40} className="-z-10" />
      <div aria-hidden="true" className="pointer-events-none absolute top-24 left-1/2 -z-10 h-[28rem] w-[70%] -translate-x-1/2 rounded-[50%] bg-[oklch(0.46_0.24_295/0.28)] blur-[110px]" />
      <div className="container-page flex flex-col items-center pt-8 text-center sm:pt-12">
        <Brand />
        <p className="mt-3 text-[15px] text-white/65">{t.tagline}</p>
        <nav aria-label={t.nav} className="mt-7 grid justify-items-center gap-2">
          <ul className="flex flex-wrap justify-center gap-x-6 gap-y-1 text-[15px]">
            {t.product.map((l) => (
              <li key={l.label}>
                <FLink l={l} />
              </li>
            ))}
          </ul>
          <p className="text-[13px] text-white/60">{t.beta}</p>
        </nav>
      </div>
      {/* a sala: até 1600px de largura; acima disso as bordas somem no céu, em vez de a imagem crescer */}
      <div className="-mt-4 overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,#000_16%,#000_82%,transparent)] sm:-mt-10">
        <div className="mx-auto max-w-[1600px] min-[1600px]:[mask-image:linear-gradient(to_right,transparent,#000_8%,#000_92%,transparent)]">
          <ClassroomScene />
        </div>
      </div>
      <div className="container-page flex flex-wrap items-center justify-between gap-x-6 gap-y-2 pt-2 pb-6 text-[13px] text-white/55">
        <span>© 2026 {site.product.name} · Programa Centelha Alagoas</span>
        <span>{t.closing}</span>
      </div>
    </footer>
  )
}

