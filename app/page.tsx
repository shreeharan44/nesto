import { Navbar } from '@/components/nesto/navbar'
import { Hero } from '@/components/nesto/hero'
import { Amenities } from '@/components/nesto/amenities'
import { Accommodation } from '@/components/nesto/accommodation'
import { Lifestyle } from '@/components/nesto/lifestyle'
import { Location } from '@/components/nesto/location'
import { Enquiry } from '@/components/nesto/enquiry'
import { Footer } from '@/components/nesto/footer'
import { Reveal } from '@/components/nesto/reveal'

export default function Page() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Reveal><Amenities /></Reveal>
      <Reveal><Accommodation /></Reveal>
      <Reveal><Lifestyle /></Reveal>
      <Reveal><Location /></Reveal>
      <Reveal><Enquiry /></Reveal>
      <Footer />
    </main>
  )
}
