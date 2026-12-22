import { useCallback, useEffect, useMemo, useState } from 'react'
import { DEFAULT_PREFERENCES } from '../data/globalPreferencesCatalog'
import { translateKey } from '../i18n/translations'
import { readStoredPreferences, writeStoredPreferences } from '../services/preferencesService'
import {
  formatCurrencyAmount,
  formatLocalizedNumber,
  formatTravelDate,
  getCountryMeta,
  getCurrencyMeta,
  getLanguageMeta,
} from '../utils/formatters'
import { PreferencesContext } from './preferencesContextValue'

/**
 * Provides global Country/Region, Language, and Currency display preferences across all pages.
 * Base catalog values and booking fares always remain grounded in INR.
 */
export function PreferencesProvider({ children }) {
  const [preferences, setPreferences] = useState(() => readStoredPreferences())

  const countryMeta = useMemo(() => getCountryMeta(preferences.country), [preferences.country])
  const languageMeta = useMemo(
    () => getLanguageMeta(preferences.language),
    [preferences.language],
  )
  const currencyMeta = useMemo(
    () => getCurrencyMeta(preferences.currency),
    [preferences.currency],
  )

  useEffect(() => {
    document.documentElement.lang = languageMeta.bcp47 || 'en-IN'
  }, [languageMeta.bcp47])

  const updatePreferences = useCallback((patch) => {
    setPreferences((prev) => {
      const next = writeStoredPreferences({ ...prev, ...patch })
      return next
    })
  }, [])

  const setCountry = useCallback(
    (countryCode, { alignCurrency = false } = {}) => {
      const target = getCountryMeta(countryCode)
      updatePreferences(
        alignCurrency
          ? { country: target.code, currency: target.defaultCurrency }
          : { country: target.code },
      )
    },
    [updatePreferences],
  )

  const setLanguage = useCallback(
    (languageCode) => {
      updatePreferences({ language: languageCode })
    },
    [updatePreferences],
  )

  const setCurrency = useCallback(
    (currencyCode) => {
      updatePreferences({ currency: currencyCode })
    },
    [updatePreferences],
  )

  const resetPreferences = useCallback(() => {
    const clean = writeStoredPreferences(DEFAULT_PREFERENCES)
    setPreferences(clean)
  }, [])

  const formatPrice = useCallback(
    (inrAmount) =>
      formatCurrencyAmount(
        inrAmount,
        currencyMeta.code,
        currencyMeta.code === 'INR' && countryMeta.code === 'IN'
          ? 'en-IN'
          : currencyMeta.locale || countryMeta.locale,
      ),
    [currencyMeta.code, currencyMeta.locale, countryMeta.code, countryMeta.locale],
  )

  const formatDate = useCallback(
    (dateString) => formatTravelDate(dateString, countryMeta.locale || 'en-IN'),
    [countryMeta.locale],
  )

  const formatNumber = useCallback(
    (value) => formatLocalizedNumber(value, countryMeta.locale || 'en-IN'),
    [countryMeta.locale],
  )

  const t = useCallback(
    (key, fallbackText = '') => translateKey(languageMeta.code, key, fallbackText),
    [languageMeta.code],
  )

  const value = useMemo(
    () => ({
      preferences,
      country: preferences.country,
      language: preferences.language,
      currency: preferences.currency,
      countryMeta,
      languageMeta,
      currencyMeta,
      isDefaultCurrency: preferences.currency === 'INR',
      isDefaultPreferences:
        preferences.country === DEFAULT_PREFERENCES.country &&
        preferences.language === DEFAULT_PREFERENCES.language &&
        preferences.currency === DEFAULT_PREFERENCES.currency,
      updatePreferences,
      setCountry,
      setLanguage,
      setCurrency,
      resetPreferences,
      formatPrice,
      formatDate,
      formatNumber,
      t,
    }),
    [
      preferences,
      countryMeta,
      languageMeta,
      currencyMeta,
      updatePreferences,
      setCountry,
      setLanguage,
      setCurrency,
      resetPreferences,
      formatPrice,
      formatDate,
      formatNumber,
      t,
    ],
  )

  return <PreferencesContext.Provider value={value}>{children}</PreferencesContext.Provider>
}
