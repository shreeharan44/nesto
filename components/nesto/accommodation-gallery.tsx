'use client'

import Image from 'next/image'
import { useEffect, useState, type KeyboardEvent } from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import { ArrowLeft, ArrowRight } from 'lucide-react'

const gallerySlides = [
  {
    src: '/pg-room-1.png',
    caption: 'NESTO HALL',
    alt: 'NESTO hall with blue bunk beds, large windows, and a storage cabinet',
  },
  {
    src: '/pg-room-2.png',
    caption: '4 SHARING',
    alt: 'Four-sharing PG room with blue and orange bunk beds beneath two windows',
  },
  {
    src: '/pg-room-3.png',
    caption: '5 SHARING',
    alt: 'Five-sharing room interior with bunk beds and individual beds',
  },
  {
    src: '/pg-room-4.png',
    caption: '3 SHARING',
    alt: 'Three-sharing bedroom with individual beds arranged along the walls',
  },
]

export function AccommodationGallery() {
  const [viewportRef, emblaApi] = useEmblaCarousel({
    align: 'center',
    containScroll: false,
    loop: false,
  })
  const [selectedIndex, setSelectedIndex] = useState(0)

  useEffect(() => {
    if (!emblaApi) return

    const updateSelectedIndex = () => setSelectedIndex(emblaApi.selectedScrollSnap())
    updateSelectedIndex()
    emblaApi.on('select', updateSelectedIndex).on('reInit', updateSelectedIndex)

    return () => {
      emblaApi.off('select', updateSelectedIndex)
      emblaApi.off('reInit', updateSelectedIndex)
    }
  }, [emblaApi])

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === 'ArrowLeft') {
      event.preventDefault()
      emblaApi?.scrollPrev()
    } else if (event.key === 'ArrowRight') {
      event.preventDefault()
      emblaApi?.scrollNext()
    }
  }

  return (
    <div className="accommodation-gallery" id="rooms-gallery">
      <div
        className="accommodation-gallery-viewport"
        ref={viewportRef}
        role="region"
        aria-roledescription="carousel"
        aria-label="NESTO accommodation photos"
        tabIndex={0}
        onKeyDown={handleKeyDown}
      >
        <div className="accommodation-gallery-track">
          {gallerySlides.map((slide, index) => (
            <div
              className="accommodation-gallery-slide"
              key={slide.src}
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${gallerySlides.length}`}
            >
              <div className="accommodation-gallery-image-frame">
                <Image
                  src={slide.src}
                  alt={slide.alt}
                  fill
                  priority={index === 0}
                  sizes="(max-width: 680px) 82vw, (max-width: 1200px) 42vw, 500px"
                  className="accommodation-gallery-image"
                  draggable={false}
                />
              </div>
              <p className="accommodation-gallery-caption">{slide.caption}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="accommodation-gallery-controls">
        <button
          className="accommodation-gallery-arrow"
          type="button"
          aria-label="Previous photo"
          onClick={() => emblaApi?.scrollPrev()}
          disabled={!emblaApi?.canScrollPrev()}
        >
          <ArrowLeft aria-hidden="true" size={18} strokeWidth={1.7} />
        </button>
        <div className="accommodation-gallery-dots" role="group" aria-label="Choose a room photo">
          {gallerySlides.map((slide, index) => (
            <button
              className={`accommodation-gallery-dot${index === selectedIndex ? ' is-active' : ''}`}
              key={slide.src}
              type="button"
              aria-label={`Go to photo ${index + 1}`}
              aria-current={index === selectedIndex ? 'true' : undefined}
              onClick={() => emblaApi?.scrollTo(index)}
            />
          ))}
        </div>
        <button
          className="accommodation-gallery-arrow"
          type="button"
          aria-label="Next photo"
          onClick={() => emblaApi?.scrollNext()}
          disabled={!emblaApi?.canScrollNext()}
        >
          <ArrowRight aria-hidden="true" size={18} strokeWidth={1.7} />
        </button>
        <span className="accommodation-gallery-count" aria-hidden="true">
          {String(selectedIndex + 1).padStart(2, '0')} / {String(gallerySlides.length).padStart(2, '0')}
        </span>
        <span className="sr-only" aria-live="polite">
          Photo {selectedIndex + 1} of {gallerySlides.length}
        </span>
      </div>
    </div>
  )
}
