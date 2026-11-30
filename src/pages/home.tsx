import { Hero, Problem, HowItWorks, Screens, Audiences, Examples, Numbers } from '@/components/landing/sections'
import { Contact } from '@/components/landing/contact'
import { Team } from '@/components/sections/team'

export function Home() {
  return (
    <>
      <Hero />
      <Problem />
      <HowItWorks />
      <Screens />
      <Audiences />
      <Examples />
      <Numbers />
      <Contact />
      <Team />
    </>
  )
}
