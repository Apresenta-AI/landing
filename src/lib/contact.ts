import { RUNTIME_URL } from '@/content/landing'

/* Envio do formulário de contato para o Worker (POST /__contato). Usado pelos dois formulários. */

export type Status = { kind: 'idle' } | { kind: 'sending' } | { kind: 'sent' } | { kind: 'error'; message: string }

export type ContactLocale = 'pt' | 'en' | 'es'

// mensagens de erro para pessoas, no idioma do formulário
const ERRORS: Record<ContactLocale, { rate: string; unavailable: string; network: string }> = {
  pt: {
    rate: 'Muitos envios agora. Tente de novo em um minuto.',
    unavailable: 'Não foi possível guardar agora. Tente de novo em instantes.',
    network: 'Não foi possível enviar. Verifique a conexão e tente de novo.',
  },
  en: {
    rate: 'Too many submissions right now. Try again in a minute.',
    unavailable: "We couldn't save it right now. Try again in a moment.",
    network: "Couldn't send. Check your connection and try again.",
  },
  es: {
    rate: 'Demasiados envíos ahora. Inténtalo de nuevo en un minuto.',
    unavailable: 'No se pudo guardar ahora. Inténtalo de nuevo en unos instantes.',
    network: 'No se pudo enviar. Revisa tu conexión e inténtalo de nuevo.',
  },
}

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
export async function sendContact(p: ContactPayload, locale: ContactLocale = 'pt'): Promise<{ ok: true } | { ok: false; message: string }> {
  const msg = ERRORS[locale]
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
    if (res.ok) return { ok: true }
    // só mensagens pensadas para pessoas; códigos internos do Worker ("vazio", "origem"…) viram a mensagem geral
    return { ok: false, message: res.status === 429 ? msg.rate : res.status === 503 ? msg.unavailable : msg.network }
  } catch {
    // falha de rede ou tempo esgotado: o texto do navegador ("Failed to fetch") não é para pessoas nem está no idioma
    return { ok: false, message: msg.network }
  }
}
