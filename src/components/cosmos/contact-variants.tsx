import { useId, useRef, useState, type CSSProperties, type FormEvent, type ReactNode } from 'react'
import { CheckCircle2, ChevronDown, Loader2, Rocket, Sparkles, Ticket } from 'lucide-react'
import { RingedPlanet, Sparkle, Stars } from './space'
import { Button } from '@/components/ui/button'
import { contact } from '@/content/landing'
import { Choice, field, sendContact, type Status } from '@/components/landing/contact'
import { cn } from '@/lib/utils'

/*
 * Versões do formulário de contato para comparar no laboratório (controle "formulario").
 * Todas mandam o mesmo registro para o Worker (sendContact) e validam igual ao formulário original:
 * pelo menos uma resposta, e o contato só com a autorização marcada.
 *   convite  um bilhete de convite para os testes, com picote entre o cabeçalho e o formulário
 *   enquete  o formulário como uma enquete do próprio Apresenta.ai (opções A, B, C no palco violeta)
 *   curto    só perfil e contato à vista; o resto abre em "Quer contar mais?"
 *   missao   tema espaço: cartão de missão com estrelas, órbita, planeta e opções como astros
 * ("cartao" e "vidro" usam o ContactForm original; ver page.tsx.)
 */


/** Estado e envio compartilhados pelas versões. */
function useContact() {
  const [role, setRole] = useState('')
  const [wouldUse, setWouldUse] = useState('')
  const [consent, setConsent] = useState(false)
  const [status, setStatus] = useState<Status>({ kind: 'idle' })
  const statusRef = useRef<HTMLParagraphElement>(null)
  const fail = (message: string) => {
    setStatus({ kind: 'error', message })
    requestAnimationFrame(() => statusRef.current?.focus())
  }
  async function submit(form: HTMLFormElement) {
    const f = new FormData(form)
    const contactValue = String(f.get('contact') ?? '').trim()
    const why = String(f.get('why') ?? '').trim()
    if (!role && !wouldUse && !why && !contactValue) return fail('Responda pelo menos uma pergunta antes de enviar.')
    if (contactValue && !consent) return fail('Para guardarmos o seu contato, marque a autorização.')
    setStatus({ kind: 'sending' })
    const r = await sendContact({ role, wouldUse, why, name: String(f.get('name') ?? ''), contact: contactValue, org: String(f.get('org') ?? ''), consent, website: String(f.get('website') ?? ''), source: 'site' })
    if (r.ok) setStatus({ kind: 'sent' })
    else fail(r.message)
    if (r.ok) requestAnimationFrame(() => statusRef.current?.focus())
  }
  return { role, setRole, wouldUse, setWouldUse, consent, setConsent, status, statusRef, submit }
}
type ContactState = ReturnType<typeof useContact>

function Sent({ c }: { c: ContactState }) {
  return (
    <div className="flex flex-col items-start gap-4 py-8">
      <CheckCircle2 className="size-10 text-[oklch(0.55_0.24_295)]" aria-hidden="true" />
      <p ref={c.statusRef} tabIndex={-1} role="status" className="text-xl font-semibold focus:outline-none">
        {contact.success}
      </p>
    </div>
  )
}

function Honeypot() {
  return (
    <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
      <label>
        Site <input name="website" tabIndex={-1} autoComplete="off" />
      </label>
    </div>
  )
}

function Field({ id, label, hint, children }: { id: string; label: string; hint?: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block font-semibold">
        {label} {hint && <span className="font-normal text-muted-foreground">{hint}</span>}
      </label>
      {children}
    </div>
  )
}

function ContactFields({ c, uid }: { c: ContactState; uid: string }) {
  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field id={`${uid}-name`} label="Nome" hint="(opcional)">
          <input id={`${uid}-name`} name="name" autoComplete="name" maxLength={120} className={field} />
        </Field>
        <Field id={`${uid}-org`} label="Escola ou evento" hint="(opcional)">
          <input id={`${uid}-org`} name="org" autoComplete="organization" maxLength={160} className={field} />
        </Field>
      </div>
      <Field id={`${uid}-contact`} label="E-mail ou WhatsApp" hint="(para a equipe falar com você)">
        <input id={`${uid}-contact`} name="contact" autoComplete="email" maxLength={160} className={field} />
      </Field>
      <label className="flex items-start gap-3 text-sm">
        <input type="checkbox" checked={c.consent} onChange={(e) => c.setConsent(e.target.checked)} className="mt-0.5 size-5 shrink-0 accent-[oklch(0.55_0.24_295)]" />
        <span>{contact.consent}</span>
      </label>
    </>
  )
}

function SubmitRow({ c, children, label = 'Enviar', className }: { c: ContactState; children?: ReactNode; label?: string; className?: string }) {
  return (
    <div className="flex flex-wrap items-center gap-4">
      {children}
      <Button type="submit" size="lg" className={cn('h-12 rounded-full bg-[oklch(0.5_0.24_295)] px-8 text-base font-bold text-white hover:bg-[oklch(0.45_0.24_295)]', className)} disabled={c.status.kind === 'sending'}>
        {c.status.kind === 'sending' && <Loader2 className="size-4 animate-spin" aria-hidden="true" />}
        {c.status.kind === 'sending' ? 'Enviando…' : label}
      </Button>
      <p ref={c.statusRef} tabIndex={-1} role={c.status.kind === 'error' ? 'alert' : undefined} className={cn('text-sm focus:outline-none', c.status.kind === 'error' ? 'font-medium text-destructive' : 'sr-only')}>
        {c.status.kind === 'error' ? c.status.message : ''}
      </p>
    </div>
  )
}

const onSubmitWith = (c: ContactState) => (e: FormEvent<HTMLFormElement>) => {
  e.preventDefault()
  void c.submit(e.currentTarget)
}

/* ---------------------------------------------------------------- E · convite */

const notch = (y: string): CSSProperties => {
  const m = `radial-gradient(circle 15px at 0 ${y}, transparent 97%, #000), radial-gradient(circle 15px at 100% ${y}, transparent 97%, #000)`
  return { maskImage: m, WebkitMaskImage: m, maskComposite: 'intersect', WebkitMaskComposite: 'source-in' }
}
const NOTCH_BOTTOM = notch('100%')
const NOTCH_TOP = notch('0')

export function ContactInvite() {
  const c = useContact()
  const uid = useId()
  return (
    <div className="relative overflow-hidden rounded-[28px] text-[#1b1530] drop-shadow-[0_30px_50px_oklch(0.2_0.2_295/0.45)]">
      {/* cabeçalho do bilhete */}
      <div className="relative bg-[linear-gradient(135deg,oklch(0.3_0.12_285),oklch(0.45_0.22_300)_60%,oklch(0.6_0.2_345))] px-6 pt-7 pb-8 text-white sm:px-9" style={NOTCH_BOTTOM}>
        <div className="flex items-center justify-between gap-4">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1.5 text-[13px] font-semibold ring-1 ring-white/25">
            <Ticket className="size-4" aria-hidden="true" /> Convite
          </span>
          <span className="font-mono text-[13px] text-white/85">Turma de testes · 2026</span>
        </div>
        <p className="mt-5 text-[1.75rem] leading-[1.1] font-semibold tracking-[-0.03em]">Testes do Apresenta.ai</p>
        <p className="mt-2 max-w-[40ch] text-[15px] text-white/85">Vagas para professores, escolas e apresentadores. A equipe acompanha cada grupo de perto.</p>
      </div>
      {/* picote: linha tracejada; os recortes das bordas são máscaras no cabeçalho e no corpo */}
      <div aria-hidden="true" className="relative z-10 h-0">
        <span className="absolute inset-x-7 top-0 border-t-2 border-dashed border-[#d9d3ea]" />
      </div>
      <div className="bg-white p-6 pt-8 sm:p-9 sm:pt-9" style={NOTCH_TOP}>
        {c.status.kind === 'sent' ? (
          <Sent c={c} />
        ) : (
          <form noValidate className="relative grid gap-7" onSubmit={onSubmitWith(c)}>
            <Choice name="role" legend="Você é" options={contact.roles} value={c.role} onChange={c.setRole} />
            <Choice name="wouldUse" legend="Quer participar dos testes?" options={contact.wouldUse} value={c.wouldUse} onChange={c.setWouldUse} />
            <Field id={`${uid}-why`} label="Onde você usaria?" hint="(aulas, eventos, formações…)">
              <textarea id={`${uid}-why`} name="why" rows={2} maxLength={1200} className={field} />
            </Field>
            <ContactFields c={c} uid={uid} />
            <Honeypot />
            <SubmitRow c={c} label="Quero meu convite" />
          </form>
        )}
      </div>
    </div>
  )
}

/* ---------------------------------------------------------------- F · enquete */

/** Pergunta de enquete: opções largas com letra (A, B, C…), como no celular de quem assiste. */
function PollQuestion({ legend, options, value, onChange }: { legend: string; options: { id: string; label: string }[]; value: string; onChange: (v: string) => void }) {
  const name = useId()
  return (
    <fieldset className="rounded-[22px] bg-white p-5 text-[#1b1530] shadow-[0_24px_48px_-20px_rgb(10_5_40/0.6)] sm:p-6">
      <legend className="float-left mb-4 w-full text-[1.2rem] leading-snug font-semibold tracking-[-0.01em]">{legend}</legend>
      <div className="clear-both grid gap-2.5">
        {options.map((o, i) => {
          const on = value === o.id
          return (
            <label
              key={o.id}
              className={cn(
                'flex min-h-12 cursor-pointer items-center gap-3 rounded-[14px] px-3.5 py-2.5 text-[16px] font-semibold ring-1 transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-[oklch(0.55_0.24_295)]',
                on ? 'bg-[oklch(0.5_0.24_295)] text-white ring-[oklch(0.5_0.24_295)]' : 'bg-[#f6f4fb] ring-[#e6e1f3] hover:bg-[#efebf9]',
              )}
            >
              <input type="radio" name={name} value={o.id} checked={on} onChange={() => onChange(o.id)} className="sr-only" />
              <span className={cn('grid size-8 shrink-0 place-items-center rounded-full text-[14px] font-bold', on ? 'bg-white text-[oklch(0.45_0.24_295)]' : 'bg-white text-[#5a5470] ring-1 ring-[#e6e1f3]')}>{String.fromCharCode(65 + i)}</span>
              {o.label}
            </label>
          )
        })}
      </div>
    </fieldset>
  )
}

export function ContactPoll() {
  const c = useContact()
  const uid = useId()
  return (
    <div className="relative overflow-hidden rounded-[28px] bg-[linear-gradient(180deg,oklch(0.24_0.08_280),oklch(0.36_0.16_290)_70%,oklch(0.45_0.2_295))] p-4 shadow-[0_40px_100px_-30px_oklch(0.1_0.15_295/0.8)] ring-1 ring-white/10 sm:p-6">
      <div className="mb-4 flex items-center justify-between gap-3 px-1 text-white">
        <span className="inline-flex items-center gap-2 rounded-full bg-white/12 px-3.5 py-1.5 text-[14px] font-semibold ring-1 ring-white/20 backdrop-blur">
          <span className="size-2 rounded-full bg-[oklch(0.75_0.17_150)]" /> Enquete ao vivo
        </span>
        <span className="text-[14px] text-white/80">3 perguntas · 1 minuto</span>
      </div>
      {c.status.kind === 'sent' ? (
        <div className="rounded-[22px] bg-white p-6 text-[#1b1530]">
          <Sent c={c} />
        </div>
      ) : (
        <form noValidate className="relative grid gap-4" onSubmit={onSubmitWith(c)}>
          <PollQuestion legend="1. Você é…" options={contact.roles} value={c.role} onChange={c.setRole} />
          <PollQuestion legend="2. Quer participar dos testes?" options={contact.wouldUse} value={c.wouldUse} onChange={c.setWouldUse} />
          <div className="grid gap-6 rounded-[22px] bg-white p-5 text-[#1b1530] shadow-[0_24px_48px_-20px_rgb(10_5_40/0.6)] sm:p-6">
            <Field id={`${uid}-why`} label="3. Onde você usaria?" hint="(aulas, eventos, formações…)">
              <textarea id={`${uid}-why`} name="why" rows={2} maxLength={1200} className={field} />
            </Field>
            <ContactFields c={c} uid={uid} />
            <Honeypot />
            <SubmitRow c={c} label="Enviar resposta" />
          </div>
        </form>
      )}
    </div>
  )
}

/* ---------------------------------------------------------------- G · curto */

export function ContactShort({ head }: { head: ReactNode }) {
  const c = useContact()
  const uid = useId()
  const [more, setMore] = useState(false)
  return (
    <div className="mx-auto max-w-3xl text-center">
      {head}
      <div className="mt-10 text-left">
        {c.status.kind === 'sent' ? (
          <div className="rounded-[28px] bg-white p-6 text-[#1b1530]">
            <Sent c={c} />
          </div>
        ) : (
          <form noValidate className="relative grid gap-5" onSubmit={onSubmitWith(c)}>
            <div className="dark text-foreground [&_legend]:text-white">
              <Choice name="role" legend="Você é" options={contact.roles} value={c.role} onChange={c.setRole} />
            </div>
            <div className="flex flex-col gap-3 rounded-[24px] bg-white p-2 shadow-[0_30px_80px_-30px_oklch(0.3_0.2_295/0.7)] sm:flex-row sm:items-center sm:rounded-full">
              <label htmlFor={`${uid}-contact`} className="sr-only">
                E-mail ou WhatsApp
              </label>
              <input
                id={`${uid}-contact`}
                name="contact"
                autoComplete="email"
                maxLength={160}
                placeholder="Seu e-mail ou WhatsApp"
                className="min-h-12 flex-1 rounded-full bg-transparent px-5 text-[17px] text-[#1b1530] placeholder:text-[#6b6585] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[oklch(0.55_0.24_295)]"
              />
              <Button type="submit" size="lg" className="h-12 rounded-full bg-[oklch(0.5_0.24_295)] px-7 text-base font-bold text-white hover:bg-[oklch(0.45_0.24_295)]" disabled={c.status.kind === 'sending'}>
                {c.status.kind === 'sending' ? <Loader2 className="size-4 animate-spin" aria-hidden="true" /> : <Sparkles className="size-4" aria-hidden="true" />}
                {c.status.kind === 'sending' ? 'Enviando…' : 'Quero participar'}
              </Button>
            </div>
            <label className="flex items-start gap-3 px-2 text-sm text-[#cfcce6]">
              <input type="checkbox" checked={c.consent} onChange={(e) => c.setConsent(e.target.checked)} className="mt-0.5 size-5 shrink-0 accent-[oklch(0.65_0.2_295)]" />
              <span>{contact.consent}</span>
            </label>
            <p ref={c.statusRef} tabIndex={-1} role={c.status.kind === 'error' ? 'alert' : undefined} className={cn('px-2 text-sm focus:outline-none', c.status.kind === 'error' ? 'font-medium text-[oklch(0.8_0.14_25)]' : 'sr-only')}>
              {c.status.kind === 'error' ? c.status.message : ''}
            </p>
            <div className="rounded-[24px] bg-white/[0.05] ring-1 ring-white/12">
              <button
                type="button"
                aria-expanded={more}
                aria-controls={`${uid}-more`}
                onClick={() => setMore((m) => !m)}
                className="flex min-h-14 w-full items-center justify-between gap-4 px-6 text-left text-[16px] font-semibold text-white"
              >
                Quer contar mais? <span className="font-normal text-[#cfcce6]">(opcional)</span>
                <ChevronDown className={cn('ml-auto size-5 transition-transform', more && 'rotate-180')} aria-hidden="true" />
              </button>
              <div id={`${uid}-more`} hidden={!more} className="dark grid gap-6 px-6 pb-6 text-foreground">
                <Choice name="wouldUse" legend="Quer participar dos testes?" options={contact.wouldUse} value={c.wouldUse} onChange={c.setWouldUse} />
                <Field id={`${uid}-why`} label="Onde você usaria?" hint="(aulas, eventos, formações…)">
                  <textarea id={`${uid}-why`} name="why" rows={2} maxLength={1200} className={field} />
                </Field>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field id={`${uid}-name`} label="Nome" hint="(opcional)">
                    <input id={`${uid}-name`} name="name" autoComplete="name" maxLength={120} className={field} />
                  </Field>
                  <Field id={`${uid}-org`} label="Escola ou evento" hint="(opcional)">
                    <input id={`${uid}-org`} name="org" autoComplete="organization" maxLength={160} className={field} />
                  </Field>
                </div>
              </div>
            </div>
            <Honeypot />
          </form>
        )}
      </div>
    </div>
  )
}

/* ---------------------------------------------------------------- H · missão (espaço) */

const ORB: Record<string, string> = {
  professor: 'oklch(0.85 0.08 295), oklch(0.55 0.24 295)',
  escola: 'oklch(0.9 0.08 200), oklch(0.55 0.15 230)',
  palestrante: 'oklch(0.95 0.08 70), oklch(0.75 0.16 40) 45%, oklch(0.58 0.22 350)',
  outro: 'oklch(0.95 0.06 80), oklch(0.72 0.16 60)',
  sim: 'oklch(0.9 0.1 150), oklch(0.55 0.17 150)',
  talvez: 'oklch(0.95 0.06 80), oklch(0.72 0.16 60)',
  nao: 'oklch(0.85 0.02 290), oklch(0.5 0.03 290)',
}

/** Opções como astros: cada uma com um planetinha que acende quando escolhida. */
function OrbChoice({ legend, options, value, onChange }: { legend: string; options: { id: string; label: string }[]; value: string; onChange: (v: string) => void }) {
  const name = useId()
  return (
    <fieldset>
      <legend className="mb-3 text-[15px] font-semibold text-white">{legend}</legend>
      <div className="flex flex-wrap gap-2.5">
        {options.map((o) => {
          const on = value === o.id
          return (
            <label
              key={o.id}
              className={cn(
                'inline-flex min-h-11 cursor-pointer items-center gap-2.5 rounded-full py-2 pr-4 pl-2.5 text-[15px] font-semibold ring-1 transition-[background-color,box-shadow] has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-[oklch(0.82_0.12_295)]',
                on ? 'bg-white/[0.16] text-white ring-white/50 shadow-[0_0_24px_-4px_oklch(0.7_0.2_300/0.7)]' : 'bg-white/[0.05] text-[#e4e1f5] ring-white/15 hover:bg-white/[0.1]',
              )}
            >
              <input type="radio" name={name} value={o.id} checked={on} onChange={() => onChange(o.id)} className="sr-only" />
              <span
                aria-hidden="true"
                className="size-4 shrink-0 rounded-full transition-[box-shadow,transform] duration-300"
                style={{
                  background: `radial-gradient(circle at 32% 30%, ${ORB[o.id] ?? ORB.outro})`,
                  boxShadow: on ? '0 0 0 4px rgb(255 255 255 / 0.18), 0 0 14px 3px oklch(0.75 0.18 300 / 0.8)' : 'none',
                  transform: on ? 'scale(1.15)' : 'none',
                }}
              />
              {o.label}
            </label>
          )
        })}
      </div>
    </fieldset>
  )
}

const spaceField =
  'min-h-12 w-full rounded-[0.875rem] border border-white/15 bg-[oklch(0.16_0.04_290/0.7)] px-4 py-3 text-base text-white placeholder:text-[#9d98b8] transition-[border-color,box-shadow] focus-visible:border-[oklch(0.75_0.15_300)] focus-visible:shadow-[0_0_0_4px_oklch(0.6_0.22_300/0.25)] focus-visible:outline-none'

function SpaceField({ id, label, hint, children }: { id: string; label: string; hint?: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-[15px] font-semibold text-white">
        {label} {hint && <span className="font-normal text-[#b9b4d4]">{hint}</span>}
      </label>
      {children}
    </div>
  )
}

export function ContactMission() {
  const c = useContact()
  const uid = useId()
  const sending = c.status.kind === 'sending'
  return (
    <div className="relative">
      {/* órbita em volta do cartão e o planeta espiando no canto */}
      <svg aria-hidden="true" viewBox="0 0 600 700" preserveAspectRatio="none" className="pointer-events-none absolute -inset-x-10 -inset-y-8 h-[calc(100%+4rem)] w-[calc(100%+5rem)] overflow-visible">
        <ellipse cx="300" cy="350" rx="318" ry="372" fill="none" stroke="url(#cos-mission-orbit)" strokeWidth="1.2" strokeDasharray="2 7" vectorEffect="non-scaling-stroke" transform="rotate(-8 300 350)" />
        <defs>
          <linearGradient id="cos-mission-orbit" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0" stopColor="oklch(0.8 0.14 300)" stopOpacity="0.7" />
            <stop offset="0.5" stopColor="oklch(0.8 0.15 345)" stopOpacity="0.2" />
            <stop offset="1" stopColor="oklch(0.85 0.13 65)" stopOpacity="0.7" />
          </linearGradient>
        </defs>
      </svg>
      <RingedPlanet className="pointer-events-none absolute -top-12 -right-6 z-20 hidden sm:block" size={120} />
      <Sparkle className="cos-float absolute -bottom-5 -left-4 z-20 size-5 text-[oklch(0.85_0.13_65)]" />
      <div className="relative isolate overflow-hidden rounded-[32px] bg-[radial-gradient(120%_80%_at_80%_0%,oklch(0.36_0.16_300),oklch(0.2_0.08_285)_45%,oklch(0.13_0.04_280))] p-6 text-white shadow-[0_40px_100px_-30px_oklch(0.1_0.15_295/0.9),inset_0_1px_0_oklch(1_0_0/0.12)] ring-1 ring-white/15 sm:p-9">
        <Stars count={60} className="-z-10" />
        <div aria-hidden="true" className="absolute -bottom-24 -left-16 -z-10 size-72 rounded-full bg-[radial-gradient(closest-side,oklch(0.6_0.2_345/0.35),transparent)] blur-2xl" />
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-[13px] font-semibold ring-1 ring-white/20">
            <Rocket className="size-4" aria-hidden="true" /> Missão Apresenta.ai
          </span>
          <span className="font-mono text-[13px] text-[#cfcce6]">Tripulação de testes · 2026</span>
        </div>
        <p className="mt-5 text-[1.7rem] leading-[1.1] font-semibold tracking-[-0.03em]">Embarque na tripulação de testes</p>
        <p className="mt-2 text-[15px] text-[#cfcce6]">Leva 1 minuto. A equipe fala com cada pessoa da tripulação.</p>
        {c.status.kind === 'sent' ? (
          <div className="mt-8 flex flex-col items-start gap-4 rounded-[20px] bg-white/[0.06] p-6 ring-1 ring-white/15">
            <Rocket className="size-9 text-[oklch(0.85_0.13_65)]" aria-hidden="true" />
            <p ref={c.statusRef} tabIndex={-1} role="status" className="text-xl font-semibold focus:outline-none">
              Você está na tripulação! Se deixou contato, a equipe fala com você em breve.
            </p>
          </div>
        ) : (
          <form
            noValidate
            className="relative mt-8 grid gap-7"
            onSubmit={(e: FormEvent<HTMLFormElement>) => {
              e.preventDefault()
              void c.submit(e.currentTarget)
            }}
          >
            <OrbChoice legend="Você é" options={contact.roles} value={c.role} onChange={c.setRole} />
            <OrbChoice legend="Quer participar dos testes?" options={contact.wouldUse} value={c.wouldUse} onChange={c.setWouldUse} />
            <SpaceField id={`${uid}-why`} label="Onde você usaria?" hint="(aulas, eventos, formações…)">
              <textarea id={`${uid}-why`} name="why" rows={2} maxLength={1200} className={spaceField} />
            </SpaceField>
            <div className="grid gap-4 sm:grid-cols-2">
              <SpaceField id={`${uid}-name`} label="Nome" hint="(opcional)">
                <input id={`${uid}-name`} name="name" autoComplete="name" maxLength={120} className={spaceField} />
              </SpaceField>
              <SpaceField id={`${uid}-org`} label="Escola ou evento" hint="(opcional)">
                <input id={`${uid}-org`} name="org" autoComplete="organization" maxLength={160} className={spaceField} />
              </SpaceField>
            </div>
            <SpaceField id={`${uid}-contact`} label="E-mail ou WhatsApp" hint="(para a equipe falar com você)">
              <input id={`${uid}-contact`} name="contact" autoComplete="email" maxLength={160} className={spaceField} />
            </SpaceField>
            <label className="flex items-start gap-3 text-sm text-[#e4e1f5]">
              <input type="checkbox" checked={c.consent} onChange={(e) => c.setConsent(e.target.checked)} className="mt-0.5 size-5 shrink-0 accent-[oklch(0.7_0.18_300)]" />
              <span>{contact.consent}</span>
            </label>
            <Honeypot />
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="submit"
                disabled={sending}
                className="group inline-flex h-13 min-h-12 items-center gap-2.5 rounded-full bg-[image:var(--cos-ai)] px-7 text-base font-bold text-white shadow-[0_14px_34px_-12px_oklch(0.6_0.22_330/0.9)] transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white disabled:opacity-90 motion-reduce:transition-none"
              >
                <Rocket className={cn('size-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5', sending && 'motion-safe:animate-[cos-launch_0.9s_ease-in_infinite]')} aria-hidden="true" />
                {sending ? 'Decolando…' : 'Embarcar na missão'}
              </button>
              <p ref={c.statusRef} tabIndex={-1} role={c.status.kind === 'error' ? 'alert' : undefined} className={cn('text-sm focus:outline-none', c.status.kind === 'error' ? 'font-medium text-[oklch(0.82_0.13_25)]' : 'sr-only')}>
                {c.status.kind === 'error' ? c.status.message : ''}
              </p>
            </div>
          </form>
        )}
      </div>
    </div>
  )
}
