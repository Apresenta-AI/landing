import { useEffect, useId, useRef, useState, type FormEvent } from 'react'
import { useReducedMotion } from 'motion/react'
import { ArrowLeft, ArrowRight, Check, Send, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { asset } from '@/lib/asset'
import { cn } from '@/lib/utils'
import { audienceFeatures, RUNTIME_URL } from '@/content/landing'
import { Eyebrow, Section } from '../sections'

function Heading({ id }: { id: string }) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      <Eyebrow>{audienceFeatures.eyebrow}</Eyebrow>
      <h2 id={id} className="mt-4 text-3xl text-balance sm:text-[2.6rem] sm:leading-[1.1]">
        {audienceFeatures.title}
      </h2>
      <p className="mt-4 text-lg text-muted-foreground text-pretty">{audienceFeatures.lead}</p>
    </div>
  )
}

/* ─── B · cartas em leque nas cores das camadas do logo (#21) ─────────────── */

const FAN = [
  {
    title: 'Perguntar sem se expor',
    body: 'Por padrão, a pergunta vai só para quem apresenta. Dá para mandar sem nome, até para o professor.',
    shot: 'assets/decks/phone-ask.jpg',
    alt: 'Bandeja de perguntas com a opção "Só o professor" marcada.',
    fill: 'bg-fill-lilac',
  },
  {
    title: 'Sinais de um toque',
    body: '"Não entendi" e "Explicar mais devagar" chegam ao seu celular. O projetor nunca mostra quem pediu.',
    shot: 'assets/decks/phone-slow.jpg',
    alt: 'Celular com o botão "Explicar mais devagar" acionado.',
    fill: 'bg-fill-cyan',
  },
  {
    title: 'Ajustes para cada um',
    body: 'Leitura facilitada, fundo creme e modo calmo, para dislexia, TEA e sensibilidade a estímulos.',
    shot: 'assets/decks/phone-ajustes2.jpg',
    alt: 'Painel de ajustes com Leitura facilitada, Fundo creme e Modo calmo.',
    fill: 'bg-fill-peach',
  },
  {
    title: 'Modo acessível',
    body: 'Leitor de tela com a aula em texto por títulos, ou baixa visão com slide ampliado e leitura em voz alta.',
    shot: 'assets/decks/phone-reader.jpg',
    alt: 'Modo leitor de tela: o slide em texto, seguido da enquete.',
    fill: 'bg-fill-pink',
  },
  {
    title: 'Enquete e mural',
    body: 'Todo mundo responde do lugar. O projetor mostra só os totais da sala.',
    shot: 'assets/decks/phone-poll.jpg',
    alt: 'Enquete no celular com o voto registrado.',
    fill: 'bg-fill-lilac',
  },
]

export function FeaturesB() {
  const id = useId()
  return (
    <Section id="para-quem-assiste" labelledBy={`${id}-t`}>
      <Heading id={`${id}-t`} />
      <p id={`${id}-hint`} className="mt-6 text-center text-sm text-muted-foreground max-lg:sr-only">
        Passe o mouse ou use Tab para abrir o leque.
      </p>
      {/* Desktop: leque que abre com o mouse ou com o foco. Celular: fila que rola de lado. */}
      <ul
        className="group/fan no-scrollbar -mx-5 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-6 lg:relative lg:mx-auto lg:h-[34rem] lg:max-w-[78rem] lg:overflow-visible lg:px-0"
        aria-label="Recursos para quem assiste"
      >
        {FAN.map((c, i) => {
          const k = i - (FAN.length - 1) / 2
          return (
            <li
              key={c.title}
              tabIndex={0}
              aria-labelledby={`${id}-c${i}`}
              aria-describedby={`${id}-hint`}
              style={{ '--k': k } as React.CSSProperties}
              className={cn(
                'fan-card flex w-[78%] shrink-0 snap-center flex-col overflow-hidden rounded-[1.75rem] p-6 shadow-card outline-offset-4 focus-visible:outline-2 focus-visible:outline-ring sm:w-[46%] lg:absolute lg:bottom-0 lg:left-1/2 lg:w-[15rem] lg:p-6',
                c.fill,
              )}
            >
              <h3 id={`${id}-c${i}`} className="text-xl text-balance">
                {c.title}
              </h3>
              <p className="mt-2 text-[0.95rem] text-foreground/80">{c.body}</p>
              <div className="mt-5 flex flex-1 items-end justify-center">
                <img
                  src={asset(c.shot)}
                  alt={c.alt}
                  loading="lazy"
                  width={390}
                  height={844}
                  className="aspect-[390/520] w-[80%] translate-y-8 rounded-t-[1.2rem] border-[5px] border-b-0 border-[#1b2240] object-cover object-top dark:border-[#2e3254]"
                />
              </div>
            </li>
          )
        })}
      </ul>
    </Section>
  )
}

/* ─── C · carrossel de atividades para testar aqui, com plateia simulada (#10) ─── */

const SIM_NOTE = 'Plateia simulada para demonstração: os outros votos não são de pessoas reais.'

/** Soma votos simulados em menos de 4 s e para (sem movimento contínuo). */
function useSimulatedVotes(target: number[], start: boolean) {
  const [votes, setVotes] = useState(target.map(() => 0))
  const reduce = useReducedMotion()
  useEffect(() => {
    if (!start) return
    if (reduce) {
      setVotes(target)
      return
    }
    const queue = target.flatMap((n, i) => Array(n).fill(i) as number[]).sort(() => Math.random() - 0.5)
    let k = 0
    const t = setInterval(() => {
      const i = queue[k++]
      setVotes((v) => v.map((x, j) => (j === i ? x + 1 : x)))
      if (k >= queue.length) clearInterval(t)
    }, 280)
    return () => clearInterval(t)
  }, [start, reduce]) // eslint-disable-line react-hooks/exhaustive-deps
  return votes
}

function PollCard() {
  const options = [
    'Quero tornar meu material acessível',
    'Tenho estudante com deficiência na turma',
    'Quero conhecer o ADT Studio',
    'Quero entender como usar IA com cuidado',
    'Quero me atualizar sobre inclusão',
    'Outro motivo',
  ]
  const TARGET = [4, 2, 1, 2, 1, 1]
  const [mine, setMine] = useState<number | null>(null)
  const sim = useSimulatedVotes(TARGET, mine !== null)
  const simDone = sim.reduce((a, b) => a + b, 0) === TARGET.reduce((a, b) => a + b, 0)
  const votes = sim.map((v, i) => v + (mine === i ? 1 : 0))
  const total = votes.reduce((a, b) => a + b, 0)
  return (
    <div>
      <p className="font-mono text-xs font-semibold tracking-wide text-brand uppercase">Enquete · Oficina ADT Studio</p>
      <h3 className="mt-2 text-2xl">Vim para a oficina porque…</h3>
      <fieldset className="mt-5 grid gap-2.5">
        <legend className="sr-only">Escolha o motivo principal</legend>
        {options.map((o, i) => {
          const pct = total ? Math.round((votes[i] / total) * 100) : 0
          return (
            <button
              key={o}
              type="button"
              onClick={() => mine === null && setMine(i)}
              aria-pressed={mine === i}
              aria-disabled={mine !== null && mine !== i}
              className={cn(
                'relative min-h-12 overflow-hidden rounded-xl border px-4 py-3 text-left font-semibold transition-colors',
                mine === i ? 'border-foreground' : 'border-input/60 bg-card hover:bg-muted',
              )}
            >
              {mine !== null && (
                <span aria-hidden="true" className="absolute inset-y-0 left-0 bg-fill-lilac transition-[width] duration-300 motion-reduce:transition-none" style={{ width: `${pct}%` }} />
              )}
              <span className="relative flex items-center justify-between gap-3">
                <span>{o}</span>
                {mine !== null && <span className="shrink-0 font-mono text-sm">{pct}%</span>}
              </span>
            </button>
          )
        })}
      </fieldset>
      <p className="mt-3 text-sm text-muted-foreground">
        {mine === null ? 'Toque numa opção para votar.' : `${total} ${total === 1 ? 'voto' : 'votos'}, incluindo o seu. ${SIM_NOTE}`}
      </p>
      <p className="sr-only" aria-live="polite">
        {mine !== null && simDone ? `Voto registrado. Resultado com ${total} votos, ${total - 1} de uma plateia simulada.` : ''}
      </p>
    </div>
  )
}

const SAMPLE_IDEAS = [
  'Uma aluna com baixa visão não conseguia ler o PDF projetado.',
  'A turma pediu legenda no vídeo da aula.',
  'Um estudante cego acompanhou a aula pelo leitor de tela.',
]

function BoardCard() {
  const id = useId()
  const [mine, setMine] = useState<string | null>(null)
  const [shown, setShown] = useState(0)
  const mineRef = useRef<HTMLLIElement>(null)
  useEffect(() => {
    if (mine !== null) mineRef.current?.focus()
  }, [mine])
  const reduce = useReducedMotion()
  useEffect(() => {
    if (mine === null) return
    if (reduce) {
      setShown(SAMPLE_IDEAS.length)
      return
    }
    const t = setInterval(() => setShown((n) => (n >= SAMPLE_IDEAS.length ? (clearInterval(t), n) : n + 1)), 700)
    return () => clearInterval(t)
  }, [mine, reduce])
  const send = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const v = String(new FormData(e.currentTarget).get('idea') ?? '').trim()
    if (v) setMine(v.slice(0, 140))
  }
  return (
    <div>
      <p className="font-mono text-xs font-semibold tracking-wide text-brand uppercase">Mural · Oficina ADT Studio</p>
      <h3 className="mt-2 text-2xl">Conte um caso da sua sala</h3>
      {mine === null ? (
        <form onSubmit={send} className="mt-5 flex gap-2">
          <label htmlFor={`${id}-idea`} className="sr-only">
            Sua ideia
          </label>
          <input
            id={`${id}-idea`}
            name="idea"
            maxLength={140}
            placeholder="Escreva uma ideia curta"
            className="min-h-12 flex-1 rounded-xl border border-input bg-background px-4 text-base placeholder:text-muted-foreground"
          />
          <Button type="submit" className="h-12 rounded-xl bg-primary px-5 font-bold text-primary-foreground hover:bg-primary-hover">
            <Send className="size-4" aria-hidden="true" /> Enviar
          </Button>
        </form>
      ) : null}
      <ul className="mt-5 grid gap-2.5">
        {mine && (
          <li ref={mineRef} tabIndex={-1} className="rounded-xl border border-foreground bg-card px-4 py-3 focus-visible:outline-2 focus-visible:outline-ring">
            <span className="block text-sm font-semibold text-muted-foreground">Você</span>
            {mine}
          </li>
        )}
        {SAMPLE_IDEAS.slice(0, shown).map((t) => (
          <li key={t} className="animate-in fade-in rounded-xl bg-fill-peach px-4 py-3 motion-reduce:animate-none">
            <span className="block text-sm font-semibold text-foreground/75">Exemplo simulado</span>
            {t}
          </li>
        ))}
      </ul>
      <p className="mt-3 text-sm text-muted-foreground">
        {mine === null
          ? 'No projetor, as ideias aparecem sem o nome de quem escreveu. Aqui, sua ideia não é enviada a ninguém.'
          : 'As outras ideias são exemplos para a demonstração. Sua ideia não foi enviada a ninguém.'}
      </p>
      <p className="sr-only" aria-live="polite">
        {mine !== null && shown >= SAMPLE_IDEAS.length ? `${SAMPLE_IDEAS.length} exemplos simulados apareceram no mural.` : ''}
      </p>
    </div>
  )
}

function QuizCard() {
  const options = [
    { t: 'Lei Brasileira de Inclusão (Lei 13.146/2015)', ok: true },
    { t: 'Lei Geral de Proteção de Dados', ok: false },
    { t: 'Marco Civil da Internet', ok: false },
  ]
  const [mine, setMine] = useState<number | null>(null)
  return (
    <div>
      <p className="font-mono text-xs font-semibold tracking-wide text-brand uppercase">Quiz de exemplo · tema da Oficina ADT Studio</p>
      <h3 className="mt-2 text-2xl text-balance">Qual lei garante a estudantes com deficiência o acesso a materiais acessíveis?</h3>
      <fieldset className="mt-5 grid gap-2.5">
        <legend className="sr-only">Escolha uma resposta</legend>
        {options.map((o, i) => (
          <button
            key={o.t}
            type="button"
            onClick={() => mine === null && setMine(i)}
            aria-pressed={mine === i}
            aria-disabled={mine !== null && mine !== i}
            className={cn(
              'flex min-h-12 items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left font-semibold',
              mine === null && 'border-input/60 bg-card hover:bg-muted',
              mine !== null && o.ok && 'border-[#1f7a4d] bg-[#e3f5ec] text-[#0e3d26] dark:bg-[#123526] dark:text-[#c9f2dc]',
              mine === i && !o.ok && 'border-destructive bg-card',
              mine !== null && mine !== i && !o.ok && 'border-input/40 bg-card opacity-80',
            )}
          >
            <span>{o.t}</span>
            {mine !== null && o.ok && <Check className="size-5 shrink-0" aria-label="Resposta certa" />}
            {mine === i && !o.ok && <X className="size-5 shrink-0 text-destructive" aria-label="Sua resposta, errada" />}
          </button>
        ))}
      </fieldset>
      <p className="mt-3 text-sm text-muted-foreground" aria-live="polite">
        {mine === null
          ? 'Vale a primeira tentativa.'
          : options[mine].ok
            ? 'Isso. A LBI exige acessibilidade nos materiais e na comunicação.'
            : 'Quase. A lei que trata do acesso de pessoas com deficiência é a LBI, de 2015.'}
      </p>
    </div>
  )
}

const STUDENT_DEMO = `${RUNTIME_URL}/student.html?demo=1&deck=oficina-adt&slide=6`

function TryCard() {
  return (
    <div className="grid items-center gap-6 sm:grid-cols-[auto_1fr]">
      <img
        src={`${RUNTIME_URL}/__qr?d=${encodeURIComponent(STUDENT_DEMO)}`}
        alt="QR code que abre a enquete da Oficina ADT Studio no celular"
        width={176}
        height={176}
        loading="lazy"
        className="mx-auto size-44 rounded-xl bg-white p-2"
      />
      <div>
        <p className="font-mono text-xs font-semibold tracking-wide text-brand uppercase">Agora no seu celular</p>
        <h3 className="mt-2 text-2xl">Experimente com o seu celular</h3>
        <p className="mt-2 text-muted-foreground">
          Leia o QR code para abrir a mesma enquete na tela de quem assiste, do jeito que a plateia vê.
        </p>
        <a
          href={STUDENT_DEMO}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex items-center gap-1 font-semibold text-link underline-offset-4 hover:underline"
        >
          Abrir no navegador <ArrowRight className="size-4" aria-hidden="true" />
          <span className="sr-only"> (nova aba)</span>
        </a>
      </div>
    </div>
  )
}

const SLIDES = [
  { label: 'Enquete', fill: 'bg-fill-lilac', C: PollCard },
  { label: 'Mural', fill: 'bg-fill-peach', C: BoardCard },
  { label: 'Quiz', fill: 'bg-fill-cyan', C: QuizCard },
  { label: 'No celular', fill: 'bg-fill-pink', C: TryCard },
]

export function FeaturesC() {
  const id = useId()
  const [i, setI] = useState(0)
  const go = (n: number) => setI((n + SLIDES.length) % SLIDES.length)
  const S = SLIDES[i]
  return (
    <Section id="para-quem-assiste" labelledBy={`${id}-t`}>
      <Heading id={`${id}-t`} />
      <div className="mx-auto mt-12 max-w-4xl" role="region" aria-roledescription="carrossel" aria-label="Atividades para testar">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div aria-label="Atividades" role="group" className="flex flex-wrap gap-2">
            {SLIDES.map((s, j) => (
              <button
                key={s.label}
                type="button"
                aria-pressed={j === i}
                aria-controls={`${id}-panel`}
                onClick={() => go(j)}
                className={cn(
                  'min-h-11 shrink-0 rounded-full border px-4 text-[0.95rem] font-semibold',
                  j === i ? 'border-foreground bg-foreground text-background' : 'border-input/60 bg-card hover:bg-muted',
                )}
              >
                {s.label}
              </button>
            ))}
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="icon" className="rounded-full bg-card" onClick={() => go(i - 1)} aria-label="Atividade anterior">
              <ArrowLeft className="size-4" />
            </Button>
            <Button variant="outline" size="icon" className="rounded-full bg-card" onClick={() => go(i + 1)} aria-label="Próxima atividade">
              <ArrowRight className="size-4" />
            </Button>
          </div>
        </div>
        <p className="sr-only" aria-live="polite">
          Atividade {i + 1} de {SLIDES.length}: {S.label}
        </p>
        <div
          id={`${id}-panel`}
          role="group"
          aria-label={`${S.label}, ${i + 1} de ${SLIDES.length}`}
          className={cn('mt-5 rounded-[1.75rem] p-6 shadow-card sm:p-10', S.fill)}
        >
          <div className="rounded-[1.25rem] bg-card p-6 sm:p-8">
            <S.C key={S.label} />
          </div>
        </div>
        <p className="mt-3 text-center font-mono text-sm text-muted-foreground" aria-hidden="true">
          {i + 1} / {SLIDES.length}
        </p>
      </div>
    </Section>
  )
}
