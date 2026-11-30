import { useId } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import { deckUrl } from '@/content/landing'
import { Eyebrow, Section } from '../sections'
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
      <div className="max-w-2xl">
        <Eyebrow>Para quem</Eyebrow>
        <h2 id={`${id}-t`} className="mt-4 text-3xl text-balance sm:text-[2.6rem] sm:leading-[1.1]">
          Da sala de aula ao auditório
        </h2>
        <p className="mt-4 text-lg text-muted-foreground">Role para empilhar: cada carta é um jeito de usar.</p>
      </div>
      <ol className="mt-12 grid gap-8 pb-[8vh]">
        {CARDS.map((c, i) => (
          <li
            key={c.label}
            className={cn(
              // focus-within: o cartão com foco sobe acima dos seguintes, então o link focado nunca fica coberto
              // só gruda em telas com altura para o cartão inteiro (senão o link ficaria abaixo da dobra)
              '[@media(min-height:700px)]:sticky relative grid grid-cols-[1fr_auto] items-center gap-6 overflow-hidden rounded-[1.75rem] border border-border p-6 shadow-card focus-within:z-20 sm:gap-8 sm:p-10 lg:min-h-[30rem] lg:grid-cols-[1.1fr_0.9fr]',
              c.fill,
            )}
            style={{ top: `calc(6rem + ${i * 1.25}rem)` }}
          >
            <div>
              <p className="font-mono text-sm font-semibold tracking-wide text-muted-foreground uppercase">
                {String(i + 1).padStart(2, '0')} · {c.label}
              </p>
              <h3 className="mt-3 text-2xl text-balance sm:text-[2rem] sm:leading-[1.15]">{c.title}</h3>
              <ul className="mt-6 grid gap-3">
                {c.points.map((p) => (
                  <li key={p} className="flex gap-3">
                    <span aria-hidden="true" className="mt-2.5 size-2 shrink-0 rounded-full bg-foreground/70" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
              <a
                href={deckUrl(c.deck.id)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-7 inline-flex items-center gap-1 font-semibold text-link underline-offset-4 hover:underline"
              >
                {c.deck.label} <ArrowUpRight className="size-4" aria-hidden="true" />
                <span className="sr-only"> (nova aba)</span>
              </a>
            </div>
            <div className="flex justify-center self-end">
              <Phone src={c.shot.src} alt={c.shot.alt} className="w-[6.5rem] translate-y-6 sm:w-[46%] sm:max-w-[13rem] sm:translate-y-10 lg:translate-y-16" />
            </div>
          </li>
        ))}
      </ol>
    </Section>
  )
}
