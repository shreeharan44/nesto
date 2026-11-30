'use client'

import dynamic from 'next/dynamic'
import { ExternalLink, MapPinned } from 'lucide-react'
import { nearbyLocations, propertyLocation, propertyName, type LocationId } from '@/components/nesto/location-data'

const LeafletMap = dynamic(() => import('./leaflet-map-canvas'), {
  ssr: false,
  loading: () => <div className="location-map-loading" role="status">Loading neighbourhood map…</div>,
})

type LocationMapProps = {
  selectedId: LocationId
  selectedName: string
  selectedCategory: string
  selectedMapsUrl: string
  onSelect: (id: LocationId) => void
}

export function LocationMap({
  selectedId,
  selectedName,
  selectedCategory,
  selectedMapsUrl,
  onSelect,
}: LocationMapProps) {
  const resolvedCount = nearbyLocations.filter((location) => location.coordinates).length

  return (
    <div className="location-map-column">
      <div className="location-map-frame">
        <LeafletMap selectedId={selectedId} onSelect={onSelect} />
        <div className="location-map-selected" aria-live="polite">
          <div className="location-map-selected-copy">
            <span className="location-map-selected-name">{selectedName}</span>
            <span className="location-map-selected-category">
              {selectedId !== 'nesto' && !nearbyLocations.find((location) => location.id === selectedId)?.coordinates
                ? 'Location pin not verified'
                : selectedCategory}
            </span>
          </div>
          <a className="location-map-selected-link" href={selectedMapsUrl} target="_blank" rel="noreferrer" aria-label={`Get Google Maps directions to ${selectedName}`}>
            <span>Get directions</span>
            <ExternalLink size={15} aria-hidden="true" />
          </a>
        </div>
      </div>
      <p className="location-map-footnote" aria-live="polite">
        <MapPinned size={13} aria-hidden="true" /> {propertyName} is pinned at its confirmed coordinates. {resolvedCount} of {nearbyLocations.length} nearby locations have verified map pins. Map data © OpenStreetMap contributors.
      </p>
    </div>
  )
}
