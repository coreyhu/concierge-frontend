import { reverseGeocodePosition } from '@/utils/place-utils'

export default async function LocationSubtitle({
  lat,
  lng,
}: {
  lat: number | undefined
  lng: number | undefined
}) {
  if (!lat || !lng) {
    return 'Somewhere'
  }
  const geocoding = await reverseGeocodePosition(lat, lng)
  return `${geocoding.city}, ${geocoding.state}`
}
