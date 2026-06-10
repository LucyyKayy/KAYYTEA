import Navigation from '@/components/sections/Navigation'
import HeroSection from '@/components/sections/HeroSection'
import IntroSection from '@/components/sections/IntroSection'
import CollectionSection from '@/components/sections/CollectionSection'
import StorySection from '@/components/sections/StorySection'
import ExperienceSection from '@/components/sections/ExperienceSection'
import ManifestoSection from '@/components/sections/ManifestoSection'
import Footer from '@/components/sections/Footer'
import CustomCursor from '@/components/ui/CustomCursor'

export default function Home() {
  return (
    <>
      <CustomCursor />
      <Navigation />
      <main>
        <HeroSection />
        <IntroSection />
        <CollectionSection />
        <StorySection />
        <ExperienceSection />
        <ManifestoSection />
      </main>
      <Footer />
    </>
  )
}
