import { renderToString } from 'react-dom/server'
import { Routes, Route, StaticRouter } from 'react-router-dom'
import { Layout } from '@/components/layout'
import { I18nProvider, type Locale } from '@/i18n'
import { Home } from '@/pages/home'

export { SEO, OG_LOCALE, pageUrl } from '@/lib/seo'

/**
 * A página inicial em HTML, para o build gravar em cada idioma (scripts/prerender.mjs).
 * Buscadores e prévias de link leem o texto sem rodar JavaScript; no navegador o React
 * monta a página de novo por cima (createRoot), já no idioma do endereço.
 */
export function render(locale: Locale) {
  return renderToString(
    <I18nProvider initial={locale}>
      <StaticRouter location="/">
        <Routes>
          <Route element={<Layout />}>
            <Route path="*" element={<Home />} />
          </Route>
        </Routes>
      </StaticRouter>
    </I18nProvider>,
  )
}
