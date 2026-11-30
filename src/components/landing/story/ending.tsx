import { useEffect, useState } from 'react'
import { contact } from '@/content/landing'
import { ContactForm, Faq } from '../contact'
import { Section } from '../sections'
import { END_CAM, END_CAM_M, STEPS } from './data'
import { StillFrame, useManifests } from './scroll-story'

/** Final da história: a reunião escurecida fica parada atrás e o formulário rola por cima. */
export function StoryEnding() {
  const manifests = useManifests()
  const [mobile, setMobile] = useState(false)
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 1023px)')
    const on = () => setMobile(mq.matches)
    on()
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])
  const last = STEPS[STEPS.length - 1]
  return (
    <section id="contato" aria-labelledby="contato-title" className="relative isolate scroll-mt-[72px] bg-[#202236] dark:bg-[#0B0C1C]">
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="sticky top-[72px] h-[calc(100svh-72px)] overflow-hidden bg-[#ECE7FF] dark:bg-[#171A33]">
          <StillFrame room="empresa" m={manifests.empresa} st={last.b ?? last.a} cam={mobile ? END_CAM_M : END_CAM} mobile={mobile} className="absolute inset-0" />
          <div className="absolute inset-0 bg-[#12142A]/[0.94] dark:bg-[#0B0C1C]/[0.85]" />
        </div>
      </div>
      <div className="container-page py-20 sm:py-28">
        <div className="mx-auto max-w-[35rem]">
          <p className="font-mono text-[12px] font-semibold tracking-[0.08em] text-[#B8ACFF] uppercase">{contact.eyebrow}</p>
          <h2 id="contato-title" className="mt-3 text-[2.5rem] leading-[1.05] font-extrabold tracking-[-0.03em] text-[#F1F0FA] sm:text-[3rem]">
            Quero testar o Apresenta.ai
          </h2>
          <p className="mt-4 text-lg text-[#C9C7E0]">
            Sala de aula, palestra ou reunião: a mesma ferramenta. Estamos construindo isso com quem apresenta. Conte como você usaria e fale com a equipe. Leva um minuto.
          </p>
          <ContactForm source="site" submitLabel="Quero testar" className="mt-10" />
          <p className="mt-8 text-[#C9C7E0]">
            <a href="#faq" className="font-bold text-[#B8ACFF] underline underline-offset-4">
              Ir para as perguntas frequentes
            </a>
          </p>
        </div>
      </div>
    </section>
  )
}

export function FaqSection() {
  return (
    <Section id="faq" labelledBy="faq-title" className="scroll-mt-[72px]">
      <div className="mx-auto max-w-3xl">
        <h2 id="faq-title" className="text-3xl font-extrabold text-balance sm:text-[2.6rem] sm:leading-[1.1]">
          Perguntas frequentes
        </h2>
        <Faq className="mt-8 [&>h3]:sr-only" />
      </div>
    </Section>
  )
}
