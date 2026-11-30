import { ArrowUpRight } from 'lucide-react'
import { AccommodationGallery } from '@/components/nesto/accommodation-gallery'

export function Accommodation() {
  return (
    <section className="rooms-showcase" id="rooms" aria-labelledby="rooms-heading">
      <div className="rooms-showcase-inner">
        <AccommodationGallery />
        <div className="rooms-showcase-copy">
          <svg className="rooms-showcase-art" viewBox="0 0 260 280" fill="none" aria-hidden="true">
            <g stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.4">
              <path d="M34 24v230M226 24v230M35 122h190M35 224h190M35 80h190" />
              <path d="M43 72c16-20 40-20 56 0M145 114c14-18 38-18 54 0M43 216c16-20 40-20 56 0M145 216c14-18 38-18 54 0" />
              <path d="M62 122v102M194 122v102M62 122h132M62 224h132M80 122v102" />
            </g>
          </svg>
          <div className="rooms-showcase-content">
            <p className="rooms-showcase-eyebrow">REST EASY</p>
            <h2 id="rooms-heading">Comfortable<br /><em>bunk rooms.</em></h2>
            <p className="rooms-showcase-description">Well-designed shared spaces with comfortable bunk beds, personal lockers and a calm environment.</p>
            <a className="rooms-showcase-link" href="#rooms-gallery">View Rooms <ArrowUpRight size={17} aria-hidden="true" /></a>
          </div>
        </div>
      </div>
    </section>
  )
}
