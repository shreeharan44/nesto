export const propertyLocation = {
  lat: 13.086112976074219,
  lng: 80.19660186767578,
} as const

export const propertyName = 'NESTO – The Signature Homestay'

export const nearbyLocations = [
  {
    id: 'metro',
    number: '01',
    name: 'Thirumangalam Metro',
    category: 'Transit',
    coordinates: { lat: 13.08528, lng: 80.20152 },
  },
  {
    id: 'mall',
    number: '02',
    name: 'VR Mall',
    category: 'Shopping',
    coordinates: { lat: 13.0795762, lng: 80.1956368 },
  },
  {
    id: 'food-street',
    number: '03',
    name: 'Kora Food Street',
    category: 'Dining',
    coordinates: { lat: 13.085273, lng: 80.206924 },
  },
  {
    id: 'academy',
    number: '04',
    name: 'Aram Academy',
    category: 'Education',
    coordinates: { lat: 13.086902, lng: 80.20128 },
  },
] as const

export type NearbyLocation = (typeof nearbyLocations)[number]
export type LocationId = NearbyLocation['id'] | 'nesto'
