/**
 * Format numeric INR amounts in standard Indian numbering (e.g. ₹38,500).
 */
export function formatINR(amount) {
  const numeric = Number(amount) || 0
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(numeric)
}

/**
 * Format ISO or YYYY-MM-DD dates for editorial display.
 */
export function formatTravelDate(dateString) {
  if (!dateString) return 'Flexible dates'
  const date = new Date(dateString)
  if (Number.isNaN(date.getTime())) return String(dateString)
  return new Intl.DateTimeFormat('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(date)
}

/** A date as YYYY-MM-DD in local time. */
function isoDate(now) {
  const year = now.getFullYear()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

export function getTodayIsoDate() {
  return isoDate(new Date())
}

/** The earliest date that can be booked: the server needs a future date. */
export function getTomorrowIsoDate() {
  const date = new Date()
  date.setDate(date.getDate() + 1)
  return isoDate(date)
}
