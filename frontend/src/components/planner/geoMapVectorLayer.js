/**
 * Lightweight projected geographic vector polygons (lat/lng vertices) for India and major global regions.
 * Ensures the Web-Mercator map always renders crisp coastlines, waters, and graticules cleanly even if
 * external map tile CDNs are unreachable, throttled, or offline.
 */

export const GEO_LANDMASS_POLYGONS = [
  // India mainland & immediate subcontinental perimeter (clock-wise simplified geographic outline)
  {
    id: 'india-mainland',
    fill: '#f3ecda',
    stroke: '#b6a992',
    coords: [
      [35.5, 74.0],
      [35.9, 76.2],
      [34.6, 78.9],
      [32.4, 79.1],
      [30.9, 79.8],
      [29.7, 81.1],
      [27.8, 84.5],
      [26.9, 88.1],
      [27.9, 89.2],
      [27.4, 91.9],
      [28.9, 95.3],
      [28.0, 97.1],
      [26.2, 95.5],
      [24.4, 94.6],
      [22.3, 93.1],
      [23.7, 92.2],
      [23.8, 91.3],
      [25.1, 91.0],
      [25.2, 89.8],
      [24.1, 88.9],
      [21.7, 89.2],
      [21.5, 87.9],
      [20.6, 86.9],
      [19.3, 85.0],
      [17.7, 83.4],
      [16.1, 81.2],
      [13.8, 80.3],
      [11.4, 79.8],
      [9.3, 79.3],
      [8.1, 77.5],
      [9.6, 76.2],
      [11.9, 75.3],
      [14.8, 74.1],
      [17.5, 73.1],
      [19.1, 72.8],
      [20.8, 72.6],
      [21.6, 72.2],
      [20.7, 70.9],
      [22.3, 69.0],
      [23.3, 68.5],
      [24.0, 71.1],
      [25.4, 70.4],
      [27.1, 69.5],
      [29.5, 72.9],
      [31.7, 74.5],
      [33.8, 73.6],
    ],
  },
  // Sri Lanka
  {
    id: 'sri-lanka',
    fill: '#eee6d4',
    stroke: '#c0b49d',
    coords: [
      [9.8, 80.2],
      [8.5, 81.2],
      [7.1, 81.8],
      [6.0, 80.6],
      [6.9, 79.8],
      [8.8, 79.9],
    ],
  },
  // Andaman Islands silhouette
  {
    id: 'andaman-chain',
    fill: '#ede4d0',
    stroke: '#a89c86',
    coords: [
      [13.5, 92.8],
      [12.4, 93.0],
      [11.4, 92.8],
      [11.6, 92.5],
      [12.8, 92.6],
    ],
  },
  // Eurasian / Middle East / SE Asia simplified silhouettes for international views
  {
    id: 'arabia-uae',
    fill: '#f1ead8',
    stroke: '#beb29c',
    coords: [
      [29.5, 48.0],
      [26.5, 56.4],
      [22.5, 59.8],
      [16.5, 53.0],
      [12.8, 43.5],
      [21.5, 39.1],
      [28.5, 34.9],
    ],
  },
  {
    id: 'se-asia-mainland',
    fill: '#f1ead8',
    stroke: '#beb29c',
    coords: [
      [22.8, 100.5],
      [22.0, 107.8],
      [16.2, 108.3],
      [10.5, 107.2],
      [8.6, 104.8],
      [13.4, 100.5],
      [8.0, 99.9],
      [1.3, 104.0],
      [3.1, 101.4],
      [10.0, 98.5],
      [17.5, 97.9],
    ],
  },
  {
    id: 'indonesia-bali',
    fill: '#efe7d5',
    stroke: '#beb29c',
    coords: [
      [-6.0, 105.9],
      [-7.1, 114.4],
      [-8.7, 115.6],
      [-8.9, 114.6],
      [-7.8, 106.5],
    ],
  },
  {
    id: 'japan-archipelago',
    fill: '#f1ead8',
    stroke: '#beb29c',
    coords: [
      [41.4, 140.9],
      [38.3, 141.4],
      [35.4, 140.4],
      [34.6, 136.8],
      [33.8, 131.0],
      [31.4, 130.5],
      [35.6, 135.2],
      [37.5, 137.3],
      [40.8, 140.0],
    ],
  },
  {
    id: 'western-europe',
    fill: '#f1ead8',
    stroke: '#beb29c',
    coords: [
      [58.5, -5.0],
      [53.5, 7.0],
      [54.2, 13.5],
      [47.8, 17.0],
      [45.5, 13.8],
      [40.2, 18.2],
      [38.0, 15.6],
      [43.8, 7.5],
      [41.3, 2.2],
      [36.2, -5.3],
      [43.2, -8.8],
      [48.5, -4.5],
    ],
  },
]

export const GEO_WATER_LABELS = [
  { label: 'ARABIAN SEA', lat: 15.8, lng: 65.5 },
  { label: 'BAY OF BENGAL', lat: 14.5, lng: 87.5 },
  { label: 'INDIAN OCEAN', lat: 5.5, lng: 77.0 },
  { label: 'HIMALAYAN ARC', lat: 30.8, lng: 82.5 },
  { label: 'MEDITERRANEAN SEA', lat: 39.2, lng: 17.5 },
  { label: 'SOUTH CHINA SEA', lat: 13.5, lng: 112.0 },
]

export function coordsToProjectedPath(coords, latLngToWorld, zoom, vx0, vy0) {
  if (!coords?.length) return ''
  return (
    coords
      .map((pair, idx) => {
        const pt = latLngToWorld(pair[0], pair[1], zoom)
        const px = (pt.x - vx0).toFixed(1)
        const py = (pt.y - vy0).toFixed(1)
        return `${idx === 0 ? 'M' : 'L'} ${px} ${py}`
      })
      .join(' ') + ' Z'
  )
}
