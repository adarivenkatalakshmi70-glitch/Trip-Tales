import { FALLBACK_BY_REGION } from '../data/mediaAssets'
import { getTodayIsoDate } from '../utils/formatters'
import { apiClient, toApiError } from './apiClient'
import { getStoredSession } from './authService'
import { catalogExtras } from './packageService'

const TIMELINE_STEP = { pending: 2, confirmed: 3, completed: 5, cancelled: 0 }

function normalizeBooking(raw) {
  const extras = catalogExtras(raw.package_name)
  // The database stores pending, confirmed or cancelled. A confirmed trip whose
  // date has passed is shown as completed.
  const status =
    raw.status === 'confirmed' && raw.travel_date < getTodayIsoDate() ? 'completed' : raw.status

  return {
    id: String(raw.booking_id),
    email: raw.traveler_email,
    packageId: String(raw.package_id),
    packageSlug: extras?.slug || String(raw.package_id),
    packageName: raw.package_name,
    destination: raw.destination,
    locationLabel: extras?.locationLabel || raw.destination,
    packageImage: extras?.image || FALLBACK_BY_REGION.india,
    bookingDate: raw.created_at.slice(0, 10),
    travelDate: raw.travel_date || '',
    numTravelers: raw.travelers_count,
    totalAmount: raw.total_price,
    unitPrice: raw.total_price / raw.travelers_count,
    leadName: raw.traveler_name,
    status,
    canCancel: (status === 'pending' || status === 'confirmed') && raw.travel_date > getTodayIsoDate(),
    timelineStep: TIMELINE_STEP[status],
  }
}

/** The signed-in person's own bookings (the API sends an admin everyone's). */
export async function fetchUserBookings() {
  try {
    const response = await apiClient.get('/api/bookings')
    const email = getStoredSession()?.user?.email
    const items = response.data.data.bookings
      .filter((booking) => booking.traveler_email === email)
      .map(normalizeBooking)
    return { items }
  } catch (error) {
    throw toApiError(error, 'Failed to load your bookings.')
  }
}

export const fetchBookingHistory = fetchUserBookings

async function oneBooking(request, fallback) {
  try {
    const response = await request
    return { item: normalizeBooking(response.data.data.booking) }
  } catch (error) {
    throw toApiError(error, fallback)
  }
}

export function fetchBookingById(bookingId) {
  return oneBooking(apiClient.get(`/api/bookings/${bookingId}`), 'Unable to load booking status.')
}

export function createBooking({ packageId, travelDate, numTravelers }) {
  return oneBooking(
    apiClient.post('/api/bookings', {
      package_id: Number(packageId),
      travel_date: travelDate,
      travelers_count: numTravelers,
    }),
    'Booking submission failed.',
  )
}

export function cancelBooking(bookingId) {
  return oneBooking(apiClient.patch(`/api/bookings/${bookingId}/cancel`), 'Unable to cancel booking.')
}
