import {
  apiClient,
  extractApiErrorMessage,
  extractApiFieldErrors,
  isBackendUnavailable,
  STORAGE_KEYS,
} from './apiClient'

const SEED_PACKAGES = [
  {
    package_id: 1,
    title: 'Munnar Hills & Alleppey Backwaters',
    destination: 'Munnar & Alleppey, Kerala',
    duration_days: 5,
    price: 24500,
    description:
      'Mist-covered tea plantations, Eravikulam viewpoints, and a private kettuvallam houseboat cruise through tranquil backwaters.',
    is_active: true,
    created_at: '2026-12-10T09:00:00Z',
  },
  {
    package_id: 2,
    title: 'Meghalaya Living Root Trails',
    destination: 'Shillong & Cherrapunji, Meghalaya',
    duration_days: 6,
    price: 31000,
    description:
      'Trek across double-decker living root bridges in Nongriat, kayak on the crystal-clear Umngot River at Dawki, and explore limestone caves.',
    is_active: true,
    created_at: '2026-12-11T11:30:00Z',
  },
  {
    package_id: 3,
    title: 'Royal Thar & Golden Fort',
    destination: 'Jaipur & Jaisalmer, Rajasthan',
    duration_days: 6,
    price: 28900,
    description:
      'Heritage haveli stays, Amber Fort architecture walks, and an evening camel safari beneath the Thar desert stars.',
    is_active: true,
    created_at: '2026-12-12T14:15:00Z',
  },
  {
    package_id: 4,
    title: 'Kashmir Dal Shikara & Meadows',
    destination: 'Srinagar, Pahalgam & Gulmarg',
    duration_days: 5,
    price: 34500,
    description:
      'Cedar-lined valleys, morning shikara rides across Dal Lake, and the Gondola ascent above Gulmarg snowfields.',
    is_active: true,
    created_at: '2026-12-14T08:45:00Z',
  },
  {
    package_id: 5,
    title: 'Ladakh High Passes Expedition',
    destination: 'Leh, Nubra & Pangong, Ladakh',
    duration_days: 7,
    price: 42000,
    description:
      'Cross Khardung La into Nubra Valley dunes, visit ancient Thiksey Monastery, and camp beside Pangong Tso.',
    is_active: true,
    created_at: '2026-12-15T16:20:00Z',
  },
]

const SEED_BOOKINGS = [
  {
    booking_id: 101,
    package_id: 1,
    package_title: 'Munnar Hills & Alleppey Backwaters',
    traveler_name: 'Asha Rao',
    traveler_email: 'asha@example.com',
    travel_date: '2027-01-20',
    travelers_count: 2,
    total_price: 49000,
    status: 'Pending',
    created_at: '2026-12-16T10:30:00Z',
  },
  {
    booking_id: 102,
    package_id: 3,
    package_title: 'Royal Thar & Golden Fort',
    traveler_name: 'Rohan Verma',
    traveler_email: 'rohan.verma@example.com',
    travel_date: '2027-02-05',
    travelers_count: 4,
    total_price: 115600,
    status: 'Confirmed',
    created_at: '2026-12-15T14:10:00Z',
  },
  {
    booking_id: 103,
    package_id: 2,
    package_title: 'Meghalaya Living Root Trails',
    traveler_name: 'Meera Nair',
    traveler_email: 'meera.nair@example.com',
    travel_date: '2027-01-12',
    travelers_count: 3,
    total_price: 93000,
    status: 'Pending',
    created_at: '2026-12-17T08:20:00Z',
  },
  {
    booking_id: 104,
    package_id: 4,
    package_title: 'Kashmir Dal Shikara & Meadows',
    traveler_name: 'Kabir Sen',
    traveler_email: 'kabir.sen@example.com',
    travel_date: '2027-03-01',
    travelers_count: 2,
    total_price: 69000,
    status: 'Cancelled',
    created_at: '2026-12-14T19:05:00Z',
  },
]

function readLocalPackages() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.packagesDb)
    const parsed = raw ? JSON.parse(raw) : null
    if (Array.isArray(parsed) && parsed.length > 0) return parsed
  } catch {
    // ignore corrupted local storage
  }
  localStorage.setItem(STORAGE_KEYS.packagesDb, JSON.stringify(SEED_PACKAGES))
  return SEED_PACKAGES
}

function saveLocalPackages(packages) {
  localStorage.setItem(STORAGE_KEYS.packagesDb, JSON.stringify(packages))
}

function readLocalBookings() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.bookingsDb)
    const parsed = raw ? JSON.parse(raw) : null
    if (Array.isArray(parsed) && parsed.length > 0) return parsed
  } catch {
    // ignore corrupted local storage
  }
  localStorage.setItem(STORAGE_KEYS.bookingsDb, JSON.stringify(SEED_BOOKINGS))
  return SEED_BOOKINGS
}

function saveLocalBookings(bookings) {
  localStorage.setItem(STORAGE_KEYS.bookingsDb, JSON.stringify(bookings))
}

function normalizePackage(pkg) {
  return {
    package_id: pkg.package_id ?? pkg.id,
    title: pkg.title || pkg.package_name || '',
    destination: pkg.destination || '',
    duration_days: Number(pkg.duration_days ?? 1),
    price: Number(pkg.price ?? 0),
    description: pkg.description || '',
    is_active: pkg.is_active ?? pkg.active_status ?? true,
    created_at: pkg.created_at || new Date().toISOString(),
  }
}

function normalizeBookingStatus(status) {
  const s = String(status || 'Pending').toLowerCase()
  if (s === 'confirmed') return 'Confirmed'
  if (s === 'cancelled') return 'Cancelled'
  return 'Pending'
}

function normalizeBooking(booking) {
  return {
    booking_id: booking.booking_id ?? booking.id,
    package_id: booking.package_id,
    package_title: booking.package_title || booking.package_name || 'Tour Package',
    traveler_name: booking.traveler_name || booking.user_name || booking.lead_name || 'Traveler',
    traveler_email: booking.traveler_email || booking.user_email || '',
    travel_date: booking.travel_date || '',
    travelers_count: Number(booking.travelers_count ?? booking.number_of_travelers ?? 1),
    total_price: Number(booking.total_price ?? booking.total_amount ?? 0),
    status: normalizeBookingStatus(booking.status || booking.booking_status),
    created_at: booking.created_at || new Date().toISOString(),
  }
}

function buildServiceError(error, fallback) {
  const err = new Error(extractApiErrorMessage(error, fallback), { cause: error })
  err.fieldErrors = extractApiFieldErrors(error)
  err.status = error?.response?.status
  return err
}

/**
 * Fetch all active tour packages (GET /api/packages).
 */
export async function fetchAdminPackages() {
  try {
    const response = await apiClient.get('/packages')
    const rawList =
      response.data?.data?.packages ||
      response.data?.results ||
      (Array.isArray(response.data) ? response.data : [])
    return {
      items: rawList.map(normalizePackage),
      mode: 'api',
    }
  } catch (error) {
    if (!isBackendUnavailable(error)) {
      throw buildServiceError(error, 'Unable to load tour packages.')
    }
    const items = readLocalPackages()
      .filter((p) => p.is_active !== false)
      .map(normalizePackage)
      .sort((a, b) => (a.created_at < b.created_at ? 1 : -1))
    return { items, mode: 'local-preview' }
  }
}

/**
 * Create a new tour package (POST /api/packages).
 */
export async function createAdminPackage(payload) {
  const body = {
    title: payload.title.trim(),
    destination: payload.destination.trim(),
    duration_days: Number(payload.duration_days),
    price: Number(payload.price),
    description: payload.description.trim(),
  }

  try {
    const response = await apiClient.post('/packages', body)
    const rawPkg = response.data?.data?.package || response.data
    return { item: normalizePackage(rawPkg), mode: 'api' }
  } catch (error) {
    if (!isBackendUnavailable(error)) {
      throw buildServiceError(error, 'Failed to create package.')
    }
    const existing = readLocalPackages()
    const nextId =
      existing.reduce((max, p) => Math.max(max, Number(p.package_id) || 0), 0) + 1
    const created = normalizePackage({
      ...body,
      package_id: nextId,
      is_active: true,
      created_at: new Date().toISOString(),
    })
    saveLocalPackages([created, ...existing])
    return { item: created, mode: 'local-preview' }
  }
}

/**
 * Update an existing tour package (PUT /api/packages/{id}).
 */
export async function updateAdminPackage(packageId, payload) {
  const body = {
    title: payload.title.trim(),
    destination: payload.destination.trim(),
    duration_days: Number(payload.duration_days),
    price: Number(payload.price),
    description: payload.description.trim(),
  }

  try {
    const response = await apiClient.put(`/packages/${packageId}`, body)
    const rawPkg = response.data?.data?.package || response.data
    return { item: normalizePackage(rawPkg), mode: 'api' }
  } catch (error) {
    if (!isBackendUnavailable(error)) {
      throw buildServiceError(error, 'Failed to update package.')
    }
    const existing = readLocalPackages()
    let updatedItem = null
    const next = existing.map((pkg) => {
      if (String(pkg.package_id) === String(packageId)) {
        updatedItem = normalizePackage({ ...pkg, ...body })
        return updatedItem
      }
      return pkg
    })
    if (!updatedItem) throw new Error('Package not found.')
    saveLocalPackages(next)
    return { item: updatedItem, mode: 'local-preview' }
  }
}

/**
 * Soft-delete a tour package (DELETE /api/packages/{id}).
 */
export async function deleteAdminPackage(packageId) {
  try {
    await apiClient.delete(`/packages/${packageId}`)
    return { mode: 'api' }
  } catch (error) {
    if (!isBackendUnavailable(error)) {
      throw buildServiceError(error, 'Failed to delete package.')
    }
    const existing = readLocalPackages()
    const exists = existing.some((pkg) => String(pkg.package_id) === String(packageId))
    if (!exists) throw new Error('Package not found.')
    const next = existing.map((pkg) =>
      String(pkg.package_id) === String(packageId)
        ? { ...pkg, is_active: false }
        : pkg,
    )
    saveLocalPackages(next)
    return { mode: 'local-preview' }
  }
}

/**
 * Fetch all customer bookings for Admin oversight (GET /api/bookings).
 */
export async function fetchAllBookings() {
  try {
    const response = await apiClient.get('/bookings')
    const rawList =
      response.data?.data?.bookings ||
      response.data?.results ||
      (Array.isArray(response.data) ? response.data : [])
    return {
      items: rawList.map(normalizeBooking),
      mode: 'api',
    }
  } catch (error) {
    if (!isBackendUnavailable(error)) {
      throw buildServiceError(error, 'Unable to load bookings.')
    }
    const items = readLocalBookings()
      .map(normalizeBooking)
      .sort((a, b) => (a.travel_date < b.travel_date ? 1 : -1))
    return { items, mode: 'local-preview' }
  }
}

/**
 * Update a booking's status (PATCH /api/bookings/{id}/status).
 */
export async function updateBookingStatus(bookingId, status) {
  const normalized = normalizeBookingStatus(status)
  try {
    const response = await apiClient.patch(`/bookings/${bookingId}/status`, {
      status: normalized,
    })
    const rawBooking = response.data?.data?.booking || response.data
    return { item: normalizeBooking(rawBooking), mode: 'api' }
  } catch (error) {
    if (!isBackendUnavailable(error)) {
      throw buildServiceError(error, 'Unable to update booking status.')
    }
    const existing = readLocalBookings()
    let updatedItem = null
    const next = existing.map((b) => {
      if (String(b.booking_id) === String(bookingId)) {
        updatedItem = normalizeBooking({ ...b, status: normalized })
        return updatedItem
      }
      return b
    })
    if (!updatedItem) throw new Error('Booking not found.')
    saveLocalBookings(next)
    return { item: updatedItem, mode: 'local-preview' }
  }
}
