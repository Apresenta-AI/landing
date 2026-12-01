import { RUNTIME_URL } from '@/content/landing'

/* Envio do formulário de contato para o Worker (POST /__contato). Usado pelos dois formulários. */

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
      // conexão travada (celular, portal cativo): desiste em 15 s em vez de ficar enviando para sempre
      signal: AbortSignal.timeout(15000),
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
      // só mensagens pensadas para pessoas; códigos internos do Worker ("vazio", "origem"…) viram a mensagem geral
      throw new Error(
        res.status === 429 ? 'Muitos envios agora. Tente de novo em um minuto.' : res.status === 503 ? 'Não foi possível guardar agora. Tente de novo em instantes.' : '',
      )
    }
    return { ok: true }
  } catch (err) {
    return { ok: false, message: err instanceof Error && err.message ? err.message : 'Não foi possível enviar. Verifique a conexão e tente de novo.' }
  }
}
