import {
  Hero,
  Proof,
  Problem,
  HowItWorks,
  Bento,
  AudienceFeatures,
  PresenterFeatures,
  Activities,
  Examples,
  Numbers,
} from '@/components/landing/sections'
import { Contact } from '@/components/landing/contact'
import { Team } from '@/components/sections/team'

export function Home() {
  return (
    <>
      <Hero />
      <Proof />
      <Problem />
      <HowItWorks />
      <Bento />
      <AudienceFeatures />
      <PresenterFeatures />
      <Activities />
      <Examples />
      <Numbers />
      <Contact />
      <Team />
    </>
  )
}
