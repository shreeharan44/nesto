'use client'

import Image from 'next/image'
import { useState } from 'react'
import { ArrowUpRight, GraduationCap, MapPin, ShoppingBag, TrainFront, Utensils, type LucideIcon } from 'lucide-react'
import { LocationMap } from '@/components/nesto/location-map'
import {
  nearbyLocations,
  propertyLocation,
  propertyName,
  type LocationId,
} from '@/components/nesto/location-data'

const categoryIcons: Record<string, LucideIcon> = {
  Transit: TrainFront,
  Landmark: MapPin,
  Shopping: ShoppingBag,
  Dining: Utensils,
  Education: GraduationCap,
}

export function Location() {
  const [selectedId, setSelectedId] = useState<LocationId>('nesto')
  const selectedLocation = nearbyLocations.find((location) => location.id === selectedId)
  const selectedName = selectedLocation?.name ?? propertyName
  const selectedCategory = selectedLocation?.category ?? 'Confirmed property location'
  const selectedCoordinates = selectedLocation?.coordinates
  const selectedMapsUrl = selectedLocation
    ? selectedCoordinates
      ? `https://www.google.com/maps/dir/?api=1&destination=${selectedCoordinates.lat}%2C${selectedCoordinates.lng}`
      : `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(selectedLocation.name + ', Chennai, India')}`
    : `https://www.google.com/maps/dir/?api=1&destination=${propertyLocation.lat}%2C${propertyLocation.lng}`

  return (
    <section className="location" id="location" aria-labelledby="location-heading">
      <div className="location-atmosphere" aria-hidden="true">
        <Image
          src="/chennai-metro.png"
          alt=""
          fill
          sizes="100vw"
          className="location-atmosphere-image"
        />
      </div>

      <div className="location-copy">
        <p className="eyebrow">FIND YOUR WAY</p>
        <h2 id="location-heading">Well connected.<br /><em>Centrally located.</em></h2>
        <p className="location-intro">Settle into Anna Nagar West, Chennai — with the neighbourhood close at hand.</p>
        <a
          className="location-directions"
          href="https://maps.app.goo.gl/qXDYJ95FN4GJRAyR9"
          target="_blank"
          rel="noopener noreferrer"
        >
          <span>Get Directions</span>
          <ArrowUpRight size={15} strokeWidth={1.8} aria-hidden="true" />
        </a>

        <ol className="location-timeline" aria-label="Nearby locations">
          {nearbyLocations.map((location) => {
            const Icon = categoryIcons[location.category]
            const isSelected = selectedId === location.id

            return (
              <li className="location-timeline-row" key={location.id}>
                <button
                  className={`location-timeline-item${isSelected ? ' is-active' : ''}`}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setSelectedId(location.id)}
                >
                  <span className="location-number">{location.number}</span>
                  <span className="location-item-icon"><Icon size={21} strokeWidth={1.7} aria-hidden="true" /></span>
                  <span className="location-item-copy">
                    <span className="location-item-name">{location.name}</span>
                    <span className="location-item-category">{location.category}</span>
                  </span>
                </button>
              </li>
            )
          })}
        </ol>
      </div>

      <LocationMap
        selectedId={selectedId}
        selectedName={selectedName}
        selectedCategory={selectedCategory}
        selectedMapsUrl={selectedMapsUrl}
        onSelect={setSelectedId}
      />
    </section>
  )
}
