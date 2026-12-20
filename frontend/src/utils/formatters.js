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

/**
 * Return today's date in YYYY-MM-DD for native date input min attributes.
 */
export function getTodayIsoDate() {
  const now = new Date()
  const year = now.getFullYear()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}
