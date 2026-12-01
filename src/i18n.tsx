import { createContext, useCallback, useContext, useEffect, useId, useMemo, useState, type ReactNode } from 'react'
import { Globe } from 'lucide-react'
import { LocaleProvider, type LocaleMessages } from '@/lib/i18n'
import { cn } from '@/lib/utils'

/*
 * Idiomas da página: português (padrão), inglês e espanhol.
 * - Primeira visita: `?lang=en|es|pt` no endereço, senão a escolha guardada, senão o idioma do navegador.
 * - Cada componente guarda as próprias frases nos três idiomas (`useMsgs({ pt, en, es })`), com o
 *   português como forma de referência (os outros têm o mesmo formato, conferido pelo TypeScript).
 * - `<html lang>` acompanha a escolha, para leitores de tela usarem a voz certa.
 * - Os componentes do beUI (caixa de seleção, botão de envio, carrossel) recebem as próprias
 *   frases pelo LocaleProvider deles.
 */

export type Locale = 'pt' | 'en' | 'es'

export const LOCALES: { id: Locale; html: string; label: string; short: string }[] = [
  { id: 'pt', html: 'pt-BR', label: 'Português', short: 'PT' },
  { id: 'en', html: 'en', label: 'English', short: 'EN' },
  { id: 'es', html: 'es', label: 'Español', short: 'ES' },
]

const STORAGE_KEY = 'apresenta-lang'
const isLocale = (v: unknown): v is Locale => v === 'pt' || v === 'en' || v === 'es'

function initialLocale(): Locale {
  if (typeof window === 'undefined') return 'pt'
  const fromUrl = new URLSearchParams(window.location.search).get('lang')
  if (isLocale(fromUrl)) return fromUrl
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    if (isLocale(saved)) return saved
  } catch {
    /* sem armazenamento (janela privada): segue o navegador */
  }
  for (const lang of navigator.languages ?? [navigator.language]) {
    const base = lang.toLowerCase().slice(0, 2)
    if (isLocale(base)) return base
  }
  return 'pt'
}

/** Frases dos componentes do beUI por idioma (o padrão deles é inglês). */
const BEUI: Record<Locale, LocaleMessages> = {
  pt: {
    checkbox: { checked: 'Selecionado', indeterminate: 'Parcialmente selecionado' },
    statefulButton: { loading: 'Enviando', success: 'Enviado', error: 'Tente de novo' },
    cylinderCarousel: { roleDescription: 'carrossel' },
  },
  en: {},
  es: {
    checkbox: { checked: 'Seleccionado', indeterminate: 'Parcialmente seleccionado' },
    statefulButton: { loading: 'Enviando', success: 'Enviado', error: 'Inténtalo de nuevo' },
    cylinderCarousel: { roleDescription: 'carrusel' },
  },
}

const LocaleCtx = createContext<{ locale: Locale; setLocale: (l: Locale) => void }>({ locale: 'pt', setLocale: () => {} })

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(initialLocale)
  const setLocale = useCallback((l: Locale) => {
    setLocaleState(l)
    try {
      window.localStorage.setItem(STORAGE_KEY, l)
    } catch {
      /* sem armazenamento: vale só nesta visita */
    }
  }, [])
  useEffect(() => {
    document.documentElement.lang = LOCALES.find((l) => l.id === locale)!.html
  }, [locale])
  const value = useMemo(() => ({ locale, setLocale }), [locale, setLocale])
  const html = LOCALES.find((l) => l.id === locale)!.html
  return (
    <LocaleCtx.Provider value={value}>
      <LocaleProvider locale={html} messages={BEUI[locale]}>
        {children}
      </LocaleProvider>
    </LocaleCtx.Provider>
  )
}

export const useLang = () => useContext(LocaleCtx)

/** As frases de um componente no idioma atual. `en` e `es` têm o mesmo formato que `pt`. */
export function useMsgs<T>(m: { pt: T; en: T; es: T }): T {
  return m[useLang().locale]
}

const SWITCH = {
  pt: { label: 'Idioma' },
  en: { label: 'Language' },
  es: { label: 'Idioma' },
}

/**
 * Troca de idioma: um <select> nativo (teclado, leitor de tela e celular já sabem usar), com um
 * globo e a sigla à vista. `tone` "dark" para o céu escuro, "light" para fundos claros.
 */
export function LanguageSwitcher({ tone = 'dark', className }: { tone?: 'dark' | 'light'; className?: string }) {
  const { locale, setLocale } = useLang()
  const t = useMsgs(SWITCH)
  const id = useId()
  const cur = LOCALES.find((l) => l.id === locale)!
  // à vista só o globo e a sigla; o <select> nativo fica por cima, transparente, e é ele que
  // recebe o toque, o teclado e o leitor de tela (que lê "Idioma, Português")
  return (
    <div
      className={cn(
        'relative inline-flex h-11 items-center gap-1.5 rounded-full px-3 text-[15px] font-semibold has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2',
        tone === 'dark' ? 'text-[var(--nav-accent,#d6d3ec)] hover:bg-white/10 has-[:focus-visible]:outline-white' : 'text-[#1b1530] hover:bg-[#ece7ff] has-[:focus-visible]:outline-[oklch(0.5_0.24_295)]',
        className,
      )}
    >
      <Globe aria-hidden="true" className="size-4" />
      <span aria-hidden="true">{cur.short}</span>
      <label htmlFor={id} className="sr-only">
        {t.label}
      </label>
      <select
        id={id}
        value={locale}
        onChange={(e) => setLocale(e.target.value as Locale)}
        className="absolute inset-0 size-full cursor-pointer appearance-none opacity-0"
      >
        {LOCALES.map((l) => (
          <option key={l.id} value={l.id} lang={l.html}>
            {l.label}
          </option>
        ))}
      </select>
    </div>
  )
}
