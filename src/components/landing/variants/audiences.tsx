import { useId } from 'react'
import { ArrowUpRight, Check } from 'lucide-react'
import { cn } from '@/lib/utils'
import { deckUrl } from '@/content/landing'
import { Section, SectionTitle } from '../sections'
import { Phone } from '../devices'

/* ─── Públicos B · cartas que grudam e se empilham ao rolar (#102), como as cartas do logo ─── */

const CARDS = [
  {
    label: 'Sala de aula',
    title: 'A turma inteira participa ao mesmo tempo',
    points: [
      'Enquete, quiz, mural, ligar pares, ordenar e código ao vivo',
      'O que cada aluno respondeu aparece só no seu celular',
      'A aula fica aberta depois, para rever no próprio ritmo',
    ],
    deck: { id: 'electron', label: 'Ver o seminário de Electron' },
    shot: { src: 'assets/decks/phone-electron.jpg', alt: 'Celular de um aluno na enquete "Você já ouviu falar de Electron?", do seminário de frameworks do IFAL.' },
    fill: 'bg-fill-lilac',
  },
  {
    label: 'Palestras e eventos',
    title: 'Perguntas da plateia, na hora certa',
    points: [
      'Modo palestra: perguntas moderadas, abertas só nos momentos que você escolhe',
      'Entrada sem nome, em segundos, pelo QR code',
      'Português e inglês na mesma apresentação; cada pessoa escolhe no celular',
    ],
    deck: { id: 'dlw-rio', label: 'Ver a palestra da DLW Rio' },
    shot: { src: 'assets/decks/phone-dlw.jpg', alt: 'Celular de uma pessoa da plateia com a capa da palestra da Digital Learning Week Rio em inglês.' },
    fill: 'bg-fill-cyan',
  },
  {
    label: 'Empresas e treinamentos',
    title: 'Escute a equipe enquanto apresenta',
    points: [
      'Enquetes e murais de escuta, check-in nas práticas',
      'As respostas de cada pessoa no seu celular, com exportação em CSV',
      'O seu tema e a sua marca em todas as telas',
    ],
    deck: { id: 'oficina-adt', label: 'Ver a Oficina ADT Studio' },
    shot: { src: 'assets/decks/remote-turma.jpg', alt: 'Celular de quem apresenta na aba Turma: 6 conectados e o que cada pessoa respondeu na enquete.' },
    fill: 'bg-fill-peach',
  },
  {
    label: 'Acessibilidade',
    title: 'Ninguém fica de fora',
    points: [
      'Leitor de tela: a apresentação vira texto por títulos (VoiceOver, TalkBack, NVDA)',
      'Baixa visão: slide ampliado até 250%, mais contraste e leitura em voz alta',
      'Leitura facilitada, fundo creme e modo calmo, escolhidos por cada pessoa',
    ],
    deck: { id: 'oficina-adt', label: 'Ver a oficina sobre materiais acessíveis' },
    shot: { src: 'assets/decks/phone-reader.jpg', alt: 'Modo leitor de tela: o slide da Oficina ADT Studio em texto, seguido da enquete.' },
    fill: 'bg-fill-pink',
  },
]

export function AudiencesB() {
  const id = useId()
  return (
    <Section id="para-quem" labelledBy={`${id}-t`} className="bg-paper-2">
      <SectionTitle
        id={`${id}-t`}
        eyebrow="Para quem"
        title="Da sala de aula"
        accent="ao auditório."
        lead="Role para empilhar: cada carta é um jeito de usar, com a tela de verdade."
      />
      <ol className="mt-14 grid gap-8 pb-[8vh]">
        {CARDS.map((c, i) => (
          <li
            key={c.label}
            className={cn(
              // focus-within: o cartão com foco sobe acima dos seguintes, então o link focado nunca fica coberto
              // só gruda em telas com altura para o cartão inteiro (senão o link ficaria abaixo da dobra)
              '[@media(min-height:700px)]:sticky relative grid grid-cols-[1fr_auto] items-stretch gap-6 overflow-hidden rounded-[2rem] border border-border bg-card p-6 shadow-[0_1px_2px_rgb(27_34_64/0.06),0_24px_48px_-24px_rgb(27_34_64/0.28)] focus-within:z-20 sm:gap-10 sm:p-10 lg:min-h-[30rem] lg:grid-cols-[1.15fr_0.85fr] dark:shadow-none',
            )}
            style={{ top: `calc(6rem + ${i * 1.25}rem)` }}
          >
            <div className="flex flex-col">
              <div className="flex items-center gap-3">
                <span className="font-display text-4xl font-extrabold tracking-tight text-foreground/25 sm:text-5xl" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className={cn('rounded-full px-3 py-1 text-[13px] font-bold tracking-[0.1em] uppercase', c.fill)}>{c.label}</span>
              </div>
              <h3 className="mt-5 text-2xl leading-[1.08] font-extrabold tracking-[-0.03em] text-balance sm:text-[2.4rem]">{c.title}</h3>
              <ul className="mt-6 grid gap-3">
                {c.points.map((p) => (
                  <li key={p} className="flex gap-3">
                    <span aria-hidden="true" className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-fill-lilac text-link">
                      <Check className="size-3.5" strokeWidth={3} />
                    </span>
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
              <a
                href={deckUrl(c.deck.id)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex min-h-11 w-fit items-center gap-1.5 rounded-full border border-foreground/20 px-5 font-bold transition-colors hover:bg-muted lg:mt-auto"
              >
                {c.deck.label} <ArrowUpRight className="size-4" aria-hidden="true" />
                <span className="sr-only"> (nova aba)</span>
              </a>
            </div>
            <div className={cn('relative flex items-end justify-center overflow-hidden rounded-[1.5rem] px-2 pt-6 sm:px-6 sm:pt-10', c.fill)}>
              <Phone src={c.shot.src} alt={c.shot.alt} className="w-[6.5rem] translate-y-6 sm:w-[62%] sm:max-w-[14rem] sm:translate-y-10" />
            </div>
          </li>
        ))}
      </ol>
    </Section>
  )
}
