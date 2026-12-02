import dynamic from 'next/dynamic'
import Navbar from '@/components/layout/Navbar'
import ViewportLayout from '@/components/layout/ViewportLayout'
import Footer from '@/components/layout/Footer'
import Hero from '@/components/sections/Hero'
import WhatsAppButton from '@/components/ui/WhatsAppButton'

// Lazy load below-fold sections for performance
const CinematicGlass = dynamic(() => import('@/components/sections/CinematicGlass'))
const About = dynamic(() => import('@/components/sections/About'))
const Services = dynamic(() => import('@/components/sections/Services'))
const WhyMedrix = dynamic(() => import('@/components/sections/WhyMedrix'))
const Works = dynamic(() => import('@/components/sections/Works'))
const Clients = dynamic(() => import('@/components/sections/Clients'))
const Process = dynamic(() => import('@/components/sections/Process'))
const FinalCTA = dynamic(() => import('@/components/sections/FinalCTA'))
const ClosingCTA = dynamic(() => import('@/components/sections/ClosingCTA'))

export default function Home() {
  return (
    <>
      <Navbar />
      <ViewportLayout />
      <main>
        <Hero />
        <CinematicGlass />
        <About />
        <Services />
        <FinalCTA />
        <WhyMedrix />
        <Works />
        <Clients />
        <Process />
        <ClosingCTA />
      </main>
      <Footer />
      <WhatsAppButton floating />
    </>
  )
}
