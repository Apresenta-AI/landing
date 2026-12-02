import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Layout } from '@/components/layout'
import { I18nProvider } from '@/i18n'
import { Home } from '@/pages/home'

// import.meta.env.BASE_URL is '/' in dev and '/landing/' on Pages.
const basename = import.meta.env.BASE_URL.replace(/\/$/, '')

export default function App() {
  return (
    <I18nProvider>
    <BrowserRouter basename={basename || '/'}>
      <Routes>
        <Route element={<Layout />}>
          {/* uma rota só: a raiz e /en/, /es/ mostram a mesma página (o idioma vem do I18nProvider) */}
          <Route path="*" element={<Home />} />
        </Route>
      </Routes>
    </BrowserRouter>
    </I18nProvider>
  )
}
