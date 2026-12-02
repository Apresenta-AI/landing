export const SITE_URL = 'https://apresenta-ai.github.io/landing'

type SeoLocale = 'pt' | 'en' | 'es'

export const OG_LOCALE: Record<SeoLocale, string> = { pt: 'pt_BR', en: 'en_US', es: 'es_ES' }

export const SEO: Record<SeoLocale, { title: string; description: string }> = {
  pt: {
    title: 'Apresenta.ai — Apresentações em que a plateia participa',
    description:
      'Transforme seu conteúdo em apresentações interativas: a plateia entra pelo QR code, responde, pergunta e acompanha do celular, inclusive quem é cego ou tem baixa visão. Para aulas, palestras e treinamentos.',
  },
  en: {
    title: 'Apresenta.ai — Presentations where the audience takes part',
    description:
      'Turn your content into interactive presentations: the audience joins via QR code, answers, asks and follows along on their phone, including people who are blind or have low vision. For classes, talks and training.',
  },
  es: {
    title: 'Apresenta.ai — Presentaciones en las que el público participa',
    description:
      'Convierte tu contenido en presentaciones interactivas: el público entra con el código QR, responde, pregunta y sigue todo desde el celular, incluso quien es ciego o tiene baja visión. Para clases, charlas y capacitaciones.',
  },
}

function setMeta(name: string, content: string) {
  let el = document.querySelector<HTMLMetaElement>(`meta[name="${name}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute('name', name)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

function setProperty(property: string, content: string) {
  const el = document.querySelector<HTMLMetaElement>(`meta[property="${property}"]`)
  if (el) el.setAttribute('content', content)
}

function setCanonical(href: string) {
  let el = document.querySelector<HTMLLinkElement>('link[rel="canonical"]')
  if (!el) {
    el = document.createElement('link')
    el.setAttribute('rel', 'canonical')
    document.head.appendChild(el)
  }
  el.setAttribute('href', href)
}

/** Endereço público de cada idioma (o português fica na raiz). */
export const pageUrl = (locale: SeoLocale) => `${SITE_URL}/${locale === 'pt' ? '' : `${locale}/`}`

/** Atualiza o <head> quando o idioma muda na página (a pré-renderização já entrega cada idioma certo). */
export function applySeo(locale: SeoLocale = 'pt') {
  const meta = SEO[locale]
  const url = pageUrl(locale)
  document.title = meta.title
  setMeta('description', meta.description)
  setCanonical(url)
  setProperty('og:title', meta.title)
  setProperty('og:description', meta.description)
  setProperty('og:url', url)
  setProperty('og:locale', OG_LOCALE[locale])
  setMeta('twitter:title', meta.title)
  setMeta('twitter:description', meta.description)
}
