'use client'

import { useEffect, useMemo } from 'react'
import { divIcon, type LatLngExpression } from 'leaflet'
import { MapContainer, Marker, Popup, TileLayer, useMap } from 'react-leaflet'
import { nearbyLocations, propertyLocation, propertyName, type LocationId } from '@/components/nesto/location-data'

type Props = {
  selectedId: LocationId
  onSelect: (id: LocationId) => void
}

function createMarkerIcon(label: string, isProperty: boolean, isSelected: boolean) {
  return divIcon({
    className: 'nesto-leaflet-icon',
    html: `<span class="nesto-map-pin${isProperty ? ' is-property' : ''}${isSelected ? ' is-selected' : ''}">${label}</span>`,
    iconSize: [isProperty ? 38 : 34, isProperty ? 38 : 34],
    iconAnchor: [isProperty ? 19 : 17, isProperty ? 19 : 17],
  })
}

function SelectedLocationView({ selectedId }: Pick<Props, 'selectedId'>) {
  const map = useMap()
  const selectedLocation = nearbyLocations.find((location) => location.id === selectedId)
  const position: LatLngExpression = selectedId === 'nesto'
    ? [propertyLocation.lat, propertyLocation.lng]
    : selectedLocation?.coordinates
      ? [selectedLocation.coordinates.lat, selectedLocation.coordinates.lng]
      : [propertyLocation.lat, propertyLocation.lng]

  useEffect(() => {
    map.flyTo(position, selectedId === 'nesto' ? 16 : 15, { duration: 0.65 })
  }, [map, position[0], position[1], selectedId])

  return null
}

export default function LeafletMapCanvas({ selectedId, onSelect }: Props) {
  const propertyIcon = useMemo(() => createMarkerIcon('N', true, selectedId === 'nesto'), [selectedId])
  const nearbyIcons = useMemo(
    () => Object.fromEntries(nearbyLocations.map((location) => [
      location.id,
      createMarkerIcon(location.number, false, selectedId === location.id),
    ])),
    [selectedId],
  )

  return (
    <MapContainer
      className="location-map-canvas"
      center={[propertyLocation.lat, propertyLocation.lng]}
      zoom={16}
      scrollWheelZoom={false}
      aria-label="OpenStreetMap showing NESTO and verified nearby locations"
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <Marker
        position={[propertyLocation.lat, propertyLocation.lng]}
        icon={propertyIcon}
        title={propertyName}
        eventHandlers={{ click: () => onSelect('nesto') }}
      >
        <Popup>{propertyName}</Popup>
      </Marker>
      {nearbyLocations.map((location) => location.coordinates && (
        <Marker
          key={location.id}
          position={[location.coordinates.lat, location.coordinates.lng]}
          icon={nearbyIcons[location.id]}
          title={location.name}
          eventHandlers={{ click: () => onSelect(location.id) }}
        >
          <Popup>
            <div className="nesto-map-popup">
              <strong>{location.id === 'academy' ? 'Aram IAS Academy' : location.name}</strong>
              {(location.id === 'food-street' || location.id === 'academy') && (
                <a
                  className="location-map-selected-link"
                  href={`https://www.google.com/maps/dir/?api=1&destination=${location.coordinates.lat}%2C${location.coordinates.lng}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open Google Maps directions to ${location.id === 'academy' ? 'Aram IAS Academy' : location.name} in a new tab`}
                >
                  Get directions
                </a>
              )}
            </div>
          </Popup>
        </Marker>
      ))}
      <SelectedLocationView selectedId={selectedId} />
    </MapContainer>
  )
}
