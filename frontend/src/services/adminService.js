import { apiClient, toApiError } from './apiClient'

function normalizePackage(pkg) {
  return { ...pkg, is_active: true }
}

function toBody(payload) {
  return {
    title: payload.title.trim(),
    destination: payload.destination.trim(),
    duration_days: Number(payload.duration_days),
    price: Number(payload.price),
    description: payload.description.trim(),
  }
}

// The API sends pending, confirmed or cancelled; the tables show a capital.
function normalizeBooking(booking) {
  return {
    ...booking,
    package_title: booking.package_name,
    status: booking.status.charAt(0).toUpperCase() + booking.status.slice(1),
  }
}

/**
 * Fetch all active tour packages (GET /api/packages).
 */
export async function fetchAdminPackages() {
  try {
    const response = await apiClient.get('/api/packages')
    return { items: response.data.data.packages.map(normalizePackage) }
  } catch (error) {
    throw toApiError(error, 'Unable to load tour packages.')
  }
}

/**
 * Create a new tour package (POST /api/packages).
 */
export async function createAdminPackage(payload) {
  try {
    const response = await apiClient.post('/api/packages', toBody(payload))
    return { item: normalizePackage(response.data.data.package) }
  } catch (error) {
    throw toApiError(error, 'Failed to create package.')
  }
}

/**
 * Update an existing tour package (PUT /api/packages/{id}).
 */
export async function updateAdminPackage(packageId, payload) {
  try {
    const response = await apiClient.put(`/api/packages/${packageId}`, toBody(payload))
    return { item: normalizePackage(response.data.data.package) }
  } catch (error) {
    throw toApiError(error, 'Failed to update package.')
  }
}

/**
 * Soft-delete a tour package (DELETE /api/packages/{id}).
 */
export async function deleteAdminPackage(packageId) {
  try {
    await apiClient.delete(`/api/packages/${packageId}`)
  } catch (error) {
    throw toApiError(error, 'Failed to delete package.')
  }
}

/**
 * Fetch all customer bookings for Admin oversight (GET /api/bookings).
 */
export async function fetchAllBookings() {
  try {
    const response = await apiClient.get('/api/bookings')
    return { items: response.data.data.bookings.map(normalizeBooking) }
  } catch (error) {
    throw toApiError(error, 'Unable to load bookings.')
  }
}

/**
 * Update a booking's status (PATCH /api/bookings/{id}/status).
 */
export async function updateBookingStatus(bookingId, status) {
  try {
    const response = await apiClient.patch(`/api/bookings/${bookingId}/status`, {
      status: status.toLowerCase(),
    })
    return { item: normalizeBooking(response.data.data.booking) }
  } catch (error) {
    throw toApiError(error, 'Unable to update booking status.')
  }
}
