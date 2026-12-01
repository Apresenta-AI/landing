import { useId, useRef, useState, type FormEvent } from 'react'
import { CheckCircle2, ChevronDown, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { contact, faq, RUNTIME_URL } from '@/content/landing'
import { cn } from '@/lib/utils'
import { Eyebrow, Section } from './sections'

export type Status = { kind: 'idle' } | { kind: 'sending' } | { kind: 'sent' } | { kind: 'error'; message: string }

export interface ContactPayload {
  role: string
  wouldUse: string
  why: string
  name: string
  contact: string
  org: string
  consent: boolean
  website: string
  source: string
}

/** Envia o formulário para o Worker (POST /__contato). Usado por todas as versões do formulário. */
export async function sendContact(p: ContactPayload): Promise<{ ok: true } | { ok: false; message: string }> {
  try {
    const res = await fetch(`${RUNTIME_URL}/__contato`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        role: p.role || null,
        wouldUse: p.wouldUse || null,
        why: p.why,
        name: p.name,
        contact: p.contact,
        org: p.org,
        consent: p.consent,
        website: p.website,
        source: new URLSearchParams(location.search).get('origem') ?? p.source,
        page: location.pathname,
      }),
    })
    if (!res.ok) {
      const data = (await res.json().catch(() => ({}))) as { error?: string }
      throw new Error(res.status === 429 ? 'Muitos envios agora. Tente de novo em um minuto.' : data.error ?? '')
    }
    return { ok: true }
  } catch (err) {
    return { ok: false, message: err instanceof Error && err.message ? err.message : 'Não foi possível enviar. Verifique a conexão e tente de novo.' }
  }
}

export const field =
  'min-h-12 w-full rounded-[0.875rem] border border-input bg-background px-4 py-3 text-base text-foreground placeholder:text-muted-foreground focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-ring'

export function Choice({
  name,
  legend,
  options,
  value,
  onChange,
}: {
  name: string
  legend: string
  options: { id: string; label: string }[]
  value: string
  onChange: (v: string) => void
}) {
  return (
    <fieldset>
      <legend className="mb-3 font-semibold">{legend}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => (
          <label
            key={o.id}
            className={cn(
              'inline-flex min-h-11 cursor-pointer items-center rounded-full border px-4 py-2 text-[0.95rem] font-semibold transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ring',
              value === o.id
                ? 'border-primary bg-primary text-primary-foreground'
                : 'border-input bg-background hover:bg-muted',
            )}
          >
            <input
              type="radio"
              name={name}
              value={o.id}
              checked={value === o.id}
              onChange={() => onChange(o.id)}
              className="sr-only"
            />
            {o.label}
          </label>
        ))}
      </div>
    </fieldset>
  )
}

export function ContactForm({
  source = 'site',
  className,
  anchorId,
  submitLabel = contact.submit,
}: {
  source?: string
  className?: string
  anchorId?: string
  submitLabel?: string
}) {
  const id = useId()
  const [role, setRole] = useState('')
  const [wouldUse, setWouldUse] = useState('')
  const [consent, setConsent] = useState(false)
  const [status, setStatus] = useState<Status>({ kind: 'idle' })
  const statusRef = useRef<HTMLParagraphElement>(null)

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = new FormData(e.currentTarget)
    const contactValue = String(form.get('contact') ?? '').trim()
    const why = String(form.get('why') ?? '').trim()
    if (!role && !wouldUse && !why && !contactValue) {
      setStatus({ kind: 'error', message: 'Responda pelo menos uma pergunta antes de enviar.' })
      statusRef.current?.focus()
      return
    }
    if (contactValue && !consent) {
      setStatus({ kind: 'error', message: 'Para guardarmos o seu contato, marque a autorização.' })
      statusRef.current?.focus()
      return
    }
    setStatus({ kind: 'sending' })
    const r = await sendContact({ role, wouldUse, why, name: String(form.get('name') ?? ''), contact: contactValue, org: String(form.get('org') ?? ''), consent, website: String(form.get('website') ?? ''), source })
    setStatus(r.ok ? { kind: 'sent' } : { kind: 'error', message: r.message })
    requestAnimationFrame(() => statusRef.current?.focus())
  }

  return (
        <div id={anchorId} className={cn('relative isolate scroll-mt-28', className)}>
          <div aria-hidden="true" className="absolute inset-0 translate-x-[-12px] translate-y-[12px] rounded-[1.75rem] bg-fill-lilac" />
          <div aria-hidden="true" className="absolute inset-0 -z-0 translate-x-[-24px] translate-y-[24px] rounded-[1.75rem] bg-gradient-to-br from-fill-cyan to-fill-pink" style={{ zIndex: -1 }} />
        <div className="relative rounded-[1.75rem] bg-card p-6 shadow-card sm:p-9">
          {status.kind === 'sent' ? (
            <div className="flex flex-col items-start gap-4 py-8">
              <CheckCircle2 className="size-10 text-link" aria-hidden="true" />
              <p ref={statusRef} tabIndex={-1} role="status" className="text-xl font-semibold focus:outline-none">
                {contact.success}
              </p>
            </div>
          ) : (
            <form onSubmit={onSubmit} noValidate className="grid gap-7">
              <Choice name="role" legend="Você é" options={contact.roles} value={role} onChange={setRole} />
              <Choice
                name="wouldUse"
                legend="Quer participar dos testes?"
                options={contact.wouldUse}
                value={wouldUse}
                onChange={setWouldUse}
              />
              <div>
                <label htmlFor={`${id}-why`} className="mb-2 block font-semibold">
                  Onde você usaria? <span className="font-normal text-muted-foreground">(aulas, eventos, formações…)</span>
                </label>
                <textarea id={`${id}-why`} name="why" rows={3} maxLength={1200} className={field} />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor={`${id}-name`} className="mb-2 block font-semibold">
                    Nome <span className="font-normal text-muted-foreground">(opcional)</span>
                  </label>
                  <input id={`${id}-name`} name="name" autoComplete="name" maxLength={120} className={field} />
                </div>
                <div>
                  <label htmlFor={`${id}-org`} className="mb-2 block font-semibold">
                    Escola ou evento <span className="font-normal text-muted-foreground">(opcional)</span>
                  </label>
                  <input id={`${id}-org`} name="org" autoComplete="organization" maxLength={160} className={field} />
                </div>
              </div>
              <div>
                <label htmlFor={`${id}-contact`} className="mb-2 block font-semibold">
                  E-mail ou WhatsApp <span className="font-normal text-muted-foreground">(para a equipe falar com você)</span>
                </label>
                <input id={`${id}-contact`} name="contact" autoComplete="email" maxLength={160} className={field} />
              </div>
              {/* Campo isca para robôs: escondido de pessoas e de leitores de tela. */}
              <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
                <label>
                  Site <input name="website" tabIndex={-1} autoComplete="off" />
                </label>
              </div>
              <label className="flex items-start gap-3 text-sm">
                <input
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  className="mt-0.5 size-5 shrink-0 accent-[var(--link)]"
                />
                <span>{contact.consent}</span>
              </label>
              <div className="flex flex-wrap items-center gap-4">
                <Button type="submit" size="lg" className="h-12 rounded-full bg-primary px-8 text-base font-bold text-primary-foreground hover:bg-primary-hover" disabled={status.kind === 'sending'}>
                  {status.kind === 'sending' && <Loader2 className="size-4 animate-spin" aria-hidden="true" />}
                  {status.kind === 'sending' ? 'Enviando…' : submitLabel}
                </Button>
                <p
                  ref={statusRef}
                  tabIndex={-1}
                  role={status.kind === 'error' ? 'alert' : undefined}
                  className={cn('text-sm focus:outline-none', status.kind === 'error' ? 'font-medium text-destructive' : 'sr-only')}
                >
                  {status.kind === 'error' ? status.message : ''}
                </p>
              </div>
            </form>
          )}
        </div>
        </div>
  )
}

export function Contact() {
  return (
    <Section id="contato" labelledBy="contato-title" className="bg-paper-2">
      <div className="grid gap-12 lg:grid-cols-[5fr_7fr] lg:gap-16">
        <div className="contents lg:block">
          <div className="order-1">
            <Eyebrow>{contact.eyebrow}</Eyebrow>
            <h2 id="contato-title" className="mt-4 text-3xl text-balance sm:text-[2.6rem] sm:leading-[1.1]">
              {contact.titleLead} <span className="marker">{contact.titleMarked}</span>.
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">{contact.lead}</p>
          </div>
          <Faq />
          {contact.direct && (
            <p className="order-4 lg:mt-8">
              {contact.direct.label}{' '}
              <a href={contact.direct.href} className="font-semibold text-link underline underline-offset-4">
                {contact.direct.text}
              </a>
            </p>
          )}
        </div>

        <ContactForm className="order-2 lg:order-none" />
      </div>
    </Section>
  )
}

export function Faq({ items = faq, className = 'order-3 lg:mt-12', title = 'Perguntas frequentes' }: { items?: { q: string; a: string }[]; className?: string; title?: string }) {
  const [open, setOpen] = useState<number | null>(null)
  const uid = useId()
  return (
    <div className={className}>
      <h3 className="text-lg">{title}</h3>
      <ul className="mt-4 divide-y divide-border border-y border-border">
        {items.map((f, i) => (
          <li key={f.q}>
            <button
              type="button"
              aria-expanded={open === i}
              aria-controls={`${uid}-faq-${i}`}
              onClick={() => setOpen(open === i ? null : i)}
              className="flex min-h-12 w-full items-center gap-4 py-4 text-left font-semibold"
            >
              <span className="flex-1">{f.q}</span>
              <ChevronDown className={cn('size-5 shrink-0 transition-transform', open === i && 'rotate-180')} aria-hidden="true" />
            </button>
            <p id={`${uid}-faq-${i}`} hidden={open !== i} className="pb-5 text-muted-foreground">
              {f.a}
            </p>
          </li>
        ))}
      </ul>
    </div>
  )
}
