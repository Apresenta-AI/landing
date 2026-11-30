import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { BlurFade } from '@/components/magicui/blur-fade'
import { ThemeToggle } from '@/components/theme-toggle'
import { Wordmark } from '@/components/logo'
import { Eyebrow, HeroStage, Section } from '@/components/landing/sections'
import { ContactForm, Faq } from '@/components/landing/contact'
import { Phone } from '@/components/landing/devices'
import { deckUrl } from '@/content/landing'
import { benefits, cta, final, hero, objections, proof } from '@/content/participe'
import { asset } from '@/lib/asset'
import { applySeo } from '@/lib/seo'
import { cn } from '@/lib/utils'

/** O único CTA da página: leva ao formulário no fim. */
function PrimaryCta({ className }: { className?: string }) {
  return (
    <Button
      asChild
      size="lg"
      className={cn('h-13 rounded-full bg-primary px-8 text-base font-bold text-primary-foreground hover:bg-primary-hover', className)}
    >
      <a href={cta.href}>
        {cta.label}
        <ArrowDown className="size-4" aria-hidden="true" />
      </a>
    </Button>
  )
}

/**
 * Variante de conversão para links de campanha. Fora do Layout do site: sem
 * menu, só o logo, um CTA e o formulário. A origem vai junto (?origem=…).
 */
export function ParticipePage() {
  useEffect(() => {
    applySeo('/participe')
    window.scrollTo(0, 0)
  }, [])

  return (
    <>
      <a
        href="#conteudo"
        className="sr-only z-[60] rounded-full bg-card px-4 py-2 font-semibold shadow-card focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Pular para o conteúdo
      </a>
      <header className="absolute inset-x-0 top-0 z-40">
        <div className="container-page flex h-20 items-center justify-between">
          <Link to="/" aria-label="Apresenta.ai, site completo">
            <Wordmark className="text-lg" />
          </Link>
          <ThemeToggle />
        </div>
      </header>

      <main id="conteudo" tabIndex={-1} className="focus:outline-none">
        {/* Título, subtítulo, visual e o CTA */}
        <section aria-labelledby="p-hero" className="relative overflow-hidden pt-32 pb-16 sm:pt-36">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[44rem] bg-[radial-gradient(60%_50%_at_20%_10%,var(--fill-lilac),transparent_70%),radial-gradient(50%_45%_at_85%_20%,var(--fill-peach),transparent_70%),radial-gradient(45%_40%_at_60%_70%,var(--fill-cyan),transparent_70%)] opacity-80"
          />
          <div className="container-page text-center">
            <BlurFade>
              <Eyebrow>{hero.eyebrow}</Eyebrow>
            </BlurFade>
            <BlurFade delay={0.05}>
              <h1
                id="p-hero"
                className="mx-auto mt-5 max-w-4xl text-[2.4rem] leading-[1.06] font-extrabold tracking-[-0.03em] text-balance sm:text-6xl"
              >
                {hero.title}
              </h1>
            </BlurFade>
            <BlurFade delay={0.1}>
              <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground text-pretty sm:text-xl">{hero.subtitle}</p>
            </BlurFade>
            <BlurFade delay={0.15}>
              <div className="mt-9 flex flex-col items-center gap-3">
                <PrimaryCta />
                <p className="text-sm text-muted-foreground">{hero.reassurance}</p>
              </div>
            </BlurFade>
          </div>
          <BlurFade delay={0.2}>
            <div className="container-page mt-14">
              <HeroStage />
            </div>
          </BlurFade>
        </section>

        {/* Prova social logo abaixo da dobra */}
        <section aria-labelledby="p-proof" className="border-y border-border bg-card py-14">
          <div className="container-page">
            <div className="flex flex-col items-center gap-6 text-center lg:flex-row lg:justify-between lg:text-left">
              <div>
                <h2 id="p-proof" className="text-2xl">
                  {proof.title}
                </h2>
                <ul className="mt-4 flex flex-wrap justify-center gap-x-6 gap-y-2 lg:justify-start">
                  {proof.names.map((n) => (
                    <li key={n} className="font-mono text-sm font-semibold tracking-wide text-foreground/80 uppercase">
                      {n}
                    </li>
                  ))}
                </ul>
              </div>
              <p className="flex items-baseline gap-3">
                <span className="font-display text-5xl font-extrabold tracking-tight">{proof.stat.value}</span>
                <span className="max-w-[12rem] text-left text-muted-foreground">{proof.stat.label}</span>
              </p>
            </div>
            <ul className="mt-10 grid gap-5 sm:grid-cols-3">
              {proof.cases.map((c) => (
                <li key={c.deck} className="group relative overflow-hidden rounded-[1.5rem] border border-border bg-background">
                  <img
                    src={asset(c.image)}
                    alt={c.imageAlt}
                    width={1280}
                    height={720}
                    loading="lazy"
                    className="aspect-[16/9] w-full object-cover"
                  />
                  <div className="p-5">
                    <p className="text-sm font-semibold text-muted-foreground">{c.context}</p>
                    <h3 className="mt-1 text-lg">
                      <a
                        href={deckUrl(c.deck)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="after:absolute after:inset-0 focus-visible:outline-none group-has-[:focus-visible]:underline"
                      >
                        {c.title}
                        <ArrowUpRight className="ml-1 inline size-4 text-link" aria-hidden="true" />
                        <span className="sr-only"> — ver a apresentação (nova aba)</span>
                      </a>
                    </h3>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Benefícios como resultados */}
        <Section labelledBy="p-benefits">
          <h2 id="p-benefits" className="mx-auto max-w-3xl text-center text-3xl text-balance sm:text-[2.6rem] sm:leading-[1.1]">
            {benefits.title}
          </h2>
          <ul className="mt-14 grid gap-6 md:grid-cols-2">
            {benefits.items.map((b) => (
              <li key={b.title} className={cn('flex flex-col overflow-hidden rounded-[1.75rem] p-7 sm:p-9', b.fill)}>
                <h3 className="text-2xl text-balance">{b.title}</h3>
                <p className="mt-3 text-foreground/80">{b.body}</p>
                <div className="mt-8 flex flex-1 items-end justify-center">
                  {b.image.includes('describe') ? (
                    <img
                      src={asset(b.image)}
                      alt={b.imageAlt}
                      loading="lazy"
                      className="w-full translate-y-10 rounded-[1rem] border border-border shadow-device"
                    />
                  ) : (
                    <Phone src={b.image} alt={b.imageAlt} className="w-[46%] max-w-[13rem] translate-y-14" />
                  )}
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-20 flex justify-center">
            <PrimaryCta />
          </div>
        </Section>

        {/* Objeções + CTA repetido + formulário */}
        <Section labelledBy="p-final" className="bg-paper-2">
          <div className="grid gap-12 lg:grid-cols-[5fr_7fr] lg:gap-16">
            <div className="contents lg:block">
              <div className="order-1">
                <h2 id="p-final" className="text-3xl text-balance sm:text-[2.4rem] sm:leading-[1.1]">
                  {final.title}
                </h2>
                <p className="mt-4 text-lg text-muted-foreground">{final.lead}</p>
              </div>
              <Faq items={objections.items} title={objections.title} className="order-3 lg:mt-12" />
            </div>
            <ContactForm anchorId="quero-testar" source="participe" submitLabel={cta.label} className="order-2 lg:order-none" />
          </div>
        </Section>
      </main>

      <footer className="border-t border-border py-10">
        <div className="container-page flex flex-col items-center justify-between gap-4 text-sm text-muted-foreground sm:flex-row">
          <p>Apresenta.ai · IFAL · Programação Orientada a Objetos · 2026</p>
          <Link to="/" className="font-semibold text-link underline-offset-4 hover:underline">
            Conhecer o site completo
          </Link>
        </div>
      </footer>
    </>
  )
}
