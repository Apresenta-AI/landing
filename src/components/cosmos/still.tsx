import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'

/*
 * Uma pausa só para a página inteira (WCAG 2.2.2): o botão do topo e o de Recursos mexem no mesmo
 * estado. As cenas em React leem `useStill()`; as animações em CSS param com `html[data-still]`
 * (inclui o rodapé, que fica fora de `.cosmos`).
 */
const StillCtx = createContext<{ still: boolean; toggle: () => void }>({ still: false, toggle: () => {} })

export function StillProvider({ children }: { children: ReactNode }) {
  const [still, setStill] = useState(false)
  useEffect(() => {
    const root = document.documentElement
    root.toggleAttribute('data-still', still)
    return () => root.removeAttribute('data-still')
  }, [still])
  const toggle = useCallback(() => setStill((s) => !s), [])
  const value = useMemo(() => ({ still, toggle }), [still, toggle])
  return <StillCtx.Provider value={value}>{children}</StillCtx.Provider>
}

export const useStill = () => useContext(StillCtx)
