import { useId, useRef, useState, type FormEvent } from 'react'
import { CheckCircle2, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { contact, RUNTIME_URL } from '@/content/landing'
import { cn } from '@/lib/utils'
import { Eyebrow, Section } from './sections'

type Status = { kind: 'idle' } | { kind: 'sending' } | { kind: 'sent' } | { kind: 'error'; message: string }

const field =
  'w-full rounded-xl border border-input bg-background px-4 py-3 text-base text-foreground placeholder:text-muted-foreground focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-ring'

function Choice({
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
              'cursor-pointer rounded-full border px-4 py-2 text-sm font-medium transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ring',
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

export function Contact() {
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
    try {
      const res = await fetch(`${RUNTIME_URL}/__contato`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          role: role || null,
          wouldUse: wouldUse || null,
          why,
          name: String(form.get('name') ?? ''),
          contact: contactValue,
          org: String(form.get('org') ?? ''),
          consent,
          website: String(form.get('website') ?? ''),
          source: new URLSearchParams(location.search).get('origem') ?? 'site',
          page: location.pathname,
        }),
      })
      if (!res.ok) {
        const data = (await res.json().catch(() => ({}))) as { error?: string }
        throw new Error(res.status === 429 ? 'Muitos envios agora. Tente de novo em um minuto.' : data.error ?? '')
      }
      setStatus({ kind: 'sent' })
    } catch (err) {
      const msg = err instanceof Error && err.message ? err.message : 'Não foi possível enviar. Verifique a conexão e tente de novo.'
      setStatus({ kind: 'error', message: msg })
    }
    requestAnimationFrame(() => statusRef.current?.focus())
  }

  return (
    <Section id="contato" labelledBy="contato-title">
      <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
        <div>
          <Eyebrow>{contact.eyebrow}</Eyebrow>
          <h2 id="contato-title" className="mt-4 text-3xl text-balance sm:text-4xl">
            {contact.title}
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">{contact.lead}</p>
          {contact.direct && (
            <p className="mt-8">
              {contact.direct.label}{' '}
              <a href={contact.direct.href} className="font-semibold text-primary underline underline-offset-4">
                {contact.direct.text}
              </a>
            </p>
          )}
        </div>

        <div className="rounded-3xl border border-border bg-card p-6 sm:p-8">
          {status.kind === 'sent' ? (
            <div className="flex flex-col items-start gap-4 py-8">
              <CheckCircle2 className="size-10 text-primary" aria-hidden="true" />
              <p ref={statusRef} tabIndex={-1} role="status" className="text-xl font-semibold focus:outline-none">
                {contact.success}
              </p>
            </div>
          ) : (
            <form onSubmit={onSubmit} noValidate className="grid gap-7">
              <Choice name="role" legend="Você é" options={contact.roles} value={role} onChange={setRole} />
              <Choice
                name="wouldUse"
                legend="Você usaria o Apresenta.ai?"
                options={contact.wouldUse}
                value={wouldUse}
                onChange={setWouldUse}
              />
              <div>
                <label htmlFor={`${id}-why`} className="mb-2 block font-semibold">
                  O que faria você usar? <span className="font-normal text-muted-foreground">(ou o que falta)</span>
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
                    Instituição ou empresa <span className="font-normal text-muted-foreground">(opcional)</span>
                  </label>
                  <input id={`${id}-org`} name="org" autoComplete="organization" maxLength={160} className={field} />
                </div>
              </div>
              <div>
                <label htmlFor={`${id}-contact`} className="mb-2 block font-semibold">
                  E-mail ou WhatsApp <span className="font-normal text-muted-foreground">(opcional)</span>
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
                  className="mt-0.5 size-5 shrink-0 accent-[var(--primary)]"
                />
                <span>{contact.consent}</span>
              </label>
              <div className="flex flex-wrap items-center gap-4">
                <Button type="submit" size="lg" className="rounded-full px-8" disabled={status.kind === 'sending'}>
                  {status.kind === 'sending' && <Loader2 className="size-4 animate-spin" aria-hidden="true" />}
                  {status.kind === 'sending' ? 'Enviando…' : 'Enviar'}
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
    </Section>
  )
}
