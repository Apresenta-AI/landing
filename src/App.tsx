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
          <Route path="/" element={<Home />} />
          <Route path="*" element={<Home />} />
        </Route>
      </Routes>
    </BrowserRouter>
    </I18nProvider>
  )
}
