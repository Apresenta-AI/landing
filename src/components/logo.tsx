import { useId } from 'react'
import { cn } from '@/lib/utils'

/**
 * Marca "Palco": uma tela com o slide e a plateia na frente; o ponto coral é
 * quem está participando (o mesmo ponto de "Apresenta.ai"). Cores pelos tokens,
 * então segue o tema claro/escuro sem trocar de arquivo.
 */
export function Logo({ className }: { className?: string }) {
  const id = useId()
  return (
    <svg viewBox="0 0 64 64" className={cn('inline-block', className)} aria-hidden="true">
      <mask id={id}>
        <rect width="64" height="64" fill="#fff" />
        <rect x="12" y="14" width="24" height="6" rx="3" fill="#000" />
        <rect x="12" y="24" width="14" height="6" rx="3" fill="#000" />
      </mask>
      <rect x="4" y="5" width="56" height="35" rx="8" fill="var(--brand)" mask={`url(#${id})`} />
      <circle cx="12.5" cy="50.5" r="5.6" fill="var(--brand)" />
      <circle cx="32" cy="53.5" r="6.4" fill="var(--spark)" />
      <circle cx="51.5" cy="50.5" r="5.6" fill="var(--brand)" />
    </svg>
  )
}

/** Logo completo: símbolo + "Apresenta.ai" com o ponto coral. */
export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={cn('inline-flex items-center gap-2 font-display font-bold tracking-tight', className)}>
      <Logo className="size-7" />
      <span>
        Apresenta<span className="text-spark">.</span>
        <span className="text-brand">ai</span>
      </span>
    </span>
  )
}
