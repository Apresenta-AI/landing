import { asset } from '@/lib/asset'
import { cn } from '@/lib/utils'

/** Logo da equipe (a versão do tema claro), usada nos dois temas. */
export function Logo({ className }: { className?: string }) {
  return (
    <img
      src={asset('assets/logo-64.png')}
      srcSet={`${asset('assets/logo-64.png')} 1x, ${asset('assets/logo-128.png')} 2x`}
      alt=""
      aria-hidden="true"
      width={64}
      height={58}
      className={cn('inline-block object-contain', className)}
    />
  )
}

/** Logo completo: símbolo + "Apresenta.ai". */
export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={cn('inline-flex items-center gap-2 font-display font-bold tracking-tight', className)}>
      <Logo className="size-8" />
      <span>
        Apresenta<span className="text-brand">.ai</span>
      </span>
    </span>
  )
}
