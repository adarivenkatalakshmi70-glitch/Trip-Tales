import {
  COUNTRY_OPTIONS,
  CURRENCY_OPTIONS,
  DEFAULT_PREFERENCES,
  LANGUAGE_OPTIONS,
} from '../data/globalPreferencesCatalog'
import { STORAGE_KEYS } from './apiClient'

export function normalizePreferences(raw) {
  if (!raw || typeof raw !== 'object') return { ...DEFAULT_PREFERENCES }

  const validCountry = COUNTRY_OPTIONS.some((c) => c.code === raw.country)
    ? raw.country
    : DEFAULT_PREFERENCES.country
  const validLanguage = LANGUAGE_OPTIONS.some((l) => l.code === raw.language)
    ? raw.language
    : DEFAULT_PREFERENCES.language
  const validCurrency = CURRENCY_OPTIONS.some((cur) => cur.code === raw.currency)
    ? raw.currency
    : DEFAULT_PREFERENCES.currency

  return {
    country: validCountry,
    language: validLanguage,
    currency: validCurrency,
  }
}

export function readStoredPreferences() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.preferencesDb)
    if (!raw) return { ...DEFAULT_PREFERENCES }
    return normalizePreferences(JSON.parse(raw))
  } catch {
    return { ...DEFAULT_PREFERENCES }
  }
}

export function writeStoredPreferences(prefs) {
  const clean = normalizePreferences(prefs)
  try {
    localStorage.setItem(STORAGE_KEYS.preferencesDb, JSON.stringify(clean))
  } catch {
    // Ignore storage quota errors safely
  }
  return clean
}
