const SITE_URL = 'https://apresenta-ai.github.io/landing'

type SeoLocale = 'pt' | 'en' | 'es'
type RouteSeo = Record<string, { title: string; description: string }>

const OG_LOCALE: Record<SeoLocale, string> = { pt: 'pt_BR', en: 'en_US', es: 'es_ES' }

const ROUTE_SEO: Record<SeoLocale, RouteSeo> = {
  pt: {
    '/': {
      title: 'Apresenta.ai — Apresentações em que a plateia participa',
      description:
        'Transforme seu conteúdo em apresentações interativas: a plateia entra pelo QR code, responde, pergunta e acompanha do celular, inclusive quem é cego ou tem baixa visão. Para aulas, palestras e treinamentos.',
    },
    '/participe': {
      title: 'Apresenta.ai — Sua plateia participa pelo celular',
      description:
        'Quiz, enquete e perguntas no celular de cada pessoa, sem instalar nada, inclusive para quem é cego ou tem baixa visão. Teste o Apresenta.ai.',
    },
  },
  en: {
    '/': {
      title: 'Apresenta.ai — Presentations where the audience takes part',
      description:
        'Turn your content into interactive presentations: the audience joins via QR code, answers, asks and follows along on their phone, including people who are blind or have low vision. For classes, talks and training.',
    },
    '/participe': {
      title: 'Apresenta.ai — Your audience takes part from their phone',
      description:
        "Quizzes, polls and questions on everyone's phone, with nothing to install, including for people who are blind or have low vision. Try Apresenta.ai.",
    },
  },
  es: {
    '/': {
      title: 'Apresenta.ai — Presentaciones en las que el público participa',
      description:
        'Convierte tu contenido en presentaciones interactivas: el público entra con el código QR, responde, pregunta y sigue todo desde el celular, incluso quien es ciego o tiene baja visión. Para clases, charlas y capacitaciones.',
    },
    '/participe': {
      title: 'Apresenta.ai — Tu público participa desde el celular',
      description:
        'Quiz, encuestas y preguntas en el celular de cada persona, sin instalar nada, incluso para quien es ciego o tiene baja visión. Prueba Apresenta.ai.',
    },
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

/** Update the document head for the current route (CSR-friendly SEO). */
export function applySeo(pathname: string, locale: SeoLocale = 'pt') {
  const seo = ROUTE_SEO[locale]
  const meta = seo[pathname] ?? seo['/']
  const url = `${SITE_URL}${pathname === '/' ? '/' : pathname}`
  document.title = meta.title
  setMeta('description', meta.description)
  setCanonical(url)
  setProperty('og:title', meta.title)
  setProperty('og:description', meta.description)
  setProperty('og:url', url)
  setProperty('og:locale', OG_LOCALE[locale])
}
