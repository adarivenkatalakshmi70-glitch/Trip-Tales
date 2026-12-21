import { DOMESTIC_PACKAGES } from './domesticPackages'
import { INTERNATIONAL_PACKAGES } from './internationalPackages'

export const PACKAGES_CATALOG = [...DOMESTIC_PACKAGES, ...INTERNATIONAL_PACKAGES]

export const INDIA_DESTINATION_OPTIONS = [
  'All',
  'Kashmir',
  'Himachal',
  'Ladakh',
  'Rajasthan',
  'Goa',
  'Kerala',
  'Coorg',
  'Hyderabad',
  'Sikkim',
  'Meghalaya',
  'Andaman',
  'Uttarakhand',
]

export const INTERNATIONAL_DESTINATION_OPTIONS = [
  'All',
  'Dubai',
  'Singapore & Malaysia',
  'Vietnam',
  'Bali',
  'Thailand',
  'Japan',
  'Switzerland',
  'Europe',
  'France & Italy',
  'Greece & Spain',
  'Central Europe',
  'UK & Europe',
]

export const DESTINATION_OPTIONS = [
  'All',
  ...INDIA_DESTINATION_OPTIONS.slice(1),
  ...INTERNATIONAL_DESTINATION_OPTIONS.slice(1),
]
