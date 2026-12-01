import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { MotionConfig } from 'motion/react'
import { Layout } from '@/components/layout'
import { I18nProvider } from '@/i18n'
import { Home } from '@/pages/home'
import { ParticipePage } from '@/pages/participe'

// import.meta.env.BASE_URL is '/' in dev and '/apresenta.ai/' on Pages.
const basename = import.meta.env.BASE_URL.replace(/\/$/, '')

export default function App() {
  return (
    <I18nProvider>
    <BrowserRouter basename={basename || '/'}>
      <Routes>
        <Route
          path="/participe"
          element={
            <MotionConfig reducedMotion="user">
              <ParticipePage />
            </MotionConfig>
          }
        />
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="*" element={<Home />} />
        </Route>
      </Routes>
    </BrowserRouter>
    </I18nProvider>
  )
}
