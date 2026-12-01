import { useId, useRef, useState, type CSSProperties, type FormEvent, type ReactNode } from 'react'
import { Rocket } from 'lucide-react'
import { useLanding } from '@/content/use-landing'
import { useLang, useMsgs } from '@/i18n'
import { sendContact, type Status } from '@/lib/contact'
import { Input } from '@/components/motion/input'
import { Checkbox } from '@/components/motion/checkbox'
import { RadioGroup, RadioGroupItem } from '@/components/motion/radio'
import { StatefulButton } from '@/components/motion/button/stateful'
import { Textarea } from '@/components/ui/textarea'
import { cn } from '@/lib/utils'
import { RingedPlanet, Sparkle, Stars } from './space'

/*
 * Formulário de contato da Cosmos, no tema do espaço: um cartão de "missão" com estrelas, órbita
 * e o planeta no canto. Os controles são do beUI (Input, RadioGroup, Checkbox, StatefulButton) e o
 * campo de texto longo é o Textarea do shadcn. As cores vêm dos tokens, trocados só dentro do
 * cartão (MISSION_TOKENS), para os componentes ficarem claros sobre o fundo escuro.
 * Envia para o Worker com sendContact; valida igual ao formulário antigo: pelo menos uma resposta,
 * e o contato só com a autorização marcada.
 */

const MISSION_TOKENS = {
  '--foreground': 'oklch(0.98 0.01 290)',
  '--muted-foreground': 'oklch(0.8 0.04 290)',
  '--background': 'oklch(0.17 0.05 288)',
  // bordas dos campos a ~3:1 sobre o cartão (1.4.11)
  '--border': 'oklch(1 0 0 / 0.45)',
  '--input': 'oklch(1 0 0 / 0.45)',
  '--primary': 'oklch(0.8 0.13 300)',
  '--primary-foreground': 'oklch(0.2 0.08 290)',
  '--ring': 'oklch(0.8 0.13 300)',
  '--destructive': 'oklch(0.78 0.15 25)',
} as CSSProperties

const MSGS = {
  pt: {
    tag: 'Missão Apresenta.ai',
    crew: 'Tripulação de testes · 2026',
    title: 'Embarque na tripulação de testes',
    subtitle: 'Leva 1 minuto. A equipe fala com cada pessoa da tripulação.',
    sent: 'Você está na tripulação! Se deixou contato, a equipe fala com você em breve.',
    role: 'Você é',
    interest: 'Quer participar dos testes?',
    why: 'Onde você usaria?',
    whyHint: '(aulas, eventos, formações…)',
    name: 'Nome (opcional)',
    org: 'Escola ou evento (opcional)',
    contact: 'E-mail ou WhatsApp (para a equipe falar com você)',
    empty: 'Responda pelo menos uma pergunta antes de enviar.',
    needConsent: 'Para guardarmos o seu contato, marque a autorização.',
    submit: 'Embarcar na missão',
    launching: 'Decolando…',
    sending: 'Enviando…',
  },
  en: {
    tag: 'Apresenta.ai mission',
    crew: 'Test crew · 2026',
    title: 'Join the test crew',
    subtitle: 'It takes 1 minute. The team talks to every person in the crew.',
    sent: "You're in the crew! If you left a contact, the team will reach out soon.",
    role: 'You are',
    interest: 'Want to join the tests?',
    why: 'Where would you use it?',
    whyHint: '(classes, events, training…)',
    name: 'Name (optional)',
    org: 'School or event (optional)',
    contact: 'Email or WhatsApp (so the team can reach you)',
    empty: 'Answer at least one question before sending.',
    needConsent: 'To keep your contact, tick the authorization box.',
    submit: 'Board the mission',
    launching: 'Lifting off…',
    sending: 'Sending…',
  },
  es: {
    tag: 'Misión Apresenta.ai',
    crew: 'Tripulación de pruebas · 2026',
    title: 'Súmate a la tripulación de pruebas',
    subtitle: 'Toma 1 minuto. El equipo habla con cada persona de la tripulación.',
    sent: '¡Ya estás en la tripulación! Si dejaste tu contacto, el equipo te escribirá pronto.',
    role: 'Eres',
    interest: '¿Quieres participar en las pruebas?',
    why: '¿Dónde lo usarías?',
    whyHint: '(clases, eventos, formaciones…)',
    name: 'Nombre (opcional)',
    org: 'Escuela o evento (opcional)',
    contact: 'Correo o WhatsApp (para que el equipo te contacte)',
    empty: 'Responde al menos una pregunta antes de enviar.',
    needConsent: 'Para guardar tu contacto, marca la autorización.',
    submit: 'Embarcar en la misión',
    launching: 'Despegando…',
    sending: 'Enviando…',
  },
}

const CHIP =
  'rounded-full bg-white/[0.05] py-2.5 pr-4 pl-3 ring-1 ring-white/15 transition-[background-color,box-shadow] hover:bg-white/[0.1] has-[[aria-checked=true]]:bg-white/[0.14] has-[[aria-checked=true]]:ring-white/45 has-[[aria-checked=true]]:shadow-[0_0_24px_-6px_oklch(0.7_0.2_300/0.8)] [&_span]:text-[15px] [&_span]:font-semibold [&_[role=radio][aria-checked=false]]:border-white/70'

function Group({ legend, children }: { legend: string; children: (labelId: string) => ReactNode }) {
  const id = useId()
  return (
    <div>
      <p id={id} className="mb-3 text-[15px] font-semibold text-white">
        {legend}
      </p>
      {children(id)}
    </div>
  )
}

export function ContactMission() {
  const uid = useId()
  const t = useMsgs(MSGS)
  const { locale } = useLang()
  const content = useLanding()
  // "Agora não" saiu deste formulário: quem chega aqui quer participar ou saber mais.
  const interest = content.wouldUse.filter((o) => o.id !== 'nao')
  const [role, setRole] = useState('')
  const [wouldUse, setWouldUse] = useState('')
  const [consent, setConsent] = useState(false)
  const [status, setStatus] = useState<Status>({ kind: 'idle' })
  const [consentError, setConsentError] = useState(false)
  const statusRef = useRef<HTMLParagraphElement>(null)
  const errorId = `${uid}-error`
  const consentId = `${uid}-consent`

  // erro geral: o foco vai para a mensagem; erro de autorização: para a própria caixa, que aponta para a mensagem
  const fail = (message: string, onConsent = false) => {
    setStatus({ kind: 'error', message })
    setConsentError(onConsent)
    requestAnimationFrame(() => (onConsent ? document.getElementById(consentId)?.focus() : statusRef.current?.focus()))
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    const contactValue = String(f.get('contact') ?? '').trim()
    const why = String(f.get('why') ?? '').trim()
    if (!role && !wouldUse && !why && !contactValue) return fail(t.empty)
    if (contactValue && !consent) return fail(t.needConsent, true)
    setConsentError(false)
    setStatus({ kind: 'sending' })
    const r = await sendContact({ role, wouldUse, why, name: String(f.get('name') ?? ''), contact: contactValue, org: String(f.get('org') ?? ''), consent, website: String(f.get('website') ?? ''), source: 'site' }, locale)
    if (!r.ok) return fail(r.message)
    setStatus({ kind: 'sent' })
    requestAnimationFrame(() => statusRef.current?.focus())
  }

  const inputClasses = { label: 'text-[15px] font-semibold', field: 'h-12 bg-[oklch(0.16_0.04_290/0.7)]' }

  return (
    <div className="relative">
      {/* órbita em volta do cartão e o planeta espiando no canto */}
      <svg aria-hidden="true" viewBox="0 0 600 700" preserveAspectRatio="none" className="pointer-events-none absolute -inset-x-10 -inset-y-8 h-[calc(100%+4rem)] w-[calc(100%+5rem)] overflow-visible">
        <defs>
          <linearGradient id="cos-mission-orbit" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0" stopColor="oklch(0.8 0.14 300)" stopOpacity="0.7" />
            <stop offset="0.5" stopColor="oklch(0.8 0.15 345)" stopOpacity="0.2" />
            <stop offset="1" stopColor="oklch(0.85 0.13 65)" stopOpacity="0.7" />
          </linearGradient>
        </defs>
        <ellipse cx="300" cy="350" rx="318" ry="372" fill="none" stroke="url(#cos-mission-orbit)" strokeWidth="1.2" strokeDasharray="2 7" vectorEffect="non-scaling-stroke" transform="rotate(-8 300 350)" />
      </svg>
      <RingedPlanet className="pointer-events-none absolute -top-12 -right-6 z-20 hidden sm:block" size={120} />
      <Sparkle className="cos-float absolute -bottom-5 -left-4 z-20 size-5 text-[oklch(0.85_0.13_65)]" />

      <div
        style={MISSION_TOKENS}
        className="relative isolate overflow-hidden rounded-[32px] bg-[radial-gradient(120%_80%_at_80%_0%,oklch(0.36_0.16_300),oklch(0.2_0.08_285)_45%,oklch(0.13_0.04_280))] p-6 text-white shadow-[0_40px_100px_-30px_oklch(0.1_0.15_295/0.9),inset_0_1px_0_oklch(1_0_0/0.12)] ring-1 ring-white/15 sm:p-9"
      >
        <Stars count={60} className="-z-10" />
        <div aria-hidden="true" className="absolute -bottom-24 -left-16 -z-10 size-72 rounded-full bg-[radial-gradient(closest-side,oklch(0.6_0.2_345/0.35),transparent)] blur-2xl" />
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-[13px] font-semibold ring-1 ring-white/20">
            <Rocket className="size-4" aria-hidden="true" /> {t.tag}
          </span>
          <span className="font-mono text-[13px] text-[#cfcce6]">{t.crew}</span>
        </div>
        <p className="mt-5 text-[1.7rem] leading-[1.1] font-semibold tracking-[-0.03em]">{t.title}</p>
        <p className="mt-2 text-[15px] text-[#cfcce6]">{t.subtitle}</p>

        {status.kind === 'sent' ? (
          <div className="mt-8 flex flex-col items-start gap-4 rounded-[20px] bg-white/[0.06] p-6 ring-1 ring-white/15">
            <Rocket className="size-9 text-[oklch(0.85_0.13_65)]" aria-hidden="true" />
            <p ref={statusRef} tabIndex={-1} role="status" className="text-xl font-semibold focus:outline-none">
              {t.sent}
            </p>
          </div>
        ) : (
          <form noValidate onSubmit={onSubmit} className="relative mt-8 grid gap-7">
            <Group legend={t.role}>
              {(labelId) => (
                <RadioGroup value={role} onValueChange={setRole} orientation="horizontal" aria-labelledby={labelId} className="flex flex-wrap gap-2.5">
                  {content.roles.map((r) => (
                    <RadioGroupItem key={r.id} value={r.id} label={r.label} className={CHIP} />
                  ))}
                </RadioGroup>
              )}
            </Group>
            <Group legend={t.interest}>
              {(labelId) => (
                <RadioGroup value={wouldUse} onValueChange={setWouldUse} orientation="horizontal" aria-labelledby={labelId} className="flex flex-wrap gap-2.5">
                  {interest.map((o) => (
                    <RadioGroupItem key={o.id} value={o.id} label={o.label} className={CHIP} />
                  ))}
                </RadioGroup>
              )}
            </Group>
            <div className="flex flex-col gap-1.5">
              <label htmlFor={`${uid}-why`} className="px-1 text-[15px] font-semibold text-white">
                {t.why} <span className="font-normal text-[#cfcce6]">{t.whyHint}</span>
              </label>
              <Textarea id={`${uid}-why`} name="why" rows={3} maxLength={1200} className="rounded-[18px] border-white/45 bg-[oklch(0.16_0.04_290/0.7)] px-4 py-3 text-base text-white focus-visible:border-[oklch(0.8_0.13_300)] focus-visible:ring-[oklch(0.8_0.13_300/0.4)]" />
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <Input name="name" label={t.name} autoComplete="name" maxLength={120} classNames={inputClasses} />
              <Input name="org" label={t.org} autoComplete="organization" maxLength={160} classNames={inputClasses} />
            </div>
            <Input name="contact" label={t.contact} autoComplete="email" maxLength={160} classNames={inputClasses} />
            <Checkbox
              id={consentId}
              checked={consent}
              onCheckedChange={(v) => {
                setConsent(v)
                if (v) setConsentError(false)
              }}
              label={content.consent}
              aria-describedby={consentError ? errorId : undefined}
              className="items-start [&_[role=checkbox]]:rounded-[5px] [&_[role=checkbox][aria-checked=false]]:border-white/70 [&>span]:text-[14px] [&>span]:leading-snug [&_span]:text-[#e4e1f5]" />
            {/* Campo isca para robôs: escondido de pessoas e de leitores de tela. */}
            <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
              <label>
                Site <input name="website" tabIndex={-1} autoComplete="off" />
              </label>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <StatefulButton
                type="submit"
                state={status.kind === 'sending' ? 'loading' : 'idle'}
                loadingText={t.launching}
                icon={<Rocket className="size-5" aria-hidden="true" />}
                className="h-12 rounded-full border-0 bg-[linear-gradient(120deg,oklch(0.5_0.24_295),oklch(0.5_0.22_340),oklch(0.53_0.17_40))] px-7 text-base font-bold text-white shadow-[0_14px_34px_-12px_oklch(0.6_0.22_330/0.9)] hover:brightness-90"
              >
                {t.submit}
              </StatefulButton>
              <p id={errorId} ref={statusRef} tabIndex={-1} role={status.kind === 'error' ? 'alert' : undefined} className={cn('text-sm focus:outline-none', status.kind === 'error' ? 'font-medium text-[oklch(0.82_0.13_25)]' : 'sr-only')}>
                {status.kind === 'error' ? status.message : ''}
              </p>
              {/* anuncia o envio (o texto do botão muda, mas fica dentro de um aria-busy) */}
              <p role="status" className="sr-only">
                {status.kind === 'sending' ? t.sending : ''}
              </p>
            </div>
          </form>
        )}
      </div>
    </div>
  )
}
