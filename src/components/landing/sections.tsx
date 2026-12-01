import type { ReactNode } from 'react'
import { QrCode, Sparkle } from 'lucide-react'
import { cn } from '@/lib/utils'
import { hero } from '@/content/landing'
import { Phone, Projector } from './devices'

/*
 * Peças da página /participe (a página do QR code da palestra): título de seção, seção e o palco
 * do topo. O resto da página inicial antiga saiu quando a Cosmos virou a página inicial.
 */

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p className={cn('font-mono text-[0.8rem] font-medium tracking-[0.06em] text-brand uppercase', className)}>{children}</p>
  )
}

export function Section({
  id,
  className,
  children,
  labelledBy,
}: {
  id?: string
  className?: string
  children: ReactNode
  labelledBy?: string
}) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={cn('py-18 sm:py-28', className)}>
      <div className="container-page">{children}</div>
    </section>
  )
}

/** Duas camadas deslocadas atrás do conteúdo, como as cartas empilhadas do logo. */
function Stacked({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn('relative isolate', className)}>
      <div aria-hidden="true" className="absolute inset-0 translate-x-[-12px] translate-y-[12px] rounded-[1.75rem] bg-fill-lilac sm:translate-x-[-18px] sm:translate-y-[18px]" />
      <div
        aria-hidden="true"
        className="absolute inset-0 translate-x-[-24px] translate-y-[24px] rounded-[1.75rem] bg-gradient-to-br from-fill-cyan to-fill-pink sm:translate-x-[-36px] sm:translate-y-[36px]"
        style={{ zIndex: -1 }}
      />
      <div className="relative">{children}</div>
    </div>
  )
}

function Chip({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-2 rounded-full border border-dashed border-input/70 bg-card/80 px-3.5 py-2 text-[0.95rem] font-semibold',
        className,
      )}
    >
      {children}
    </span>
  )
}

export function HeroStage() {
  return (
          <div className="relative mx-auto max-w-5xl pb-28 sm:pb-44">
      <Stacked>
        <div className="rounded-[1.75rem] bg-band p-3 shadow-device sm:p-5">
          <Projector src={hero.projector.src} alt={hero.projector.alt} priority className="border-0 p-0 shadow-none" />
        </div>
      </Stacked>
      <Phone
        src={hero.phones[0].src}
        alt={hero.phones[0].alt}
        priority
        className="absolute bottom-0 left-2 w-[24%] max-w-[11rem] -rotate-3 sm:-left-6 sm:w-[16%]"
      />
      <Phone
        src={hero.phones[1].src}
        alt={hero.phones[1].alt}
        priority
        className="absolute right-2 -bottom-4 w-[24%] max-w-[11rem] rotate-3 sm:-right-6 sm:-bottom-10 sm:w-[16%]"
      />
      <Chip className="absolute top-6 -left-3 hidden lg:inline-flex">
        <QrCode className="size-4 text-link" aria-hidden="true" /> {hero.joinChip}
      </Chip>
      <Chip className="absolute right-[19%] bottom-6 hidden lg:inline-flex">
        <span aria-hidden="true" className="size-2 rounded-full bg-[#2f9e6b]" /> Só o professor vê
      </Chip>
      <Sparkle aria-hidden="true" className="absolute -top-6 right-[18%] size-7 fill-sparkle text-sparkle" />
      <Sparkle aria-hidden="true" className="absolute -top-1 right-[14%] size-4 fill-sparkle text-sparkle" />
    </div>
  )
}
