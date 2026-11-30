import PolaroidLineCarousel, { type Slide } from '@/components/ui/polaroid-line-carousel'

const amenities: Slide[] = [
  {
    image: '/wifi-router.png',
    title: 'Free Wi-Fi',
    caption: 'Stay connected with complimentary Wi-Fi access.',
    alt: 'Illustrated blue Wi-Fi router with a glowing signal, plant and stacked books',
  },
  {
    image: '/washing-machine.png',
    title: 'Washing Area',
    caption: 'Convenient washing facilities for your everyday laundry.',
    alt: 'Illustrated front-load washing machine with folded towels and laundry detergent',
  },
  {
    image: '/ironing-station.png',
    title: 'Ironing Area',
    caption: 'Keep your everyday essentials neat and ready.',
    alt: 'Illustrated ironing board, iron and neatly folded clothes',
  },
  {
    image: '/cleaning.png',
    title: 'Housekeeping',
    caption: 'Clean and well-maintained shared spaces.',
    alt: 'Illustrated housekeeping cart with cleaning supplies, towels and floor-care tools',
  },
  {
    image: '/ac.png',
    title: 'AC Facilities',
    caption: 'Comfortable air-conditioned accommodation.',
    alt: 'Illustrated wall-mounted air conditioner with cool air flowing below',
  },
  {
    image: '/eb.png',
    title: 'EB Bill Included',
    caption: 'Electricity charges included in your monthly stay.',
    alt: 'Illustrated electricity meter and wall outlet with connected cable',
  },
  {
    image: '/locker.png',
    title: 'Personal Lockers',
    caption: 'Individual secure storage for your personal belongings.',
    alt: 'Illustrated tall personal locker with key and potted plant',
  },
  {
    image: '/cctv.png',
    title: '24 × 7 CCTV',
    caption: 'Round-the-clock CCTV surveillance in common areas.',
    alt: 'Illustrated security camera mounted on a wall',
  },
]

export function Amenities() {
  return (
    <section className="amenities section-paper" id="amenities" aria-labelledby="amenities-heading">
      <header className="section-intro">
        <p className="eyebrow eyebrow-dark">THE LITTLE THINGS THAT MATTER</p>
        <h2 id="amenities-heading">Everything you need.<br /><em>Already here.</em></h2>
        <p className="intro-note">Thoughtfully provided essentials that make everyday living more comfortable, convenient and worry-free.</p>
      </header>
      <PolaroidLineCarousel
        slides={amenities}
        height="min(650px, 76svh)"
        cardWidth={300}
        sag={40}
        swing={0.7}
        autoplay={6800}
        string="#28587B"
        background="transparent"
        ink="#03191E"
        ariaLabel="NESTO amenities. Use the left and right arrow keys to browse."
        className="amenities-carousel"
      />
    </section>
  )
}
