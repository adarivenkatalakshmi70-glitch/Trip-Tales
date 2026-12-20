import { PACKAGES_CATALOG } from '../data/packagesCatalog'
import {
  apiClient,
  extractApiErrorMessage,
  isBackendUnavailable,
  STORAGE_KEYS,
} from './apiClient'

const SEED_BOOKINGS = [
  {
    id: 'TT-2026-4812',
    userId: 'usr-demo-nirmalya',
    packageId: 'pkg-kashmir-grand',
    packageSlug: 'kashmir-srinagar-pahalgam-gulmarg',
    packageName: 'Kashmir: Srinagar, Pahalgam, Gulmarg & Sonamarg',
    destination: 'Kashmir',
    locationLabel: 'Srinagar · Pahalgam · Gulmarg · Sonamarg',
    packageImage: PACKAGES_CATALOG[0].image,
    bookingDate: '2026-11-18',
    travelDate: '2027-04-14',
    departureCity: 'Kolkata',
    numTravelers: 2,
    unitPrice: 42500,
    gstAmount: 4250,
    totalAmount: 89250,
    leadName: 'Nirmalya Raja',
    leadEmail: 'work.nirmalyaraja@gmail.com',
    leadPhone: '9932218464',
    specialRequests: 'Vegetarian meals preferred in Srinagar and Pahalgam.',
    status: 'pending',
    timelineStep: 2,
    isLocalPreview: true,
  },
  {
    id: 'TT-2026-3109',
    userId: 'usr-demo-nirmalya',
    packageId: 'pkg-udaipur-mewar',
    packageSlug: 'udaipur-mewar-palaces',
    packageName: 'Udaipur & Mewar Lakeside Retreats',
    destination: 'Rajasthan',
    locationLabel: 'Udaipur · Lake Pichola & Kumbhalgarh',
    packageImage: PACKAGES_CATALOG[0].image,
    bookingDate: '2026-08-04',
    travelDate: '2026-10-12',
    departureCity: 'Kolkata',
    numTravelers: 2,
    unitPrice: 38500,
    gstAmount: 3850,
    totalAmount: 80850,
    leadName: 'Nirmalya Raja',
    leadEmail: 'work.nirmalyaraja@gmail.com',
    leadPhone: '9932218464',
    specialRequests: 'Upper courtyard room overlooking Lake Pichola.',
    status: 'completed',
    timelineStep: 5,
    isLocalPreview: true,
  },
]

function readLocalBookings() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.bookingsDb)
    const parsed = raw ? JSON.parse(raw) : null
    if (Array.isArray(parsed)) return parsed
  } catch {
    // ignore corrupted local storage
  }
  localStorage.setItem(STORAGE_KEYS.bookingsDb, JSON.stringify(SEED_BOOKINGS))
  return SEED_BOOKINGS
}

function saveLocalBookings(bookings) {
  localStorage.setItem(STORAGE_KEYS.bookingsDb, JSON.stringify(bookings))
}

function normalizeStatus(status) {
  const value = String(status || 'pending').toLowerCase()
  if (['confirmed', 'approved', 'booked'].includes(value)) return 'confirmed'
  if (['completed', 'finished'].includes(value)) return 'completed'
  if (['cancelled', 'canceled'].includes(value)) return 'cancelled'
  return 'pending'
}

function getTimelineStep(status) {
  switch (status) {
    case 'confirmed':
      return 3
    case 'completed':
      return 5
    case 'cancelled':
      return 0
    default:
      return 2
  }
}

function normalizeBooking(raw, defaultLocal = false) {
  const pkg =
    PACKAGES_CATALOG.find(
      (item) =>
        String(item.id) === String(raw.package_id ?? raw.packageId ?? raw.package) ||
        item.slug === raw.packageSlug,
    ) || PACKAGES_CATALOG[0]

  const status = normalizeStatus(raw.booking_status ?? raw.status)
  const numTravelers = Number(raw.number_of_travelers ?? raw.numTravelers ?? 1)
  const unitPrice = Number(raw.unitPrice ?? pkg.price ?? 0)
  const baseTotal = unitPrice * numTravelers
  const gstAmount = Number(raw.gstAmount ?? Math.round(baseTotal * 0.05))
  const totalAmount = Number(raw.total_amount ?? raw.totalAmount ?? baseTotal + gstAmount)

  return {
    id: String(raw.booking_id ?? raw.id),
    userId: String(raw.user_id ?? raw.userId ?? ''),
    packageId: String(raw.package_id ?? raw.packageId ?? pkg.id),
    packageSlug: raw.packageSlug || pkg.slug,
    packageName: raw.package_name || raw.packageName || pkg.name,
    destination: raw.destination || pkg.destination,
    locationLabel: raw.locationLabel || pkg.locationLabel,
    packageImage: raw.package_image || raw.packageImage || pkg.image,
    bookingDate: raw.booking_date || raw.bookingDate || new Date().toISOString().slice(0, 10),
    travelDate: raw.travel_date || raw.travelDate || '',
    departureCity: raw.departure_city || raw.departureCity || 'Kolkata',
    numTravelers,
    unitPrice,
    gstAmount,
    totalAmount,
    leadName: raw.lead_name || raw.leadName || 'Nirmalya Raja',
    leadEmail: raw.lead_email || raw.leadEmail || 'work.nirmalyaraja@gmail.com',
    leadPhone: raw.lead_phone || raw.leadPhone || '9932218464',
    specialRequests: raw.special_requests || raw.specialRequests || '',
    status,
    timelineStep: raw.timelineStep ?? getTimelineStep(status),
    isLocalPreview: Boolean(raw.isLocalPreview ?? defaultLocal),
  }
}

export async function fetchUserBookings(userId) {
  try {
    const response = await apiClient.get('/bookings/')
    const list = Array.isArray(response.data) ? response.data : response.data?.results || []
    return { items: list.map((b) => normalizeBooking(b, false)), mode: 'api' }
  } catch (error) {
    if (!isBackendUnavailable(error)) {
      throw new Error(extractApiErrorMessage(error, 'Failed to load your bookings.'), {
        cause: error,
      })
    }
    const all = readLocalBookings()
    const filtered = userId
      ? all.filter((b) => String(b.userId) === String(userId))
      : all
    return {
      items: filtered
        .map((b) => normalizeBooking(b, true))
        .sort((a, b) => (a.bookingDate < b.bookingDate ? 1 : -1)),
      mode: 'local-preview',
    }
  }
}

export async function fetchBookingHistory(userId) {
  try {
    const response = await apiClient.get('/bookings/history/')
    const list = Array.isArray(response.data) ? response.data : response.data?.results || []
    return { items: list.map((b) => normalizeBooking(b, false)), mode: 'api' }
  } catch (error) {
    if (!isBackendUnavailable(error)) {
      throw new Error(extractApiErrorMessage(error, 'Failed to load booking history.'), {
        cause: error,
      })
    }
    const { items } = await fetchUserBookings(userId)
    return { items, mode: 'local-preview' }
  }
}

export async function fetchBookingById(bookingId) {
  try {
    const response = await apiClient.get(`/bookings/${bookingId}/`)
    return { item: normalizeBooking(response.data, false), mode: 'api' }
  } catch (error) {
    if (!isBackendUnavailable(error)) {
      throw new Error(extractApiErrorMessage(error, 'Unable to load booking status.'), {
        cause: error,
      })
    }
    const all = readLocalBookings()
    const found = all.find((item) => String(item.id) === String(bookingId))
    if (!found) {
      throw new Error('Booking reference not found.', { cause: error })
    }
    return { item: normalizeBooking(found, true), mode: 'local-preview' }
  }
}

export async function createBooking(payload) {
  try {
    const response = await apiClient.post('/bookings/', {
      package_id: payload.packageId,
      travel_date: payload.travelDate,
      number_of_travelers: payload.numTravelers,
      departure_city: payload.departureCity,
      lead_name: payload.leadName,
      lead_email: payload.leadEmail,
      lead_phone: payload.leadPhone,
      special_requests: payload.specialRequests,
      total_amount: payload.totalAmount,
    })
    return { item: normalizeBooking(response.data, false), mode: 'api' }
  } catch (error) {
    if (!isBackendUnavailable(error)) {
      throw new Error(extractApiErrorMessage(error, 'Booking submission failed.'), {
        cause: error,
      })
    }
    const pkg = PACKAGES_CATALOG.find((item) => String(item.id) === String(payload.packageId))
    if (!pkg) throw new Error('Selected package is no longer available.', { cause: error })

    const base = pkg.price * Number(payload.numTravelers)
    const gstAmount = Math.round(base * 0.05)
    const newRecord = normalizeBooking(
      {
        id: `TT-DEMO-${Math.floor(1000 + Math.random() * 9000)}`,
        userId: payload.userId,
        packageId: pkg.id,
        packageSlug: pkg.slug,
        packageName: pkg.name,
        destination: pkg.destination,
        locationLabel: pkg.locationLabel,
        packageImage: pkg.image,
        bookingDate: new Date().toISOString().slice(0, 10),
        travelDate: payload.travelDate,
        departureCity: payload.departureCity,
        numTravelers: Number(payload.numTravelers),
        unitPrice: pkg.price,
        gstAmount,
        totalAmount: base + gstAmount,
        leadName: payload.leadName,
        leadEmail: payload.leadEmail,
        leadPhone: payload.leadPhone,
        specialRequests: payload.specialRequests,
        status: 'pending',
        timelineStep: 2,
        isLocalPreview: true,
      },
      true,
    )

    const existing = readLocalBookings()
    saveLocalBookings([newRecord, ...existing])
    return { item: newRecord, mode: 'local-preview' }
  }
}

export async function cancelBooking(bookingId) {
  try {
    const response = await apiClient.patch(`/bookings/${bookingId}/cancel/`, {
      booking_status: 'cancelled',
    })
    return { item: normalizeBooking(response.data, false), mode: 'api' }
  } catch (error) {
    if (!isBackendUnavailable(error)) {
      throw new Error(extractApiErrorMessage(error, 'Unable to cancel booking.'), {
        cause: error,
      })
    }
    const all = readLocalBookings()
    let updated = null
    const next = all.map((item) => {
      if (String(item.id) === String(bookingId)) {
        updated = { ...item, status: 'cancelled', timelineStep: 0, isLocalPreview: true }
        return updated
      }
      return item
    })
    if (!updated) throw new Error('Booking not found.', { cause: error })
    saveLocalBookings(next)
    return { item: normalizeBooking(updated, true), mode: 'local-preview' }
  }
}
