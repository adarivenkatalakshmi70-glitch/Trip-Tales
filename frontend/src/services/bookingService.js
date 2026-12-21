import { FALLBACK_BY_REGION, MEDIA } from '../data/mediaAssets'
import { STORAGE_KEYS } from './apiClient'
import {
  computePackageBreakdown,
  getHotelCategoryMeta,
  getRoomSharingMeta,
} from './pricingCalculator'

/**
 * NOTE ON W3 BOOKING INTEGRATION (Req 9):
 * Booking creation, history, single-booking status, and cancellation endpoints are pending
 * backend API agreement with W3. This service intentionally does NOT invent un-agreed HTTP
 * endpoints and safely stores local W4 preview drafts in localStorage until W3 endpoints finalize.
 */

function readLocalBookings() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.bookingsDb)
    const parsed = raw ? JSON.parse(raw) : null
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function saveLocalBookings(bookings) {
  try {
    localStorage.setItem(STORAGE_KEYS.bookingsDb, JSON.stringify(bookings))
  } catch {
    // Ignore storage quota issues safely
  }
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

function normalizeBooking(raw) {
  const status = normalizeStatus(raw.booking_status ?? raw.status)
  const numTravelers = Number(raw.number_of_travelers ?? raw.numTravelers ?? 1)
  const hotelCategory = raw.hotelCategory || 'standard'
  const roomSharing = raw.roomSharing || 'twin'
  const unitPrice = Number(raw.unitPrice ?? 0)
  const baseTotal = unitPrice * numTravelers
  const gstAmount = Number(raw.gstAmount ?? Math.round(baseTotal * 0.05))
  const totalAmount = Number(raw.total_amount ?? raw.totalAmount ?? baseTotal + gstAmount)

  return {
    id: String(raw.booking_id ?? raw.id),
    userId: String(raw.user_id ?? raw.userId ?? ''),
    packageId: String(raw.package_id ?? raw.packageId ?? ''),
    packageSlug: String(raw.packageSlug ?? raw.package_id ?? raw.packageId ?? ''),
    packageName: raw.package_name || raw.packageName || 'Selected Travel Package',
    destination: raw.destination || 'India',
    locationLabel: raw.locationLabel || raw.destination || 'India',
    packageImage: raw.package_image || raw.packageImage || MEDIA.udaipur || FALLBACK_BY_REGION.india,
    bookingDate: raw.booking_date || raw.bookingDate || new Date().toISOString().slice(0, 10),
    travelDate: raw.travel_date || raw.travelDate || '',
    departureCity: raw.departure_city || raw.departureCity || 'Kolkata',
    numTravelers,
    hotelCategory,
    hotelCategoryLabel: getHotelCategoryMeta(hotelCategory).label,
    roomSharing,
    roomSharingLabel: getRoomSharingMeta(roomSharing).label,
    pricingBreakdown: raw.pricingBreakdown || computePackageBreakdown({ price: unitPrice }, { hotelCategory, roomSharing, travelers: numTravelers }),
    unitPrice,
    gstAmount,
    totalAmount,
    leadName: raw.lead_name || raw.leadName || '',
    leadEmail: raw.lead_email || raw.leadEmail || '',
    leadPhone: raw.lead_phone || raw.leadPhone || '',
    specialRequests: raw.special_requests || raw.specialRequests || '',
    status,
    timelineStep: raw.timelineStep ?? getTimelineStep(status),
    isLocalPreview: true,
  }
}

export async function fetchUserBookings(userId) {
  const all = readLocalBookings()
  const filtered = userId
    ? all.filter((b) => String(b.userId) === String(userId))
    : all

  return {
    items: filtered
      .map(normalizeBooking)
      .sort((a, b) => (a.bookingDate < b.bookingDate ? 1 : -1)),
    mode: 'local-preview',
  }
}

export async function fetchBookingHistory(userId) {
  return fetchUserBookings(userId)
}

export async function fetchBookingById(bookingId) {
  const all = readLocalBookings()
  const found = all.find((item) => String(item.id) === String(bookingId))
  if (!found) {
    throw new Error('Booking reference not found in local drafts (W3 booking API pending).')
  }
  return { item: normalizeBooking(found), mode: 'local-preview' }
}

export async function createBooking(payload) {
  const selectedPkg = payload.packageObj || {
    id: payload.packageId,
    slug: payload.packageId,
    name: payload.packageName || 'Selected Travel Package',
    destination: payload.destination || 'India',
    locationLabel: payload.locationLabel || payload.destination || 'India',
    image: payload.packageImage || MEDIA.udaipur,
    price: Number(payload.unitPrice || 0),
  }

  const calc = computePackageBreakdown(selectedPkg, {
    hotelCategory: payload.hotelCategory || 'standard',
    roomSharing: payload.roomSharing || 'twin',
    travelers: Number(payload.numTravelers),
  })

  const newRecord = normalizeBooking({
    id: `TT-DRAFT-${Math.floor(1000 + Math.random() * 9000)}`,
    userId: payload.userId,
    packageId: selectedPkg.id,
    packageSlug: selectedPkg.slug,
    packageName: selectedPkg.name,
    destination: selectedPkg.destination,
    locationLabel: selectedPkg.locationLabel,
    packageImage: selectedPkg.image,
    bookingDate: new Date().toISOString().slice(0, 10),
    travelDate: payload.travelDate,
    departureCity: payload.departureCity,
    numTravelers: Number(payload.numTravelers),
    hotelCategory: payload.hotelCategory || 'standard',
    roomSharing: payload.roomSharing || 'twin',
    pricingBreakdown: calc,
    unitPrice: calc.adjustedUnitInr,
    gstAmount: calc.gstInr,
    totalAmount: calc.grandTotalInr,
    leadName: payload.leadName,
    leadEmail: payload.leadEmail,
    leadPhone: payload.leadPhone,
    specialRequests: payload.specialRequests,
    status: 'pending',
    timelineStep: 2,
    isLocalPreview: true,
  })

  const existing = readLocalBookings()
  saveLocalBookings([newRecord, ...existing])
  return { item: newRecord, mode: 'local-preview' }
}

export async function cancelBooking(bookingId) {
  const all = readLocalBookings()
  let updated = null
  const next = all.map((item) => {
    if (String(item.id) === String(bookingId)) {
      updated = { ...item, status: 'cancelled', timelineStep: 0, isLocalPreview: true }
      return updated
    }
    return item
  })
  if (!updated) throw new Error('Booking not found.')
  saveLocalBookings(next)
  return { item: normalizeBooking(updated), mode: 'local-preview' }
}
