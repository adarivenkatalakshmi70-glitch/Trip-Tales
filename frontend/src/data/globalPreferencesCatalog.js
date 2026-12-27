/**
 * Global Travel Preferences Catalog: Countries/Regions, Languages (translation-ready), and Currencies.
 * Defaults: India (IN), English (en), Indian Rupee (INR).
 * Exchange rates are static/demo preview rates per 1 INR unit and NEVER alter underlying base INR fares.
 */

export const DEFAULT_PREFERENCES = {
  country: 'IN',
  language: 'en',
  currency: 'INR',
}

export const COUNTRY_OPTIONS = [
  { code: 'IN', name: 'India', locale: 'en-IN', defaultCurrency: 'INR' },
  { code: 'US', name: 'United States', locale: 'en-US', defaultCurrency: 'USD' },
  { code: 'GB', name: 'United Kingdom', locale: 'en-GB', defaultCurrency: 'GBP' },
  { code: 'AE', name: 'United Arab Emirates', locale: 'en-AE', defaultCurrency: 'AED' },
  { code: 'EU', name: 'Europe (Eurozone)', locale: 'en-IE', defaultCurrency: 'EUR' },
  { code: 'JP', name: 'Japan', locale: 'en-JP', defaultCurrency: 'JPY' },
  { code: 'AU', name: 'Australia', locale: 'en-AU', defaultCurrency: 'AUD' },
  { code: 'SG', name: 'Singapore', locale: 'en-SG', defaultCurrency: 'SGD' },
  { code: 'CA', name: 'Canada', locale: 'en-CA', defaultCurrency: 'CAD' },
]

export const LANGUAGE_OPTIONS = [
  { code: 'en', name: 'English', nativeName: 'English', bcp47: 'en-IN' },
  { code: 'hi', name: 'Hindi', nativeName: 'हिन्दी', bcp47: 'hi-IN' },
  { code: 'bn', name: 'Bengali', nativeName: 'বাংলা', bcp47: 'bn-IN' },
  { code: 'ta', name: 'Tamil', nativeName: 'தமிழ்', bcp47: 'ta-IN' },
  { code: 'gu', name: 'Gujarati', nativeName: 'ગુજરાતી', bcp47: 'gu-IN' },
  { code: 'pa', name: 'Punjabi', nativeName: 'ਪੰਜਾਬੀ', bcp47: 'pa-IN' },
  { code: 'mr', name: 'Marathi', nativeName: 'मराठी', bcp47: 'mr-IN' },
  { code: 'te', name: 'Telugu', nativeName: 'తెలుగు', bcp47: 'te-IN' },
  { code: 'kn', name: 'Kannada', nativeName: 'ಕನ್ನಡ', bcp47: 'kn-IN' },
  { code: 'ml', name: 'Malayalam', nativeName: 'മലയാളം', bcp47: 'ml-IN' },
  { code: 'fr', name: 'French', nativeName: 'Français', bcp47: 'fr-FR' },
  { code: 'ja', name: 'Japanese', nativeName: '日本語', bcp47: 'ja-JP' },
]

/**
 * Static/demo display conversion rates relative to 1 INR.
 * Base package prices and booking payloads remain strictly in INR until live FX + backend sync.
 */
export const CURRENCY_OPTIONS = [
  {
    code: 'INR',
    name: 'Indian Rupee',
    symbol: '₹',
    rateFromInr: 1,
    decimals: 0,
    locale: 'en-IN',
  },
  {
    code: 'USD',
    name: 'US Dollar',
    symbol: '$',
    rateFromInr: 0.0118,
    decimals: 0,
    locale: 'en-US',
  },
  {
    code: 'EUR',
    name: 'Euro',
    symbol: '€',
    rateFromInr: 0.0109,
    decimals: 0,
    locale: 'en-IE',
  },
  {
    code: 'GBP',
    name: 'British Pound',
    symbol: '£',
    rateFromInr: 0.0093,
    decimals: 0,
    locale: 'en-GB',
  },
  {
    code: 'AED',
    name: 'UAE Dirham',
    symbol: 'AED ',
    rateFromInr: 0.0434,
    decimals: 0,
    locale: 'en-AE',
  },
  {
    code: 'JPY',
    name: 'Japanese Yen',
    symbol: '¥',
    rateFromInr: 1.81,
    decimals: 0,
    locale: 'ja-JP',
  },
  {
    code: 'AUD',
    name: 'Australian Dollar',
    symbol: 'A$',
    rateFromInr: 0.0182,
    decimals: 0,
    locale: 'en-AU',
  },
  {
    code: 'SGD',
    name: 'Singapore Dollar',
    symbol: 'S$',
    rateFromInr: 0.0159,
    decimals: 0,
    locale: 'en-SG',
  },
  {
    code: 'CAD',
    name: 'Canadian Dollar',
    symbol: 'C$',
    rateFromInr: 0.0164,
    decimals: 0,
    locale: 'en-CA',
  },
]
