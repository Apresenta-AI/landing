import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { ArrowLeft, ArrowRight, CheckCircle2, GraduationCap, Loader2, Mic, School, type LucideIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { contact } from '@/content/landing'
import { Choice, field, sendContact, type Status } from '@/components/landing/contact'
import { cn } from '@/lib/utils'

/*
 * Versões do formulário de contato para comparar no laboratório (controle "formulario").
 * Todas mandam o mesmo registro para o Worker (sendContact) e validam igual ao formulário original:
 * pelo menos uma resposta, e o contato só com a autorização marcada.
 *   central  título centralizado, o perfil em blocos grandes e um cartão largo com o resto
 *   passos   um cartão em três passos (perfil → interesse → contato), com barra de progresso
 * ("cartao" e "vidro" usam o ContactForm original; ver page.tsx.)
 */

const ICONS: Record<string, LucideIcon> = { professor: GraduationCap, escola: School, palestrante: Mic }
const HINTS: Record<string, string> = {
  professor: 'Nas suas aulas',
  escola: 'Para várias turmas',
  palestrante: 'Em palestras e eventos',
}

/** "Você é" em blocos grandes com ícone (rádios de verdade, só com outro visual). */
function RoleTiles({ value, onChange, dark, hideLegend }: { value: string; onChange: (v: string) => void; dark?: boolean; hideLegend?: boolean }) {
  const name = useId()
  const main = contact.roles.filter((r) => ICONS[r.id])
  const other = contact.roles.find((r) => r.id === 'outro')
  const tile = (id: string, checked: boolean) =>
    cn(
      'relative flex cursor-pointer rounded-[20px] ring-1 transition-[box-shadow,background-color] has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-[oklch(0.7_0.2_295)]',
      dark
        ? checked
          ? 'bg-white text-[#1b1530] ring-white'
          : 'bg-white/[0.06] text-white ring-white/15 hover:bg-white/[0.1]'
        : checked
          ? 'bg-[oklch(0.96_0.03_295)] text-[#1b1530] ring-2 ring-[oklch(0.55_0.24_295)]'
          : 'bg-white text-[#1b1530] ring-[#e3def0] hover:ring-[oklch(0.75_0.12_295)]',
      id === 'outro' ? 'items-center justify-center px-5 py-3 text-[15px] font-semibold' : 'flex-col gap-3 p-5',
    )
  return (
    <fieldset>
      <legend className={cn('mb-3 font-semibold', dark && 'text-white', hideLegend && 'sr-only')}>Você é</legend>
      <div className="grid gap-3 sm:grid-cols-3">
        {main.map((r) => {
          const I = ICONS[r.id]
          const checked = value === r.id
          return (
            <label key={r.id} className={tile(r.id, checked)}>
              <input type="radio" name={name} value={r.id} checked={checked} onChange={() => onChange(r.id)} className="sr-only" />
              <span className={cn('grid size-11 place-items-center rounded-full', checked ? 'bg-[oklch(0.55_0.24_295)] text-white' : dark ? 'bg-white/10 text-white' : 'bg-[oklch(0.95_0.03_295)] text-[oklch(0.45_0.22_295)]')}>
                <I className="size-5" aria-hidden="true" />
              </span>
              <span className="leading-tight">
                <span className="block text-[16px] font-semibold">{r.label}</span>
                <span className={cn('mt-1 block text-[14px]', checked || !dark ? 'text-[#5a5470]' : 'text-[#cfcce6]')}>{HINTS[r.id]}</span>
              </span>
            </label>
          )
        })}
      </div>
      {other && (
        <label className={cn(tile('outro', value === 'outro'), 'mt-3 inline-flex')}>
          <input type="radio" name={name} value="outro" checked={value === 'outro'} onChange={() => onChange('outro')} className="sr-only" />
          {other.label}
        </label>
      )}
    </fieldset>
  )
}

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

function SubmitRow({ c, children }: { c: ContactState; children?: ReactNode }) {
  return (
    <div className="flex flex-wrap items-center gap-4">
      {children}
      <Button type="submit" size="lg" className="h-12 rounded-full bg-[oklch(0.5_0.24_295)] px-8 text-base font-bold text-white hover:bg-[oklch(0.45_0.24_295)]" disabled={c.status.kind === 'sending'}>
        {c.status.kind === 'sending' && <Loader2 className="size-4 animate-spin" aria-hidden="true" />}
        {c.status.kind === 'sending' ? 'Enviando…' : 'Enviar'}
      </Button>
      <p ref={c.statusRef} tabIndex={-1} role={c.status.kind === 'error' ? 'alert' : undefined} className={cn('text-sm focus:outline-none', c.status.kind === 'error' ? 'font-medium text-destructive' : 'sr-only')}>
        {c.status.kind === 'error' ? c.status.message : ''}
      </p>
    </div>
  )
}

/* ---------------------------------------------------------------- B · central */

export function ContactCentral({ head }: { head: ReactNode }) {
  const c = useContact()
  const uid = useId()
  return (
    <div className="mx-auto max-w-4xl">
      <div className="text-center">{head}</div>
      <div className="mt-12 rounded-[28px] bg-white p-6 text-[#1b1530] shadow-[0_40px_100px_-30px_oklch(0.3_0.2_295/0.6)] sm:p-10">
        {c.status.kind === 'sent' ? (
          <Sent c={c} />
        ) : (
          <form
            noValidate
            className="relative grid gap-8"
            onSubmit={(e: FormEvent<HTMLFormElement>) => {
              e.preventDefault()
              void c.submit(e.currentTarget)
            }}
          >
            <RoleTiles value={c.role} onChange={c.setRole} />
            <div className="grid gap-8 lg:grid-cols-2">
              <Choice name="wouldUse" legend="Quer participar dos testes?" options={contact.wouldUse} value={c.wouldUse} onChange={c.setWouldUse} />
              <Field id={`${uid}-why`} label="Onde você usaria?" hint="(aulas, eventos, formações…)">
                <textarea id={`${uid}-why`} name="why" rows={2} maxLength={1200} className={field} />
              </Field>
            </div>
            <ContactFields c={c} uid={uid} />
            <Honeypot />
            <SubmitRow c={c} />
          </form>
        )}
      </div>
    </div>
  )
}

/* ---------------------------------------------------------------- C · passos */

const STEPS = ['Quem é você', 'O seu interesse', 'Como falar com você']

export function ContactSteps() {
  const c = useContact()
  const uid = useId()
  const [step, setStep] = useState(0)
  const headRef = useRef<HTMLHeadingElement>(null)
  const moved = useRef(false)
  useEffect(() => {
    // leva o foco para o título do passo novo (não no primeiro desenho da página)
    if (moved.current) headRef.current?.focus()
    moved.current = true
  }, [step])
  const last = step === STEPS.length - 1
  return (
    <div className="relative rounded-[28px] bg-white p-6 text-[#1b1530] shadow-[0_40px_100px_-30px_oklch(0.3_0.2_295/0.6)] sm:p-9">
      {c.status.kind === 'sent' ? (
        <Sent c={c} />
      ) : (
        <form
          noValidate
          className="relative grid gap-7"
          onSubmit={(e: FormEvent<HTMLFormElement>) => {
            e.preventDefault()
            if (!last) setStep((s) => s + 1)
            else void c.submit(e.currentTarget)
          }}
        >
          <div>
            <div className="flex items-center justify-between text-[14px] font-semibold text-[#5a5470]">
              <span>
                Passo {step + 1} de {STEPS.length}
              </span>
              <span>Leva 1 minuto</span>
            </div>
            <div aria-hidden="true" className="mt-3 grid grid-cols-3 gap-1.5">
              {STEPS.map((s, i) => (
                <span key={s} className={cn('h-1.5 rounded-full transition-colors duration-300', i <= step ? 'bg-[oklch(0.55_0.24_295)]' : 'bg-[#ebe7f5]')} />
              ))}
            </div>
            <h3 ref={headRef} tabIndex={-1} className="mt-6 text-[1.6rem] leading-tight font-semibold tracking-[-0.02em] focus:outline-none">
              {STEPS[step]}
            </h3>
          </div>
          {/* os passos ficam todos no formulário (escondidos), para o envio ler todos os campos */}
          <div hidden={step !== 0}>
            <RoleTiles value={c.role} onChange={c.setRole} hideLegend />
          </div>
          <div hidden={step !== 1} className="grid gap-7">
            <Choice name="wouldUse" legend="Quer participar dos testes?" options={contact.wouldUse} value={c.wouldUse} onChange={c.setWouldUse} />
            <Field id={`${uid}-why`} label="Onde você usaria?" hint="(aulas, eventos, formações…)">
              <textarea id={`${uid}-why`} name="why" rows={3} maxLength={1200} className={field} />
            </Field>
          </div>
          <div hidden={step !== 2} className="grid gap-6">
            <ContactFields c={c} uid={uid} />
          </div>
          <Honeypot />
          {last ? (
            <SubmitRow c={c}>
              <Button type="button" variant="ghost" size="lg" className="h-12 rounded-full px-5 text-base" onClick={() => setStep((s) => s - 1)}>
                <ArrowLeft className="size-4" aria-hidden="true" /> Voltar
              </Button>
            </SubmitRow>
          ) : (
            <div className="flex flex-wrap items-center gap-3">
              {step > 0 && (
                <Button type="button" variant="ghost" size="lg" className="h-12 rounded-full px-5 text-base" onClick={() => setStep((s) => s - 1)}>
                  <ArrowLeft className="size-4" aria-hidden="true" /> Voltar
                </Button>
              )}
              <Button type="submit" size="lg" className="h-12 rounded-full bg-[oklch(0.5_0.24_295)] px-8 text-base font-bold text-white hover:bg-[oklch(0.45_0.24_295)]">
                Continuar <ArrowRight className="size-4" aria-hidden="true" />
              </Button>
            </div>
          )}
        </form>
      )}
    </div>
  )
}
