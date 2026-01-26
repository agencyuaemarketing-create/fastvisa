import type { Metadata } from 'next'
import Hero from '@/components/Hero'
import Services from '@/components/Services'
import WhyChooseUs from '@/components/WhyChooseUs'
import LocationPreview from '@/components/LocationPreview'
import CTASection from '@/components/CTASection'
import DocumentsPage from '@/components/documetns'

export const metadata: Metadata = {
  title: 'Home - Fast & Trusted Visa Consultancy in Dubai',
  description: 'Fast Visa Consultant is your trusted partner for professional visa and immigration services in Dubai, UAE. Get expert guidance with fast processing and complete support.',
  keywords: [
    'visa consultant Dubai',
    'fast visa services UAE',
    'Dubai visa consultancy',
    'immigration consultant Dubai',
    'visa processing Dubai',
  ],
}

export default function Home() {
  return (
    <>
      <Hero />
      <Services />
      <DocumentsPage/>
      <WhyChooseUs />
      <LocationPreview />
      <CTASection />
    </>
  )
}
