import { Apple, Monitor, Terminal, type LucideIcon } from 'lucide-react'
import { BlurFade } from '@/components/magicui/blur-fade'
import { AnimatedShinyText } from '@/components/magicui/animated-shiny-text'

export const PLATFORM_ICONS: Record<string, LucideIcon> = {
  apple: Apple,
  windows: Monitor,
  linux: Terminal,
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  center = false,
}: {
  eyebrow: string
  title: string
  description?: string
  center?: boolean
}) {
  return (
    <div className={center ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
      <BlurFade>
        <div
          className={
            center
              ? 'mx-auto flex w-fit items-center gap-2 rounded-full border border-border bg-card px-3 py-1'
              : 'flex w-fit items-center gap-2 rounded-full border border-border bg-card px-3 py-1'
          }
        >
          <AnimatedShinyText className="text-xs font-medium tracking-wide uppercase">
            {eyebrow}
          </AnimatedShinyText>
        </div>
      </BlurFade>
      <BlurFade delay={0.1}>
        <h2 className="mt-4 text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
          {title}
        </h2>
      </BlurFade>
      {description && (
        <BlurFade delay={0.15}>
          <p className="mt-3 text-lg text-muted-foreground text-pretty">{description}</p>
        </BlurFade>
      )}
    </div>
  )
}
