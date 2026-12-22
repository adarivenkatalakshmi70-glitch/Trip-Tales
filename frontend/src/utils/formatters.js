import {
  COUNTRY_OPTIONS,
  CURRENCY_OPTIONS,
  DEFAULT_PREFERENCES,
  LANGUAGE_OPTIONS,
} from '../data/globalPreferencesCatalog'

export function getCurrencyMeta(currencyCode = 'INR') {
  return CURRENCY_OPTIONS.find((c) => c.code === currencyCode) || CURRENCY_OPTIONS[0]
}

export function getCountryMeta(countryCode = 'IN') {
  return COUNTRY_OPTIONS.find((c) => c.code === countryCode) || COUNTRY_OPTIONS[0]
}

export function getLanguageMeta(languageCode = 'en') {
  return LANGUAGE_OPTIONS.find((l) => l.code === languageCode) || LANGUAGE_OPTIONS[0]
}

/**
 * Convert an authoritative base INR amount using static demo display rates.
 * Never mutates source INR catalog values.
 */
export function convertFromInr(inrAmount, currencyCode = 'INR') {
  const base = Number(inrAmount) || 0
  const meta = getCurrencyMeta(currencyCode)
  if (meta.code === 'INR') return base
  const converted = base * meta.rateFromInr
  if (meta.code === 'JPY') return Math.round(converted / 100) * 100
  return Math.round(converted)
}

/**
 * Global currency formatter defaulting to INR & Indian numbering ('en-IN').
 */
export function formatCurrencyAmount(inrAmount, currencyCode = 'INR', localeOverride) {
  const meta = getCurrencyMeta(currencyCode)
  const displayAmount = convertFromInr(inrAmount, meta.code)
  const effectiveLocale =
    localeOverride || (meta.code === 'INR' ? 'en-IN' : meta.locale) || 'en-IN'

  try {
    return new Intl.NumberFormat(effectiveLocale, {
      style: 'currency',
      currency: meta.code,
      maximumFractionDigits: meta.decimals ?? 0,
    }).format(displayAmount)
  } catch {
    return `${meta.symbol}${displayAmount.toLocaleString('en-IN')}`
  }
}

/**
 * Format numeric INR amounts in standard Indian numbering (e.g. ₹38,500).
 * Kept for backwards compatibility and explicit base-INR displays.
 */
export function formatINR(amount) {
  return formatCurrencyAmount(amount, 'INR', 'en-IN')
}

/**
 * Format numbers respecting regional locale conventions cleanly.
 */
export function formatLocalizedNumber(value, locale = DEFAULT_PREFERENCES.country === 'IN' ? 'en-IN' : 'en-US') {
  const numeric = Number(value) || 0
  try {
    return new Intl.NumberFormat(locale).format(numeric)
  } catch {
    return numeric.toLocaleString('en-IN')
  }
}

/**
 * Format ISO or YYYY-MM-DD dates for editorial display respecting active locale.
 */
export function formatTravelDate(dateString, locale = 'en-IN') {
  if (!dateString) return 'Flexible dates'
  const date = new Date(dateString)
  if (Number.isNaN(date.getTime())) return String(dateString)
  try {
    return new Intl.DateTimeFormat(locale, {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    }).format(date)
  } catch {
    return new Intl.DateTimeFormat('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    }).format(date)
  }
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
