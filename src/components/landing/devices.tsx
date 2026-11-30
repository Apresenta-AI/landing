import { asset } from '@/lib/asset'
import { cn } from '@/lib/utils'

/** Telas reais do runtime (prints em public/assets/decks/) em molduras simples. */

export function Projector({
  src,
  alt,
  className,
  priority,
}: {
  src: string
  alt: string
  className?: string
  priority?: boolean
}) {
  return (
    <figure className={cn('rounded-[1.25rem] border border-border bg-card p-2 shadow-xl shadow-black/[0.06]', className)}>
      <img
        src={asset(src)}
        alt={alt}
        width={1600}
        height={900}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        className="block aspect-video w-full rounded-[0.85rem] object-cover"
      />
    </figure>
  )
}

export function Phone({
  src,
  alt,
  className,
  priority,
}: {
  src: string
  alt: string
  className?: string
  priority?: boolean
}) {
  return (
    <figure
      className={cn(
        'relative rounded-[2rem] border-[6px] border-[#1b2240] bg-[#1b2240] shadow-2xl shadow-black/15 dark:border-[#2e3254] dark:bg-[#2e3254]',
        className,
      )}
    >
      <span aria-hidden="true" className="absolute top-1.5 left-1/2 z-10 h-1.5 w-10 -translate-x-1/2 rounded-full bg-[#3a4166]" />
      <img
        src={asset(src)}
        alt={alt}
        width={390}
        height={844}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        className="block aspect-[390/844] w-full rounded-[1.6rem] bg-white object-cover object-top"
      />
    </figure>
  )
}
