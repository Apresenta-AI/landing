import { type ReactNode, useLayoutEffect, useMemo, useState } from 'react'
import { useReducedMotion } from 'motion/react'
import { CylinderCarousel } from '@/components/motion/cylinder-carousel'
import { StarsBackground } from '@/components/ui/stars-background'
import { ShootingStars } from '@/components/ui/shooting-stars'
import { FeatureRows } from './feature-rows'
import { useInView } from './anim'
import { Modes } from './modes'
import { StillProvider, useStill } from './still'
import { Button } from '@/components/ui/button'
import {
  ArrowRight,
  GraduationCap,
  MessageCircleQuestion,
  Mic,
  Pause,
  Play,
  School,
  Sparkles,
  Users,
} from 'lucide-react'
import { asset } from '@/lib/asset'
import { cn } from '@/lib/utils'
import { deckUrl } from '@/content/landing'
import { useLanding } from '@/content/use-landing'
import { useMsgs } from '@/i18n'
import { Crowd } from './crowd'
import { ContactMission } from './contact-mission'
import { BouncyAccordion } from '@/components/motion/bouncy-accordion'
import { DaySky, Glows, Horizon, Nebula, RingedPlanet, Space, Sparkle, Stars } from './space'

/*
 * Página inicial "cosmos": estrutura no estilo da Gamma (hero centralizado com faixa de slides,
 * linhas de recurso alternadas com painel escuro, cartões por público, números, FAQ, CTA final),
 * com o tema "espaço" do app no lugar do céu. A página é um céu só, com duas passagens:
 * noite (hero) → amanhecer → dia (recursos, públicos, faixa de órbita) → anoitecer → noite (exemplos
 * no horizonte de um planeta, números, FAQ, formulário e rodapé). As passagens são curtas, com
 * um banco de nuvens, e o conteúdo da seção seguinte já começa dentro delas. No tema escuro,
 * cada seção tem a sua nebulosa (cor e posição). Tudo o que aparece nas telas é captura real.
 */


function Pill({ children, dark }: { children: ReactNode; dark?: boolean }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[13px] font-semibold',
        dark
          ? 'bg-white/10 text-white ring-1 ring-white/20 backdrop-blur'
          : 'bg-[color-mix(in_oklch,var(--cos-violet)_12%,transparent)] text-[var(--cos-violet-ink)] ring-1 ring-[color-mix(in_oklch,var(--cos-violet)_18%,transparent)]',
      )}
    >
      {children}
    </span>
  )
}

/** Abertura de seção: chip + título centralizado (como a Gamma). */
function SectionHead({
  id,
  chip,
  icon: Icon = Sparkles,
  children,
  lead,
  dark,
  align = 'center',
}: {
  id: string
  chip: string
  icon?: typeof Sparkles
  children: ReactNode
  lead?: ReactNode
  dark?: boolean
  align?: 'center' | 'left'
}) {
  return (
    <div className={cn(align === 'center' ? 'mx-auto max-w-4xl text-center' : 'max-w-xl')}>
      <Pill dark={dark}>
        <Icon className="size-3.5" aria-hidden="true" /> {chip}
      </Pill>
      <h2
        id={id}
        className={cn(
          'mt-5 text-[clamp(2.25rem,5vw,4rem)] leading-[1.04] font-semibold tracking-[-0.035em] text-balance',
          dark && 'text-white',
        )}
      >
        {children}
      </h2>
      {lead && <p className={cn('mt-5 text-lg text-pretty', dark ? 'text-[#cfcce6]' : 'text-muted-foreground')}>{lead}</p>}
    </div>
  )
}

/** Esmaece a borda de uma seção escura até a cor exata da noite, para emendar sem linha. */

/* ------------------------------------------------------------------ hero */

/** Slides do hero: os do tema do Apresenta.ai misturados com os de apresentações reais. */
const HERO_SLIDES = [
  'assets/hero/oficina-adt-01.jpg',
  'assets/hero/electron-02.jpg',
  'assets/hero/dlw-rio-01.jpg',
  'assets/hero/oficina-adt-15.jpg',
  'assets/hero/electron-06.jpg',
  'assets/hero/dlw-rio-06.jpg',
  'assets/decks/ap-capa.jpg',
  'assets/hero/oficina-adt-06.jpg',
  'assets/hero/electron-33.jpg',
  'assets/hero/dlw-rio-11.jpg',
  'assets/hero/oficina-adt-64.jpg',
  'assets/hero/electron-20.jpg',
  'assets/hero/oficina-adt-24.jpg',
  'assets/hero/dlw-rio-05.jpg',
  'assets/hero/oficina-adt-87.jpg',
]

/** Textos da faixa de slides; `alts` segue a ordem de HERO_SLIDES. */
const SLIDE_ARC_MSGS = {
  pt: {
    label: 'Slides feitos com o Apresenta.ai',
    roleDescription: 'carrossel',
    announce: (i: number, n: number) => `Slide ${i} de ${n}`,
    alts: [
      'Capa da Oficina ADT Studio, desenhada como um quadro de sala de aula',
      'Capa do seminário de Electron, numa área de trabalho com um mascote',
      'Capa da palestra na Digital Learning Week Rio 2026',
      'Slide com o número 2.458 mil matrículas de estudantes da educação especial',
      'Slide “Pois é: todos são feitos com Electron”, com ícones de apps',
      'Slide “Nossa taxonomia do livro didático digital”',
      'Capa “Não apresente slides. Dê aulas vivas.”, no tema do Apresenta.ai',
      'Enquete “O que te trouxe a esta oficina?” num mural de cortiça',
      'Slide “Lembram do Pomodoro? Agora, o app de verdade.”',
      'Slide final “Obrigado! Perguntas?”, com mãos levantadas',
      'Slide “O que é uma boa descrição de imagem”, com uma cadeia alimentar ilustrada',
      'Slide “Ao vivo, nesta tela”, com o app Pomodoro',
      'Slide “D2: WCAG e formatos digitais”',
      'Slide “Aprimorar o fluxo de trabalho do PNLD”',
      'Slide final “Obrigado!” no quadro da Oficina ADT Studio',
    ],
  },
  en: {
    label: 'Slides made with Apresenta.ai',
    roleDescription: 'carousel',
    announce: (i: number, n: number) => `Slide ${i} of ${n}`,
    alts: [
      'Cover of the ADT Studio Workshop, drawn as a classroom board',
      'Cover of the Electron seminar, on a computer desktop with a mascot',
      'Cover of the talk at Digital Learning Week Rio 2026',
      'Slide showing 2,458 thousand special education student enrolments',
      'Slide “That’s right: they’re all built with Electron”, with app icons',
      'Slide “Our taxonomy of the digital textbook”',
      'Cover “Don’t present slides. Give live lessons.”, in the Apresenta.ai theme',
      'Poll “What brought you to this workshop?” on a corkboard',
      'Slide “Remember Pomodoro? Now, the real app.”',
      'Closing slide “Thank you! Questions?”, with raised hands',
      'Slide “What makes a good image description”, with an illustrated food chain',
      'Slide “Live, on this screen”, with the Pomodoro app',
      'Slide “D2: WCAG and digital formats”',
      'Slide “Improving the PNLD workflow”',
      'Closing slide “Thank you!” on the ADT Studio Workshop board',
    ],
  },
  es: {
    label: 'Diapositivas hechas con Apresenta.ai',
    roleDescription: 'carrusel',
    announce: (i: number, n: number) => `Diapositiva ${i} de ${n}`,
    alts: [
      'Portada del Taller ADT Studio, dibujada como una pizarra de aula',
      'Portada del seminario de Electron, en un escritorio de computadora con una mascota',
      'Portada de la charla en la Digital Learning Week Rio 2026',
      'Diapositiva con la cifra de 2.458 mil matrículas de estudiantes de educación especial',
      'Diapositiva “Así es: todas están hechas con Electron”, con íconos de apps',
      'Diapositiva “Nuestra taxonomía del libro de texto digital”',
      'Portada “No presentes diapositivas. Da clases vivas.”, con el tema de Apresenta.ai',
      'Encuesta “¿Qué te trajo a este taller?” en un mural de corcho',
      'Diapositiva “¿Recuerdan el Pomodoro? Ahora, la app de verdad.”',
      'Diapositiva final “¡Gracias! ¿Preguntas?”, con manos levantadas',
      'Diapositiva “Qué es una buena descripción de imagen”, con una cadena alimentaria ilustrada',
      'Diapositiva “En vivo, en esta pantalla”, con la app Pomodoro',
      'Diapositiva “D2: WCAG y formatos digitales”',
      'Diapositiva “Mejorar el flujo de trabajo del PNLD”',
      'Diapositiva final “¡Gracias!” en la pizarra del Taller ADT Studio',
    ],
  },
}

/**
 * Faixa de slides do hero: o Cylinder Carousel do beUI no modo "convexo" (o slide do meio maior e
 * mais alto, os das pontas menores, como a roda de slides da Gamma). Gira sozinho, dá para arrastar,
 * e para com o botão de pausa ou com movimento reduzido.
 */
function SlideArc({ still }: { still: boolean }) {
  const reduce = !!useReducedMotion()
  const [vw, setVw] = useState(1440)
  useLayoutEffect(() => {
    const on = () => setVw(window.innerWidth)
    on()
    window.addEventListener('resize', on)
    return () => window.removeEventListener('resize', on)
  }, [])
  const narrow = vw < 768
  const t = useMsgs(SLIDE_ARC_MSGS)
  return (
    <div className="relative">
      <h2 className="sr-only">{t.label}</h2>
      <CylinderCarousel
        variant="convex"
        key={narrow ? 'n' : 'w'}
        // como a faixa da Gamma: slides quase do mesmo tamanho, lado a lado, e as pontas
        // descendo e girando um pouco, como numa roda vista de cima
        itemSize={narrow ? 300 : 1400}
        visibleItems={narrow ? 1 : 3}
        fill={narrow ? 0.8 : 0.7}
        // no celular o slide tem 80% da largura: afasta os vizinhos para não se sobreporem
        spacing={narrow ? 1.8 : 1}
        minScale={0.94}
        tilt={narrow ? 6 : 7}
        arc={narrow ? 24 : Math.round(vw * 0.035)}
        height={narrow ? 210 : Math.round(vw * 0.17)}
        autoRotate={!still && !reduce}
        autoRotateSpeed={0.1}
        snap={false}
        defaultIndex={1}
        labels={{ roleDescription: t.roleDescription }}
        ariaLabel={t.label}
        announce={(i, n) => t.announce(i + 1, n)}
        className="w-full focus-visible:!ring-white/80"
      >
        {HERO_SLIDES.map((src, i) => (
          <div key={src} className="grid size-full place-items-center">
            <img
              src={asset(src)}
              alt={t.alts[i]}
              draggable={false}
              className="aspect-video w-full rounded-[clamp(12px,1vw,22px)] object-cover shadow-[0_30px_60px_-20px_rgb(0_0_0/0.75),0_0_0_1px_rgb(255_255_255/0.12)] select-none"
            />
          </div>
        ))}
      </CylinderCarousel>
    </div>
  )
}

const HERO_MSGS = {
  pt: {
    title1: 'Seus slides falam.',
    title2: 'Agora a plateia responde.',
    lead: 'O Apresenta.ai transforma o seu conteúdo em apresentações interativas. Quem assiste acompanha, responde e pergunta pelo próprio celular, do jeito que precisa.',
    cta: 'Quero testar',
    newTab: ' (abre em nova aba)',
    pause: 'Pausar animações',
  },
  en: {
    title1: 'Your slides speak.',
    title2: 'Now the audience talks back.',
    lead: 'Apresenta.ai turns your content into interactive presentations. The audience follows along, answers and asks questions from their own phones, in the way that works for them.',
    cta: 'I want to try it',
    newTab: ' (opens in a new tab)',
    pause: 'Pause animations',
  },
  es: {
    title1: 'Tus diapositivas hablan.',
    title2: 'Ahora el público responde.',
    lead: 'Apresenta.ai convierte tu contenido en presentaciones interactivas. Quien asiste sigue, responde y pregunta desde su propio celular, como lo necesite.',
    cta: 'Quiero probarlo',
    newTab: ' (se abre en una pestaña nueva)',
    pause: 'Pausar animaciones',
  },
}

function Hero({ still, onToggle }: { still: boolean; onToggle: () => void }) {
  const reduce = !!useReducedMotion()
  // o céu animado (canvas + estrela cadente) só roda com o topo na tela
  const [heroRef, onScreen] = useInView<HTMLElement>()
  const t = useMsgs(HERO_MSGS)
  const { demoLink } = useLanding()
  return (
    <section ref={heroRef} aria-labelledby="hero-title" className="space-deep relative isolate overflow-hidden pt-[clamp(76px,5vw,104px)]">
      <Space className="-z-10" fade="bottom" stars={still || reduce ? 90 : 0} />
      {!still && !reduce && onScreen && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
          <StarsBackground starDensity={0.00022} className="opacity-90" />
          <ShootingStars starColor="#F1D9FF" trailColor="#A981FF" minDelay={2400} maxDelay={6000} />
        </div>
      )}
      {/* como as águas-vivas da Gamma: um planeta e estrelas do logo flutuando */}
      <RingedPlanet className="cos-float-slow pointer-events-none absolute top-[clamp(150px,11vw,260px)] right-[6%] hidden size-[clamp(110px,8vw,190px)] lg:block" />
      <Sparkle className="cos-float absolute top-[210px] left-[12%] hidden size-7 text-[oklch(0.83_0.15_65)] opacity-90 lg:block" style={{ ['--r' as string]: '-8deg' }} />
      <Sparkle className="cos-float absolute top-[250px] left-[15%] hidden size-3.5 text-[oklch(0.82_0.12_295)] opacity-80 [animation-delay:-3s] lg:block" />

      <div className="relative mx-auto w-[min(110rem,100%-2.5rem)] pt-14 text-center sm:pt-[clamp(3.5rem,4.5vw,7rem)]">
        <h1 id="hero-title" className="mx-auto max-w-[26ch] text-[2.7rem] leading-[1.02] font-semibold tracking-[-0.045em] text-balance sm:text-[clamp(4.25rem,5.3vw,8.25rem)]">
          <span className="block">{t.title1}</span>
          <span className="block bg-[image:var(--cos-ai-light)] bg-clip-text pb-[0.12em] text-transparent">{t.title2}</span>
        </h1>
        <p className="mx-auto mt-6 max-w-[44ch] text-[17px] text-[#d6d3ec] text-pretty sm:mt-[clamp(1.5rem,1.8vw,2.5rem)] sm:text-[clamp(1.25rem,1.45vw,2rem)]">
          {t.lead}
        </p>
        <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:mt-[clamp(2.25rem,2.6vw,3.5rem)] sm:flex-row">
          <Button asChild className="h-14 w-full rounded-full bg-white px-8 text-[17px] font-semibold sm:h-[clamp(3.5rem,3.6vw,5rem)] sm:px-[clamp(2rem,2.4vw,3.25rem)] sm:text-[clamp(1.05rem,1.2vw,1.6rem)] text-[#0b0a1a] shadow-[0_10px_40px_-10px_rgb(168_140_255/0.8)] transition-transform hover:-translate-y-0.5 hover:bg-white sm:w-auto">
            <a href="#contato">{t.cta}</a>
          </Button>
          <a
            href={deckUrl('apresenta')}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-1.5 px-2 text-[17px] font-semibold text-white underline-offset-4 hover:underline sm:text-[clamp(1.05rem,1.2vw,1.6rem)]"
          >
            {demoLink} <ArrowRight className="size-4" aria-hidden="true" />
            <span className="sr-only">{t.newTab}</span>
          </a>
        </div>
      </div>

      <div className="relative mt-16 pb-[clamp(120px,10vw,240px)] sm:mt-[clamp(4.5rem,5vw,7rem)]">
        <SlideArc still={still} />
        {/* a noite vira dia por cima da base dos slides, como as nuvens sob os slides da Gamma */}
        <Horizon to="day" overlay className="!absolute inset-x-0 bottom-0 z-10" style={{ height: 'clamp(280px, 22vw, 520px)' }} />
        <button
          type="button"
          onClick={onToggle}
          aria-pressed={still}
          aria-label={t.pause}
          className="absolute -top-14 right-[max(1.25rem,calc((100%-110rem)/2))] z-20 sm:-top-16 inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-full bg-[#0b0a1a]/40 px-3 sm:px-4 text-[14px] font-semibold text-[#d6d3ec] ring-1 ring-white/20 backdrop-blur hover:bg-white/10"
        >
          {still ? <Play className="size-4" aria-hidden="true" /> : <Pause className="size-4" aria-hidden="true" />}
          <span className="hidden sm:inline">{t.pause}</span>
        </button>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ recursos */






const FEATURES_MSGS = {
  pt: {
    chip: 'Recursos',
    lead: 'Projetor para todo mundo, celular para cada um.',
    title: 'Uma apresentação que ',
    titleAccent: 'conversa com a sala',
    titleEnd: '.',
    newTab: ' (abre em nova aba)',
    cta: 'Quero testar',
  },
  en: {
    chip: 'Features',
    lead: 'The projector for everyone, a phone for each person.',
    title: 'A presentation that ',
    titleAccent: 'talks with the room',
    titleEnd: '.',
    newTab: ' (opens in a new tab)',
    cta: 'I want to try it',
  },
  es: {
    chip: 'Funciones',
    lead: 'El proyector para todos, el celular para cada uno.',
    title: 'Una presentación que ',
    titleAccent: 'conversa con la sala',
    titleEnd: '.',
    newTab: ' (se abre en una pestaña nueva)',
    cta: 'Quiero probarlo',
  },
}

function Features() {
  const t = useMsgs(FEATURES_MSGS)
  const { demoLink } = useLanding()
  return (
    <section id="recursos" aria-labelledby="recursos-title" className="relative scroll-mt-16 pt-6 pb-24 sm:pt-10 sm:pb-32">
      <Nebula className="top-[2%] -left-[12%] h-[900px] w-[62%]" color="oklch(0.45 0.22 295 / 0.45)" />
      <div className="container-page">
        <SectionHead id="recursos-title" chip={t.chip} icon={Sparkles} lead={t.lead}>
          {t.title}<span className="bg-[image:var(--cos-ai)] bg-clip-text text-transparent">{t.titleAccent}</span>{t.titleEnd}
        </SectionHead>
        <div className="mt-16 sm:mt-20"><FeatureRows /></div>
        {/* um CTA depois das linhas de recurso (como a Gamma repete o botão) */}
        <div className="mt-20 flex flex-col items-stretch justify-center gap-3 sm:mt-28 sm:flex-row sm:items-center">
          <a
            href={deckUrl('apresenta')}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-13 items-center justify-center gap-2 rounded-full bg-[#0b0a1a] px-7 text-[16px] font-semibold whitespace-nowrap text-white shadow-[0_14px_40px_-14px_oklch(0.4_0.22_295/0.8)] transition-transform hover:-translate-y-0.5 motion-reduce:transition-none dark:bg-white dark:text-[#0b0a1a]"
          >
            {demoLink} <ArrowRight className="size-4" aria-hidden="true" />
            <span className="sr-only">{t.newTab}</span>
          </a>
          <a
            href="#contato"
            className="inline-flex h-13 items-center justify-center rounded-full px-6 text-[16px] font-semibold text-foreground ring-1 ring-[color-mix(in_oklch,var(--cos-violet)_35%,transparent)] hover:bg-[color-mix(in_oklch,var(--cos-violet)_8%,transparent)]"
          >
            {t.cta}
          </a>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ para quem */

const MODES_SECTION_MSGS = {
  pt: {
    chip: 'Dois modos',
    lead: 'Ao criar a apresentação, você escolhe o modo. Os slides são os mesmos; muda o que quem assiste pode fazer.',
    title: 'Um modo para a sala de aula, outro para o palco.',
  },
  en: {
    chip: 'Two modes',
    lead: 'When you create the presentation, you pick the mode. The slides stay the same; what changes is what the audience can do.',
    title: 'One mode for the classroom, another for the stage.',
  },
  es: {
    chip: 'Dos modos',
    lead: 'Al crear la presentación, eliges el modo. Las diapositivas son las mismas; cambia lo que puede hacer quien asiste.',
    title: 'Un modo para el aula, otro para el escenario.',
  },
}

function ModesSection() {
  const t = useMsgs(MODES_SECTION_MSGS)
  return (
    <section id="para-quem" aria-labelledby="para-quem-title" className="relative scroll-mt-16 pb-24 sm:pb-32">
      <div className="container-page">
        <SectionHead
          id="para-quem-title"
          chip={t.chip}
          icon={Users}
          lead={t.lead}
        >
          {t.title}
        </SectionHead>
        <Modes />
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ faixa de órbita (fim do dia) */

/* curva quadrática no quadro 1440x260: (-20,230) → controle (720,-60) → (1460,230) */
const ORBIT_BODIES = [
  { x: 20, y: 135, d: 14, c: 'oklch(0.85 0.08 295), oklch(0.55 0.24 295)', g: 'oklch(0.55 0.24 295 / 0.55)' },
  { x: 50, y: 85, d: 24, c: 'oklch(0.95 0.08 70), oklch(0.75 0.16 40) 45%, oklch(0.58 0.22 350)', g: 'oklch(0.65 0.2 350 / 0.55)' },
  { x: 80, y: 135, d: 11, c: 'oklch(0.95 0.06 80), oklch(0.72 0.16 60)', g: 'oklch(0.72 0.16 60 / 0.6)' },
]

/** O "momento de paisagem" do dia: uma órbita que cruza a página, com três astros nela (decorativo, parado). */
function OrbitStrip() {
  return (
    <div aria-hidden="true" className="pointer-events-none relative h-[200px] sm:h-[260px]">
      <svg viewBox="0 0 1440 260" preserveAspectRatio="none" className="absolute inset-0 size-full overflow-visible">
        <defs>
          <linearGradient id="cos-orbit-grad" x1="0" x2="1">
            <stop offset="0" stopColor="oklch(0.55 0.24 295)" stopOpacity="0" />
            <stop offset="0.25" stopColor="oklch(0.55 0.24 295)" stopOpacity="0.45" />
            <stop offset="0.6" stopColor="oklch(0.62 0.22 340)" stopOpacity="0.45" />
            <stop offset="1" stopColor="oklch(0.7 0.17 50)" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d="M -20 230 Q 720 -60 1460 230" fill="none" stroke="url(#cos-orbit-grad)" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
        <path d="M -20 250 Q 720 -20 1460 250" fill="none" className="cos-orbit-line" strokeWidth="1" strokeDasharray="2 8" vectorEffect="non-scaling-stroke" />
      </svg>
      {ORBIT_BODIES.map((o) => (
        <span
          key={o.x}
          className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{
            left: `${o.x}%`,
            top: `${(o.y / 260) * 100}%`,
            width: o.d,
            height: o.d,
            background: `radial-gradient(circle at 32% 30%, ${o.c})`,
            boxShadow: `0 0 0 ${o.d / 3}px color-mix(in oklch, white 55%, transparent), 0 0 ${o.d * 1.6}px ${o.d / 2}px ${o.g}`,
          }}
        />
      ))}
      <span className="cos-moon absolute top-[37.5%] left-[35%] size-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full" />
      <Sparkle className="absolute top-[12%] left-[64%] size-3.5 text-[var(--spark-amber)]" />
      <Sparkle className="absolute top-[58%] left-[8%] size-2.5 text-[var(--spark-violet)]" />
      <Sparkle className="absolute top-[62%] right-[7%] size-3 text-[var(--spark-amber)]" />
    </div>
  )
}

/* ------------------------------------------------------------------ faq (na noite, depois da prova) */

const FAQ_CLASSES = {
  item: 'bg-white/[0.06] text-white ring-1 ring-inset ring-white/10 backdrop-blur',
  trigger: 'min-h-16 gap-4 px-6 py-4 sm:px-7 focus-visible:outline-[oklch(0.82_0.12_295)]',
  title: '!whitespace-normal !overflow-visible text-[17px] leading-snug font-semibold text-white',
  chevron: 'size-8 rounded-full bg-white/10 text-white',
  description: 'px-1 text-[16px] leading-relaxed text-[#cfcce6] sm:px-2',
}

/**
 * Acordeão do FAQ (beUI). Uma cópia invisível, com a resposta mais longa aberta, fica na mesma
 * célula da grade e reserva a altura máxima: abrir uma pergunta não empurra o formulário abaixo.
 */
function FaqAccordion() {
  const { faq } = useLanding()
  // ids estáveis entre idiomas; a resposta mais longa (que reserva a altura) é calculada por idioma
  const items = useMemo(() => faq.map((f, i) => ({ id: `faq-${i}`, title: f.q, description: f.a })), [faq])
  const longest = useMemo(() => items.reduce((a, b) => (b.description.length > a.description.length ? b : a)).id, [items])
  return (
    <div className="grid items-start [&>*]:[grid-area:1/1]">
      <div aria-hidden="true" inert className="pointer-events-none invisible">
        <BouncyAccordion key={longest} items={items} defaultValue={longest} classNames={FAQ_CLASSES} />
      </div>
      <BouncyAccordion items={items} classNames={FAQ_CLASSES} headingLevel={3} />
    </div>
  )
}

const FAQ_MSGS = {
  pt: { chip: 'FAQ', title: 'Perguntas frequentes', notFound: 'Não achou a resposta?', contact: 'Fale com a equipe' },
  en: { chip: 'FAQ', title: 'Frequently asked questions', notFound: 'Didn’t find your answer?', contact: 'Talk to the team' },
  es: { chip: 'FAQ', title: 'Preguntas frecuentes', notFound: '¿No encontraste la respuesta?', contact: 'Habla con el equipo' },
}

function FaqBlock() {
  const t = useMsgs(FAQ_MSGS)
  return (
    <section id="faq" aria-labelledby="faq-title" className="dark space-deep relative isolate scroll-mt-16 overflow-hidden bg-[var(--night)] pt-16 pb-12 text-foreground sm:pt-20 sm:pb-16">
      <Stars count={40} className="-z-10" />
      <Glows>
        <Nebula darkOnly={false} className="top-[15%] -right-[10%] h-[560px] w-[50%]" color="oklch(0.45 0.18 260 / 0.35)" />
        <Nebula darkOnly={false} className="top-[35%] -left-[8%] h-[360px] w-[35%]" color="oklch(0.45 0.22 295 / 0.25)" />
      </Glows>
      <div className="container-page grid gap-10 lg:grid-cols-[2fr_3fr] lg:gap-16">
        <div>
          <SectionHead id="faq-title" chip={t.chip} icon={MessageCircleQuestion} align="left" dark>
            {t.title}
          </SectionHead>
          <p className="mt-4 text-lg text-[#cfcce6]">
            {t.notFound}{' '}
            <a href="#contato" className="inline-flex min-h-11 items-center font-semibold text-[oklch(0.82_0.12_295)] underline underline-offset-4">
              {t.contact}
            </a>
          </p>
        </div>
        <FaqAccordion />
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ exemplos + números (horizonte de um planeta) */

/** O céu de Exemplos: um brilho violeta e rosa atrás do título, sem forma. */
function ExamplesGlow() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
      <div className="absolute top-[4rem] left-1/2 h-[34rem] w-[min(76rem,140vw)] -translate-x-1/2 rounded-[50%] bg-[radial-gradient(closest-side,oklch(0.55_0.24_300/0.75),oklch(0.5_0.22_330/0.3)_55%,transparent)] blur-2xl" />
      <div className="absolute top-[14rem] left-[58%] h-[18rem] w-[min(36rem,80vw)] -translate-x-1/2 rounded-[50%] bg-[radial-gradient(closest-side,oklch(0.65_0.2_350/0.45),transparent)] blur-2xl" />
    </div>
  )
}

const EXAMPLES_MSGS = {
  pt: { open: 'Abrir a apresentação (abre em nova aba)' },
  en: { open: 'Open the presentation (opens in a new tab)' },
  es: { open: 'Abrir la presentación (se abre en una pestaña nueva)' },
}

function Examples() {
  const t = useMsgs(EXAMPLES_MSGS)
  const { examples } = useLanding()
  return (
    <section id="exemplos" aria-labelledby="exemplos-title" className="space-deep relative isolate scroll-mt-16 overflow-hidden pt-24 pb-20 sm:pt-32">
      <Space variant="band" stars={70} className="-z-10" />
      <ExamplesGlow />
      <Sparkle className="cos-float absolute top-[9rem] left-[12%] size-4 text-[oklch(0.83_0.15_65)]" />
      <Sparkle className="cos-float absolute top-[6rem] right-[15%] size-3 text-[oklch(0.82_0.12_295)] [animation-delay:-3s]" />
      <div className="container-page">
        <SectionHead id="exemplos-title" chip={examples.eyebrow} icon={Play} dark lead={examples.description}>
          {examples.title}
        </SectionHead>
        {/* no celular, um trilho com encaixe (dá para ver a ponta do próximo cartão) */}
        <ul className="cos-rail -mx-5 mt-14 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pt-2 pb-4 lg:mx-0 lg:grid lg:snap-none lg:grid-cols-3 lg:items-start lg:gap-6 lg:overflow-visible lg:px-0">
          {examples.items.map((e, i) => (
            <li key={e.deck} className="w-[82vw] max-w-[22rem] shrink-0 snap-center lg:w-auto lg:max-w-none">
              <a
                href={deckUrl(e.deck)}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  'group flex h-full flex-col overflow-hidden rounded-[1.75rem] bg-white/[0.06] p-2 ring-1 ring-white/15 backdrop-blur transition-[background-color,translate] duration-300 hover:-translate-y-1 hover:bg-white/[0.1] motion-reduce:transition-none',
                  i === 1 && 'lg:-translate-y-8 lg:hover:-translate-y-9',
                )}
              >
                <img src={asset(e.image)} alt={e.imageAlt} loading="lazy" className="aspect-[16/10] w-full rounded-[1.3rem] object-cover" />
                <div className="flex flex-1 items-end justify-between gap-3 px-4 pt-4 pb-3">
                  <div>
                    <p className="text-[13px] font-semibold text-[#cfcce6]">{e.context}</p>
                    <h3 className="mt-1 text-xl font-semibold text-white">{e.title}</h3>
                  </div>
                  <span className="grid size-11 shrink-0 place-items-center rounded-full bg-white text-[#0b0a1a] transition-transform group-hover:translate-x-0.5">
                    <ArrowRight className="size-5" aria-hidden="true" />
                    <span className="sr-only">{t.open}</span>
                  </span>
                </div>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

const NUMBERS_MSGS = {
  pt: {
    chip: 'Sala cheia',
    lead: 'Do auditório lotado à turma de 40: todo mundo acompanha junto, sem travar.',
    title: 'Feito para a sala cheia.',
  },
  en: {
    chip: 'Full room',
    lead: 'From a packed auditorium to a class of 40: everyone follows along together, without lag.',
    title: 'Built for a full room.',
  },
  es: {
    chip: 'Sala llena',
    lead: 'Del auditorio repleto al grupo de 40: todos siguen juntos, sin trabas.',
    title: 'Hecho para la sala llena.',
  },
}

function Numbers() {
  const t = useMsgs(NUMBERS_MSGS)
  return (
    <section id="numeros" aria-labelledby="numeros-title" className="space-deep relative isolate overflow-hidden pt-16 pb-12 sm:pb-16">
      <Space variant="band" stars={40} className="-z-10" />
      <div className="container-page">
        <SectionHead id="numeros-title" chip={t.chip} icon={Users} dark lead={t.lead}>
          {t.title}
        </SectionHead>
        <Crowd />
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ cta final */

/** Ícones dos públicos (na mesma ordem de `who` em CTA_MSGS); o id fica estável entre idiomas. */
const CTA_WHO = [
  { id: 'professores', icon: GraduationCap },
  { id: 'escolas', icon: School },
  { id: 'palestrantes', icon: Mic },
]

const CTA_MSGS = {
  pt: {
    pill: 'Beta fechado',
    titleBefore: 'Leve o ',
    titleAfter: ' para a sua sala',
    text: 'Estamos testando com um grupo seleto de professores, escolas e apresentadores. Conte onde você usaria e a equipe fala com você.',
    who: [
      { who: 'Professores', what: 'a turma toda participando da sua aula' },
      { who: 'Escolas', what: 'para várias turmas e para a formação dos professores' },
      { who: 'Palestrantes', what: 'a plateia respondendo no celular, do fundo do auditório' },
    ],
  },
  en: {
    pill: 'Closed beta',
    titleBefore: 'Bring ',
    titleAfter: ' to your room',
    text: 'We’re testing with a select group of teachers, schools and presenters. Tell us where you’d use it and the team will get in touch.',
    who: [
      { who: 'Teachers', what: 'the whole class taking part in your lesson' },
      { who: 'Schools', what: 'for many classes and for teacher training' },
      { who: 'Speakers', what: 'the audience answering on their phones, even from the back row' },
    ],
  },
  es: {
    pill: 'Beta cerrada',
    titleBefore: 'Lleva ',
    titleAfter: ' a tu sala',
    text: 'Estamos probando con un grupo selecto de docentes, escuelas y presentadores. Cuéntanos dónde lo usarías y el equipo se pondrá en contacto contigo.',
    who: [
      { who: 'Docentes', what: 'toda la clase participando en tu clase' },
      { who: 'Escuelas', what: 'para varios grupos y para la formación docente' },
      { who: 'Conferencistas', what: 'el público respondiendo desde el celular, hasta desde el fondo del auditorio' },
    ],
  },
}

function CtaHead() {
  const t = useMsgs(CTA_MSGS)
  return (
    <>
      <Pill dark>
        <Sparkles className="size-3.5" aria-hidden="true" /> {t.pill}
      </Pill>
      <h2 id="contato-title" className="mt-5 text-[2.6rem] leading-[1.02] font-semibold tracking-[-0.045em] text-balance text-white sm:text-[3.75rem]">
        {t.titleBefore}<span className="bg-[image:var(--cos-ai-light)] bg-clip-text text-transparent">Apresenta.ai</span>{t.titleAfter}
      </h2>
      <p className="mt-5 text-lg text-[#cfcce6]">
        {t.text}
      </p>
    </>
  )
}

function CtaWho() {
  const t = useMsgs(CTA_MSGS)
  const who = CTA_WHO.map((c, i) => ({ ...c, ...t.who[i] }))
  return (
    <ul className="mt-7 grid gap-4">
      {who.map((c) => (
        <li key={c.id} className="flex items-center gap-4 text-[16px] text-[#cfcce6]">
          <span className="grid size-11 shrink-0 place-items-center rounded-full bg-white/10 text-white ring-1 ring-white/15">
            <c.icon className="size-5" aria-hidden="true" />
          </span>
          <span>
            <strong className="font-semibold text-white">{c.who}:</strong> {c.what}
          </span>
        </li>
      ))}
    </ul>
  )
}

/** Chamada final: texto e públicos à esquerda, formulário de "missão" no espaço à direita. */
function FinalCta() {
  return (
    <section id="contato" aria-labelledby="contato-title" className="space-deep relative isolate scroll-mt-16 overflow-hidden bg-[var(--night)] pt-16 pb-12 sm:pt-24 sm:pb-16">
      <Stars count={50} className="-z-10" />
      <Glows>
        <Nebula darkOnly={false} className="top-[18%] -left-[10%] h-[620px] w-[55%]" color="oklch(0.46 0.24 295 / 0.4)" />
        <Nebula darkOnly={false} className="top-[40%] -right-[8%] h-[520px] w-[45%]" color="oklch(0.5 0.2 330 / 0.28)" />
      </Glows>
      <div className="container-page grid items-start gap-12 lg:grid-cols-[5fr_6fr] lg:gap-16">
        <div className="lg:sticky lg:top-24">
          <CtaHead />
          <CtaWho />
        </div>
        <div className="lg:mt-12">
          <ContactMission />
        </div>
      </div>
    </section>
  )
}

function useFixedLightTheme() {
  useLayoutEffect(() => {
    const root = document.documentElement
    const wasDark = root.classList.contains('dark')
    root.classList.remove('dark')
    root.setAttribute('data-fixed-theme', '')
    return () => {
      root.removeAttribute('data-fixed-theme')
      if (wasDark) root.classList.add('dark')
    }
  }, [])
}

export function CosmosHome() {
  useFixedLightTheme()
  return (
    <StillProvider>
      <CosmosBody />
    </StillProvider>
  )
}

function CosmosBody() {
  const { still, toggle } = useStill()
  return (
    <div className="cosmos overflow-x-clip" data-still={still ? '' : undefined}>
      <Hero still={still} onToggle={toggle} />
      {/* amanhecer → dia: recursos, públicos e perguntas */}
      <div className="relative isolate">
        <DaySky seed={3} sparkles={22} rings="right" />
        <Features />
        <ModesSection />
        <OrbitStrip />
        {/* anoitecer: um planeta atravessa a passagem */}
        <Horizon to="night">
          <RingedPlanet className="absolute top-[18%] left-[8%] hidden size-[110px] opacity-90 sm:block" />
          <Sparkle className="absolute top-[30%] right-[14%] size-4 text-[var(--spark-amber)]" />
          <Sparkle className="absolute top-[56%] right-[22%] size-2.5 text-[var(--spark-violet)]" />
        </Horizon>
      </div>
      {/* noite até o fim: exemplos, números, perguntas, formulário e rodapé */}
      <Examples />
      <Numbers />
      <FaqBlock />
      <FinalCta />
    </div>
  )
}
