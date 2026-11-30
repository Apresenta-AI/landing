const SITE_URL = 'https://apresenta-ai.github.io/landing'

const ROUTE_SEO: Record<string, { title: string; description: string }> = {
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
  '/download': {
    title: 'Download — Apresenta.ai',
    description:
      'Baixe o Apresenta.AI para macOS, Windows ou Linux e comece a criar apresentações HTML interativas.',
  },
  '/releases': {
    title: 'Releases — Apresenta.ai',
    description: 'Histórico de versões e notas de cada release do Apresenta.AI.',
  },
  '/docs': {
    title: 'Documentação — Apresenta.ai',
    description: 'Guia rápido para começar com o Apresenta.AI e criar sua primeira apresentação.',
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
export function applySeo(pathname: string) {
  const meta = ROUTE_SEO[pathname] ?? ROUTE_SEO['/']
  const url = `${SITE_URL}${pathname === '/' ? '/' : pathname}`
  document.title = meta.title
  setMeta('description', meta.description)
  setCanonical(url)
  setProperty('og:title', meta.title)
  setProperty('og:description', meta.description)
  setProperty('og:url', url)
}
