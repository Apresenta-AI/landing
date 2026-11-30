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
import { HeroB, HeroC } from '@/components/landing/variants/hero'
import { HeroD } from '@/components/landing/variants/hero-d'
import { HeroE, HeroF } from '@/components/landing/variants/hero-ef'
import { HeroG } from '@/components/landing/variants/hero-g'
import { FeaturesB, FeaturesC } from '@/components/landing/variants/features'
import { AudiencesB } from '@/components/landing/variants/audiences'
import { ScrollStory } from '@/components/landing/story/scroll-story'
import { FaqSection, StoryEnding } from '@/components/landing/story/ending'
import { CosmosHome } from '@/components/cosmos/page'
import { HomeLabToolbar, useHomeVariants } from '@/lab/home-lab'

const HEROES = { a: Hero, b: HeroB, c: HeroC, d: HeroD, e: HeroE, f: HeroF, g: HeroG }
const FEATURES = { a: AudienceFeatures, b: FeaturesB, c: FeaturesC }

export function Home() {
  const v = useHomeVariants()
  const HeroV = HEROES[v.hero as keyof typeof HEROES] ?? Hero
  const FeaturesV = FEATURES[v.features as keyof typeof FEATURES] ?? AudienceFeatures
  if (v.page === 'cosmos')
    return (
      <>
        <CosmosHome />
        <div className="cosmos">
          <Team />
        </div>
        <HomeLabToolbar />
      </>
    )
  if (v.page === 'story')
    return (
      <>
        <ScrollStory />
        <StoryEnding />
        <Examples />
        <FaqSection />
        <Team />
        <HomeLabToolbar />
      </>
    )
  return (
    <>
      <HeroV />
      <Proof />
      <Problem />
      <HowItWorks />
      <Bento />
      <FeaturesV />
      <PresenterFeatures />
      {v.audiences === 'b' && <AudiencesB />}
      <Activities />
      <Examples />
      <Numbers />
      <Contact />
      <Team />
      <HomeLabToolbar />
    </>
  )
}
