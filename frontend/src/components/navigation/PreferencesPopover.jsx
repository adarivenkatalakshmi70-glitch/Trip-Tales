import { useEffect, useRef, useState } from 'react'
import { Globe, Info, RotateCcw, X } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import {
  COUNTRY_OPTIONS,
  CURRENCY_OPTIONS,
  LANGUAGE_OPTIONS,
} from '../../data/globalPreferencesCatalog'
import { usePreferences } from '../../hooks'
import { MOTION_EASE } from '../motion/motionPresets'
import './PreferencesPopover.css'

/**
 * Responsive Global Preferences panel (Country/Region, Language, Currency) for Navbar & Drawer.
 */
export function PreferencesPopover({ inlineMode = false }) {
  const [open, setOpen] = useState(false)
  const containerRef = useRef(null)
  const {
    country,
    language,
    currency,
    countryMeta,
    currencyMeta,
    isDefaultCurrency,
    isDefaultPreferences,
    setCountry,
    setLanguage,
    setCurrency,
    resetPreferences,
    t,
  } = usePreferences()

  useEffect(() => {
    if (!open || inlineMode) return undefined

    const onKeyDown = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }

    const onClickOutside = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setOpen(false)
      }
    }

    window.addEventListener('keydown', onKeyDown)
    document.addEventListener('mousedown', onClickOutside)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('mousedown', onClickOutside)
    }
  }, [open, inlineMode])

  const panelBody = (
    <div className={`tt-prefs-panel ${inlineMode ? 'tt-prefs-panel--inline' : ''}`}>
      <div className="tt-prefs-panel__head">
        <div>
          <p className="tt-eyebrow-label">Global Preferences</p>
          <p className="tt-prefs-panel__sub">{t('prefs.greeting')}</p>
        </div>
        {!inlineMode && (
          <button
            type="button"
            className="tt-prefs-panel__close"
            onClick={() => setOpen(false)}
            aria-label="Close preferences"
          >
            <X size={16} />
          </button>
        )}
      </div>

      <div className="tt-prefs-panel__fields">
        <div className="tt-field">
          <label htmlFor={`prefs-country-${inlineMode ? 'mob' : 'desk'}`} className="tt-field__label">
            Country / Region
          </label>
          <select
            id={`prefs-country-${inlineMode ? 'mob' : 'desk'}`}
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            className="tt-select"
          >
            {COUNTRY_OPTIONS.map((c) => (
              <option key={c.code} value={c.code}>
                {c.name}
              </option>
            ))}
          </select>
          {countryMeta.defaultCurrency !== currency && (
            <button
              type="button"
              onClick={() => setCurrency(countryMeta.defaultCurrency)}
              className="tt-prefs-panel__align-hint"
            >
              Switch display currency to {countryMeta.defaultCurrency}
            </button>
          )}
        </div>

        <div className="tt-field">
          <label htmlFor={`prefs-lang-${inlineMode ? 'mob' : 'desk'}`} className="tt-field__label">
            Language (UI Preview)
          </label>
          <select
            id={`prefs-lang-${inlineMode ? 'mob' : 'desk'}`}
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            className="tt-select"
          >
            {LANGUAGE_OPTIONS.map((lang) => (
              <option key={lang.code} value={lang.code}>
                {lang.name} ({lang.nativeName})
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="tt-field">
        <span className="tt-field__label">Display Currency</span>
        <div className="tt-prefs-currency-grid" role="group" aria-label="Currency selector">
          {CURRENCY_OPTIONS.map((cur) => {
            const active = currency === cur.code
            return (
              <button
                key={cur.code}
                type="button"
                aria-pressed={active}
                onClick={() => setCurrency(cur.code)}
                className={`tt-prefs-cur-btn ${active ? 'is-active' : ''}`}
              >
                <span className="tt-prefs-cur-btn__sym">{cur.symbol.trim()}</span>
                <span>{cur.code}</span>
              </button>
            )
          })}
        </div>
      </div>

      <div className="tt-prefs-panel__note" role="note">
        <Info size={14} strokeWidth={1.85} aria-hidden="true" />
        <p>
          {isDefaultCurrency
            ? 'Showing authoritative INR (₹) pricing. Other currencies use static demo reference rates and never alter base INR fares.'
            : `Previewing in ${currencyMeta.name} (${currencyMeta.code}) at static demo reference rates (1 INR ≈ ${currencyMeta.rateFromInr} ${currencyMeta.code}). Base fares remain grounded in INR.`}
        </p>
      </div>

      {!isDefaultPreferences && (
        <button type="button" onClick={resetPreferences} className="tt-prefs-panel__reset">
          <RotateCcw size={13} strokeWidth={1.85} aria-hidden="true" />
          <span>Reset to India · EN · INR</span>
        </button>
      )}
    </div>
  )

  if (inlineMode) {
    return panelBody
  }

  return (
    <div ref={containerRef} className="tt-prefs-wrap">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={`Regional preferences: ${country}, ${language.toUpperCase()}, ${currency}`}
        className={`tt-prefs-trigger ${open ? 'is-open' : ''}`}
        title="Region, Language & Currency Preferences"
      >
        <Globe size={14} strokeWidth={1.85} aria-hidden="true" />
        <span>
          {country} · {currency}
        </span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.98 }}
            transition={{ duration: 0.2, ease: MOTION_EASE }}
            className="tt-prefs-dropdown"
          >
            {panelBody}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
