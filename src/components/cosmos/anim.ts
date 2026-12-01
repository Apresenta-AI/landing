import { useEffect, useLayoutEffect, useRef, useState } from 'react'

/* Ganchos de animação compartilhados pelas cenas de Recursos e de "Dois modos". */

export const EASE = 'cubic-bezier(.22,1,.36,1)'
export const VIOLET = 'oklch(0.55 0.24 295)'

/** Passo atual de uma animação em loop (ms por passo). Para fora da tela, pausada ou reduzida. */
export function useLoop(durations: number[], run: boolean) {
  const [i, setI] = useState(0)
  useEffect(() => {
    if (!run) return
    const t = setTimeout(() => setI((n) => (n + 1) % durations.length), durations[i])
    return () => clearTimeout(t)
  }, [i, run, durations])
  return run ? i : durations.length - 1
}

/**
 * Progresso 0→1 em `ms` enquanto `active` (para contadores e digitação). O valor anda em `steps`
 * degraus: um contador de 18 a 24 só precisa de 6 renders, não de um por quadro (o React ignora o
 * setState quando o degrau não mudou).
 */
export function useTween(active: boolean, ms: number, steps = 30) {
  const [p, setP] = useState(0)
  useLayoutEffect(() => {
    setP(0)
    if (!active) return
    let raf = 0
    const t0 = performance.now()
    const tick = (t: number) => {
      const k = Math.min(1, (t - t0) / ms)
      setP(Math.round(k * steps) / steps)
      if (k < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [active, ms, steps])
  return p
}
export const easeOut = (t: number) => 1 - Math.pow(1 - t, 3)

export function useInView<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  const [v, setV] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setV(e.isIntersecting), { threshold: 0.25 })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return [ref, v] as const
}
