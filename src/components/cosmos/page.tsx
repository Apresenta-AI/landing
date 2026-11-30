import { useState, type ReactNode } from 'react'
import {
  Accessibility,
  ArrowRight,
  BarChart3,
  Check,
  EyeOff,
  Hand,
  Languages,
  MessageCircleQuestion,
  Pause,
  Play,
  QrCode,
  Smartphone,
  Sparkles,
} from 'lucide-react'
import { asset } from '@/lib/asset'
import { cn } from '@/lib/utils'
import { deckUrl, examples, faq, hero, numbers } from '@/content/landing'
import { ContactForm, Faq } from '@/components/landing/contact'
import { Space, Stars } from './space'
import { HistoriaTour, RoomStill } from './historia'
import { useHomeVariants } from '@/lab/home-lab'
import type { RoomId } from '@/components/landing/story/data'

/*
 * Página inicial "cosmos": estrutura no estilo da Gamma (hero centralizado com faixa de slides,
 * linhas de recurso alternadas com painel escuro, cartões por formato, FAQ em duas colunas, CTA
 * final), com o tema "espaço" do app no lugar do céu. Tudo o que aparece nas telas é captura real
 * do runtime (public/assets/decks).
 */

const SLIDES = [
  { src: 'assets/decks/dlw-capa.jpg', alt: 'Capa da palestra na Digital Learning Week Rio 2026' },
  { src: 'assets/decks/oficina-enquete.jpg', alt: 'Enquete da Oficina ADT Studio' },
  { src: 'assets/decks/electron-capa.jpg', alt: 'Capa do seminário de Electron' },
  { src: 'assets/decks/dlw-taxonomia.jpg', alt: 'Slide sobre aprendizagem ativa, DLW Rio' },
  { src: 'assets/decks/oficina-capa.jpg', alt: 'Capa da Oficina ADT Studio' },
  { src: 'assets/decks/electron-enquete.jpg', alt: 'Enquete do seminário de Electron' },
  { src: 'assets/decks/proj-hero.jpg', alt: 'Resultado da enquete da Oficina, 6 de 6 responderam' },
]

/** Estrela de quatro pontas do logo. */
function Sparkle({ className, style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} style={style}>
      <path d="M12 0c.8 6.2 5 10.6 12 12-7 1.4-11.2 5.8-12 12-.8-6.2-5-10.6-12-12C7 10.6 11.2 6.2 12 0Z" fill="currentColor" />
    </svg>
  )
}

function Pill({ children, dark }: { children: ReactNode; dark?: boolean }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[13px] font-semibold',
        dark ? 'bg-white/10 text-white ring-1 ring-white/20' : 'bg-[color-mix(in_oklch,var(--cos-violet)_12%,transparent)] text-[var(--cos-violet-ink)]',
      )}
    >
      {children}
    </span>
  )
}

/** Celular com uma captura real. */
function Phone({ src, alt, className, tilt = 0 }: { src: string; alt: string; className?: string; tilt?: number }) {
  return (
    <div
      className={cn('rounded-[2rem] border-[7px] border-[#16142b] bg-[#16142b] shadow-[0_30px_60px_-20px_rgb(0_0_0/0.6)] ring-1 ring-white/10', className)}
      style={{ transform: tilt ? `rotate(${tilt}deg)` : undefined }}
    >
      <img src={asset(src)} alt={alt} loading="lazy" className="block aspect-[390/844] w-full rounded-[1.55rem] bg-white object-cover object-top" />
    </div>
  )
}

/** Janela do projetor (navegador) com um slide real. */
function Screen({ src, alt, className }: { src: string; alt: string; className?: string }) {
  return (
    <div className={cn('overflow-hidden rounded-2xl bg-[#16142b] p-1.5 shadow-[0_40px_80px_-30px_rgb(0_0_0/0.7)] ring-1 ring-white/10', className)}>
      <div className="flex items-center gap-1.5 px-2.5 pt-1 pb-2" aria-hidden="true">
        <span className="size-2.5 rounded-full bg-white/20" />
        <span className="size-2.5 rounded-full bg-white/20" />
        <span className="size-2.5 rounded-full bg-white/20" />
      </div>
      <img src={asset(src)} alt={alt} loading="lazy" className="block aspect-video w-full rounded-xl object-cover" />
    </div>
  )
}

/* ------------------------------------------------------------------ hero */

function Hero({ still, onToggle }: { still: boolean; onToggle: () => void }) {
  return (
    <section data-header-dark aria-labelledby="hero-title" className="space-deep relative isolate overflow-hidden pt-36 pb-16 sm:pt-44">
      <Space className="-z-10" />
      {/* estrelas do logo flutuando, como as águas-vivas da Gamma */}
      <Sparkle className="cos-float absolute hidden sm:block top-[22%] left-[9%] size-7 text-[oklch(0.83_0.15_65)] opacity-90" style={{ ['--r' as string]: '-8deg' }} />
      <Sparkle className="cos-float absolute hidden sm:block top-[30%] left-[12%] size-3.5 text-[oklch(0.83_0.15_65)] opacity-70 [animation-delay:-2s]" />
      <Sparkle className="cos-float absolute hidden sm:block top-[18%] right-[10%] size-5 text-[oklch(0.82_0.12_295)] opacity-80 [animation-delay:-4s]" style={{ ['--r' as string]: '10deg' }} />

      <div className="container-page relative text-center">
        <Pill dark>
          <Sparkles className="size-3.5" aria-hidden="true" /> Apresentações interativas, feitas com IA
        </Pill>
        <h1 id="hero-title" className="mx-auto mt-6 max-w-4xl text-[2.75rem] leading-[1.02] font-semibold tracking-[-0.045em] text-balance sm:text-[4.5rem]">
          Seus slides falam.{' '}
          <span className="bg-[image:var(--cos-ai-light)] bg-clip-text text-transparent">Agora a plateia responde.</span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-[#cfcce6] text-pretty sm:text-xl">
          O Apresenta.ai transforma o seu conteúdo em apresentações que a plateia acompanha, responde e pergunta pelo próprio celular.{' '}
          <span className="font-semibold text-white">Inclusive quem é cego ou tem baixa visão.</span>
        </p>
        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href={hero.primary.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-13 items-center gap-2 rounded-full bg-white px-7 text-[16px] font-semibold text-[#0b0a1a] shadow-[0_10px_40px_-10px_rgb(168_140_255/0.8)] transition-transform hover:-translate-y-0.5"
          >
            Entrar numa apresentação de exemplo <ArrowRight className="size-4" aria-hidden="true" />
            <span className="sr-only"> (abre em nova aba)</span>
          </a>
          <a href="#contato" className="inline-flex h-13 items-center rounded-full px-6 text-[16px] font-semibold text-white ring-1 ring-white/30 hover:bg-white/10">
            Quero testar
          </a>
        </div>

        {/* vitrine: projetor + celular (estilo Prezi), telas reais */}
        <div className="relative mx-auto mt-16 max-w-5xl pb-10 sm:mt-20">
          <div aria-hidden="true" className="absolute -inset-x-10 top-10 bottom-0 -z-10 rounded-[3rem] bg-[radial-gradient(closest-side,oklch(0.55_0.24_295/0.55),transparent)] blur-2xl" />
          <Screen src={hero.projector.src} alt={hero.projector.alt} className="mr-[14%] sm:mr-[18%]" />
          <Phone src={hero.phones[0].src} alt={hero.phones[0].alt} tilt={4} className="absolute right-0 bottom-0 w-[30%] max-w-[15rem] sm:right-[2%] sm:w-[24%]" />
          <div className="absolute bottom-0 -left-4 hidden items-center gap-2 rounded-full bg-white px-3.5 py-2 text-[14px] font-semibold text-[#0b0a1a] shadow-xl sm:flex">
            <QrCode className="size-4 text-[oklch(0.55_0.24_295)]" aria-hidden="true" /> QR code ou código de 6 dígitos
          </div>
        </div>
        <p className="mx-auto max-w-xl text-[15px] text-[#cfcce6]">
          <strong className="font-semibold text-white">Quem assiste entra pelo celular, sem app e sem login.</strong> Celular, tablet ou computador.
        </p>
      </div>

      {/* faixa de slides reais (como a da Gamma) */}
      <div className="cos-marquee relative mt-16" data-paused={still ? '' : undefined}>
        <p className="mb-5 text-center font-mono text-[12px] tracking-[0.12em] text-[#cfcce6] uppercase">Slides reais, feitos com o Apresenta.ai</p>
        <div className="overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]">
          <ul className="cos-track flex w-max gap-5 py-4">
            {[...SLIDES, ...SLIDES].map((s, i) => (
              <li key={i} aria-hidden={i >= SLIDES.length ? true : undefined} className={cn('w-[18rem] shrink-0 sm:w-[22rem]', i % 2 ? 'rotate-[1.5deg]' : '-rotate-[1.5deg]')}>
                <img src={asset(s.src)} alt={i >= SLIDES.length ? '' : s.alt} loading="lazy" className="aspect-video w-full rounded-xl object-cover shadow-[0_20px_40px_-16px_rgb(0_0_0/0.7)] ring-1 ring-white/15" />
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="container-page mt-6 flex justify-end">
        <button
          type="button"
          onClick={onToggle}
          aria-pressed={still}
          className="inline-flex min-h-10 items-center gap-2 rounded-full px-4 text-[14px] font-semibold text-[#cfcce6] ring-1 ring-white/20 hover:bg-white/10"
        >
          {still ? <Play className="size-4" aria-hidden="true" /> : <Pause className="size-4" aria-hidden="true" />}
          {still ? 'Retomar animações' : 'Pausar animações'}
        </button>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ recursos */

interface Feature {
  id?: string
  tag: string
  icon: typeof BarChart3
  title: string
  body: string
  bullets: { icon: typeof BarChart3; text: string }[]
  visual: ReactNode
}

const FEATURES: Feature[] = [
  {
    tag: 'Enquete ao vivo',
    icon: BarChart3,
    title: 'A sala toda responde ao mesmo tempo.',
    body: 'Quem assiste entra pelo QR code ou por um código de 6 dígitos, sem conta e sem instalar nada. O projetor mostra só o total da sala, nunca quem votou em quê.',
    bullets: [
      { icon: QrCode, text: 'Enquete, quiz e mural no meio da apresentação' },
      { icon: EyeOff, text: 'Resultado ao vivo, sem o nome de ninguém' },
      { icon: Smartphone, text: '3.000 celulares numa mesma sala no teste de carga' },
    ],
    visual: (
      <div className="relative px-6 pt-10 pb-6 sm:px-10">
        <Screen src="assets/decks/proj-hero.jpg" alt="Projetor com o resultado da enquete: 6 de 6 responderam." className="mr-[22%]" />
        <Phone src="assets/decks/phone-poll.jpg" alt="Celular de quem assiste votando na enquete." tilt={3} className="absolute right-6 bottom-4 w-[30%] sm:right-10" />
      </div>
    ),
  },
  {
    tag: 'Perguntas',
    icon: MessageCircleQuestion,
    title: 'Perguntas que só você vê.',
    body: 'Antes de enviar, a pessoa escolhe quem vê: só quem apresenta, ou a turma sem o nome dela. Para quem é tímido, ansioso ou tem TEA, a dúvida deixa de ficar guardada.',
    bullets: [
      { icon: Hand, text: 'Perguntar sem levantar a mão' },
      { icon: Smartphone, text: 'As perguntas chegam ao seu celular' },
      { icon: Check, text: 'Você decide o que projetar' },
    ],
    visual: (
      <div className="flex items-end justify-center gap-5 px-6 pt-10 pb-8 sm:gap-8">
        <figure className="w-[40%] max-w-[13rem]">
          <Phone src="assets/decks/phone-ask.jpg" alt="Celular de quem assiste escrevendo uma pergunta com a opção “Só o professor”." tilt={-3} />
          <figcaption className="mt-3 text-center font-mono text-[12px] text-[#cfcce6]">Quem pergunta</figcaption>
        </figure>
        <figure className="w-[40%] max-w-[13rem]">
          <Phone src="assets/decks/remote-perguntas.jpg" alt="Celular de quem apresenta com as perguntas recebidas e o botão Projetar." tilt={3} />
          <figcaption className="mt-3 text-center font-mono text-[12px] text-[#cfcce6]">Quem apresenta</figcaption>
        </figure>
      </div>
    ),
  },
  {
    tag: 'Sinais',
    icon: Hand,
    title: 'Se alguém se perdeu, você fica sabendo.',
    body: '“Explicar mais devagar” chega ao celular de quem apresenta como uma contagem, sem nomes. A aula não para e ninguém fica exposto.',
    bullets: [
      { icon: Hand, text: 'Um toque, sem interromper' },
      { icon: EyeOff, text: 'Contagem anônima para quem apresenta' },
      { icon: BarChart3, text: 'Você ajusta o ritmo na hora' },
    ],
    visual: (
      <div className="flex items-end justify-center gap-5 px-6 pt-10 pb-8 sm:gap-8">
        <figure className="w-[40%] max-w-[13rem]">
          <Phone src="assets/decks/phone-slow.jpg" alt="Celular de quem assiste com “Explicar mais devagar” tocado." tilt={-3} />
          <figcaption className="mt-3 text-center font-mono text-[12px] text-[#cfcce6]">Quem assiste</figcaption>
        </figure>
        <figure className="w-[40%] max-w-[13rem]">
          <Phone src="assets/decks/remote-sinais.jpg" alt="Celular de quem apresenta mostrando “Explicar mais devagar: 2”." tilt={3} />
          <figcaption className="mt-3 text-center font-mono text-[12px] text-[#cfcce6]">Quem apresenta</figcaption>
        </figure>
      </div>
    ),
  },
  {
    id: 'acessibilidade',
    tag: 'Acessibilidade',
    icon: Accessibility,
    title: 'O mesmo slide, do jeito de cada um.',
    body: 'Cada pessoa ajusta a apresentação no próprio celular, sem você preparar outra versão. O projetor continua igual para todo mundo.',
    bullets: [
      { icon: Accessibility, text: 'Leitor de tela: o slide vira texto por títulos (VoiceOver, TalkBack, NVDA)' },
      { icon: Smartphone, text: 'Baixa visão: até 250%, letra grande e leitura em voz alta' },
      { icon: Languages, text: 'Modo calmo, leitura facilitada, fundo creme e idioma' },
    ],
    visual: (
      <div className="flex items-end justify-center px-4 pt-10 pb-8">
        <Phone src="assets/decks/phone-reader.jpg" alt="O slide como texto por títulos, para leitor de tela." tilt={-7} className="z-0 -mr-6 w-[32%] max-w-[11rem] translate-y-3" />
        <Phone src="assets/decks/phone-lowvision.jpg" alt="Modo baixa visão: slide ampliado e descrição em letra grande." className="z-10 w-[34%] max-w-[12rem]" />
        <Phone src="assets/decks/phone-ajustes2.jpg" alt="Ajustes de leitura: modo calmo, leitura facilitada, fundo creme e texto maior." tilt={7} className="z-0 -ml-6 w-[32%] max-w-[11rem] translate-y-3" />
      </div>
    ),
  },
  {
    tag: 'Controle',
    icon: Smartphone,
    title: 'Passe os slides pelo seu celular.',
    body: 'O seu celular vira o controle: próximo slide, perguntas e sinais da turma na palma da mão, sem voltar ao computador.',
    bullets: [
      { icon: Smartphone, text: 'Avance e volte de qualquer lugar da sala' },
      { icon: MessageCircleQuestion, text: 'Perguntas e sinais sem sair do palco' },
      { icon: Check, text: 'Qualquer projetor ou TV com navegador' },
    ],
    visual: (
      <div className="relative px-6 pt-10 pb-6 sm:px-10">
        <Screen src="assets/decks/dlw-capa.jpg" alt="Slide de capa da palestra na DLW Rio 2026 no projetor." className="ml-[22%]" />
        <Phone src="assets/decks/remote-assist.jpg" alt="Celular de quem apresenta usado como controle dos slides." tilt={-4} className="absolute bottom-4 left-6 w-[30%] sm:left-10" />
      </div>
    ),
  },
]

function FeatureRow({ f, flip }: { f: Feature; flip: boolean }) {
  const Icon = f.icon
  return (
    <article id={f.id} className="grid scroll-mt-24 items-center gap-10 lg:grid-cols-2 lg:gap-16">
      <div className={cn('space-deep relative isolate overflow-hidden rounded-[2rem] ring-1 ring-black/5', flip && 'lg:order-2')}>
        <Space variant="band" stars={40} className="-z-10" />
        {f.visual}
      </div>
      <div>
        <Pill>
          <Icon className="size-3.5" aria-hidden="true" /> {f.tag}
        </Pill>
        <h3 className="mt-4 text-[2rem] leading-[1.08] font-semibold tracking-[-0.035em] text-balance sm:text-[2.5rem]">{f.title}</h3>
        <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{f.body}</p>
        <ul className="mt-6 grid gap-3">
          {f.bullets.map((b) => (
            <li key={b.text} className="flex items-start gap-3 text-[16px] font-medium text-[var(--cos-violet-ink)]">
              <b.icon className="mt-0.5 size-[18px] shrink-0" aria-hidden="true" />
              <span>{b.text}</span>
            </li>
          ))}
        </ul>
      </div>
    </article>
  )
}

function Features() {
  return (
    <section id="recursos" aria-labelledby="recursos-title" className="space-light relative isolate scroll-mt-16 overflow-hidden py-24 sm:py-32">
      <Space variant="band" stars={50} className="-z-10 opacity-80" />
      <div className="container-page">
        <h2 id="recursos-title" className="mx-auto max-w-3xl text-center text-[2.4rem] leading-[1.05] font-semibold tracking-[-0.04em] text-balance sm:text-[3.5rem]">
          Uma apresentação que <span className="bg-[image:var(--cos-ai)] bg-clip-text text-transparent">conversa com a sala</span>.
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-center text-lg text-muted-foreground">
          Projetor para todo mundo, celular para cada um. Tudo o que aparece nas telas abaixo é captura real de apresentações que já aconteceram.
        </p>
        <div className="mt-20 grid gap-24 sm:gap-32">
          {FEATURES.map((f, i) => (
            <FeatureRow key={f.tag} f={f} flip={i % 2 === 1} />
          ))}
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ para quem */

const AUDIENCES = [
  {
    tag: 'Sala de aula',
    room: 'sala' as RoomId,
    title: 'Toda a turma participando.',
    body: 'Enquetes para começar a conversa, perguntas sem exposição e cada aluno lendo do jeito que precisa.',
    img: 'assets/decks/oficina-capa.jpg',
  },
  {
    tag: 'Palestras e eventos',
    room: 'teatro' as RoomId,
    title: 'Plateia grande, perto do slide.',
    body: 'Quem está no fundo acompanha no celular, no idioma que escolher, e você recebe as perguntas sem microfone.',
    img: 'assets/decks/dlw-capa.jpg',
  },
  {
    tag: 'Empresas e treinamentos',
    room: 'empresa' as RoomId,
    title: 'Ouvir a equipe sem parar a reunião.',
    body: 'Enquetes, mural e perguntas sem o nome de quem perguntou, para quem não falaria em voz alta.',
    img: 'assets/decks/electron-enquete.jpg',
  },
]

function Audiences({ scenes }: { scenes: boolean }) {
  return (
    <section id="para-quem" aria-labelledby="para-quem-title" className="scroll-mt-16 py-24 sm:py-32">
      <div className="container-page">
        <h2 id="para-quem-title" className="max-w-3xl text-[2.4rem] leading-[1.05] font-semibold tracking-[-0.04em] text-balance sm:text-[3.25rem]">
          Para qualquer sala onde alguém apresenta.
        </h2>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {AUDIENCES.map((a) => (
            <article key={a.tag} className="group flex flex-col overflow-hidden rounded-[1.5rem] border border-border bg-card shadow-[0_1px_2px_rgb(30_20_60/0.05),0_12px_28px_-10px_rgb(30_20_60/0.12)]">
              {scenes ? (
                <RoomStill room={a.room} className="aspect-[16/10] w-full border-b border-border" />
              ) : (
                <div className="space-deep relative isolate overflow-hidden px-6 pt-6">
                  <Space variant="band" stars={20} className="-z-10" />
                  <img src={asset(a.img)} alt="" loading="lazy" className="aspect-video w-full rounded-t-xl object-cover object-top shadow-2xl ring-1 ring-white/10 transition-transform duration-300 group-hover:-translate-y-1" />
                </div>
              )}
              <div className="p-7">
                <Pill>{a.tag}</Pill>
                <h3 className="mt-3 text-[1.5rem] leading-tight font-semibold tracking-[-0.03em]">{a.title}</h3>
                <p className="mt-2 text-muted-foreground">{a.body}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ exemplos (horizonte de um planeta) */

function Examples() {
  return (
    <section id="exemplos" aria-labelledby="exemplos-title" className="space-deep relative isolate scroll-mt-16 overflow-hidden pt-28 pb-24">
      <Space variant="band" stars={70} className="-z-10" />
      {/* horizonte de planeta no topo, no lugar das colinas da Gamma */}
      <div
        aria-hidden="true"
        className="absolute -top-[95rem] left-1/2 -z-10 size-[110rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_50%_100%,oklch(0.72_0.16_295/0.45),oklch(0.22_0.08_295)_18%,#0b0a1a_40%)] shadow-[0_30px_120px_10px_oklch(0.6_0.22_300/0.45)]"
      />
      <div className="container-page">
        <p className="font-mono text-[12px] tracking-[0.12em] text-[#cfcce6] uppercase">{examples.eyebrow}</p>
        <h2 id="exemplos-title" className="mt-3 max-w-3xl text-[2.4rem] leading-[1.05] font-semibold tracking-[-0.04em] text-balance text-white sm:text-[3.25rem]">
          {examples.title}
        </h2>
        <p className="mt-4 max-w-2xl text-lg text-[#cfcce6]">{examples.description}</p>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {examples.items.map((e) => (
            <a
              key={e.deck}
              href={deckUrl(e.deck)}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col overflow-hidden rounded-[1.5rem] bg-white/[0.06] ring-1 ring-white/15 backdrop-blur transition-colors hover:bg-white/[0.1]"
            >
              <img src={asset(e.image)} alt={e.imageAlt} loading="lazy" className="aspect-video w-full object-cover" />
              <div className="flex flex-1 flex-col p-6">
                <p className="font-mono text-[12px] text-[#cfcce6]">{e.context}</p>
                <h3 className="mt-2 text-xl font-semibold text-white">{e.title}</h3>
                <p className="mt-2 text-[#cfcce6]">{e.body}</p>
                <span className="mt-5 inline-flex items-center gap-1.5 font-semibold text-[oklch(0.84_0.1_295)]">
                  Abrir a apresentação <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  <span className="sr-only"> (abre em nova aba)</span>
                </span>
              </div>
            </a>
          ))}
        </div>

        <dl className="mt-20 grid grid-cols-2 gap-x-6 gap-y-10 border-t border-white/15 pt-12 lg:grid-cols-4">
          {numbers.items.map((n) => (
            <div key={n.label}>
              <dt className="sr-only">{n.label}</dt>
              <dd className="text-[2.75rem] leading-none font-semibold tracking-[-0.04em] text-white">
                {n.value}
                <span className="text-[1.5rem] text-[#cfcce6]">{n.unit}</span>
              </dd>
              <dd className="mt-2 text-[#cfcce6]">{n.label}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-6 font-mono text-[12px] text-[#a9a6c8]">{numbers.caption}</p>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ faq */

function FaqBlock() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="scroll-mt-16 py-24 sm:py-32">
      <div className="container-page grid gap-10 lg:grid-cols-[2fr_3fr] lg:gap-16">
        <div>
          <h2 id="faq-title" className="text-[2.4rem] leading-[1.05] font-semibold tracking-[-0.04em] sm:text-[3rem]">
            Perguntas frequentes
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Não achou a resposta?{' '}
            <a href="#contato" className="font-semibold text-[var(--cos-violet-ink)] underline underline-offset-4">
              Fale com a equipe
            </a>
            .
          </p>
        </div>
        <Faq items={faq} className="[&>h3]:sr-only" />
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ cta final */

function FinalCta() {
  return (
    <section id="contato" aria-labelledby="contato-title" className="space-deep relative isolate scroll-mt-16 overflow-hidden py-24 sm:py-32">
      <Space className="-z-10" />
      <Stars count={40} />
      <div className="container-page grid items-start gap-12 lg:grid-cols-[5fr_6fr] lg:gap-16">
        <div className="lg:sticky lg:top-28">
          <p className="font-mono text-[12px] tracking-[0.12em] text-[#cfcce6] uppercase">Programa Centelha Alagoas</p>
          <h2 id="contato-title" className="mt-3 text-[2.6rem] leading-[1.02] font-semibold tracking-[-0.045em] text-balance text-white sm:text-[3.75rem]">
            Quero testar o <span className="bg-[image:var(--cos-ai-light)] bg-clip-text text-transparent">Apresenta.ai</span>
          </h2>
          <p className="mt-5 text-lg text-[#cfcce6]">
            Estamos construindo isso com quem apresenta. Conte como você usaria e fale com a equipe. Leva um minuto.
          </p>
          <div className="mt-10 hidden gap-4 lg:flex" aria-hidden="true">
            <img src={asset('assets/decks/oficina-enquete.jpg')} alt="" className="cos-float w-56 -rotate-3 rounded-xl shadow-2xl ring-1 ring-white/15" />
            <img src={asset('assets/decks/dlw-taxonomia.jpg')} alt="" className="cos-float mt-10 w-56 rotate-3 rounded-xl shadow-2xl ring-1 ring-white/15 [animation-delay:-3s]" />
          </div>
        </div>
        <div className="text-foreground">
          <ContactForm source="site" submitLabel="Quero testar" />
        </div>
      </div>
    </section>
  )
}

export function CosmosHome() {
  const [still, setStill] = useState(false)
  const v = useHomeVariants()
  return (
    <div className="cosmos" data-still={still ? '' : undefined}>
      <Hero still={still} onToggle={() => setStill((s) => !s)} />
      <Features />
      {(v.historia === 'both' || v.historia === 'tour') && <HistoriaTour />}
      <Audiences scenes={v.historia === 'both' || v.historia === 'cards'} />
      <Examples />
      <FaqBlock />
      <FinalCta />
    </div>
  )
}
