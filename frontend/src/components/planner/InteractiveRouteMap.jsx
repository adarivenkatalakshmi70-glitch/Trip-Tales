import { useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Clock, Compass, LocateFixed, MapPin, Minus, Plus, Route } from 'lucide-react'
import { usePreferences } from '../../hooks'
import { EditorialImage } from '../common/EditorialImage'
import {
  coordsToProjectedPath,
  GEO_LANDMASS_POLYGONS,
  GEO_WATER_LABELS,
} from './geoMapVectorLayer'
import './InteractiveRouteMap.css'

const DAY_PALETTE = [
  '#264536', // forest
  '#b85835', // terracotta-deep
  '#224459', // coastal slate
  '#7c5815', // warm ochre
  '#4f6d43', // olive sage
  '#7a3e48', // plum clay
]

const SVG_W = 760
const SVG_H = 440
const TILE_SIZE = 256

function latLngToWorld(lat, lng, zoom) {
  const clampedLat = Math.max(-85.05112878, Math.min(85.05112878, lat))
  const scale = TILE_SIZE * 2 ** zoom
  const x = ((lng + 180) / 360) * scale
  const sinLat = Math.sin((clampedLat * Math.PI) / 180)
  const y = (0.5 - Math.log((1 + sinLat) / (1 - sinLat)) / (4 * Math.PI)) * scale
  return { x, y }
}

function computeFitViewport(stops) {
  if (!stops.length) {
    return { centerLat: 24.58, centerLng: 73.68, zoom: 11 }
  }
  const lats = stops.map((s) => s.coordinates?.lat ?? 24.58)
  const lngs = stops.map((s) => s.coordinates?.lng ?? 73.68)
  const minLat = Math.min(...lats)
  const maxLat = Math.max(...lats)
  const minLng = Math.min(...lngs)
  const maxLng = Math.max(...lngs)
  const centerLat = (minLat + maxLat) / 2
  const centerLng = (minLng + maxLng) / 2

  if (stops.length === 1 || (Math.abs(maxLat - minLat) < 0.008 && Math.abs(maxLng - minLng) < 0.008)) {
    return { centerLat, centerLng, zoom: 13 }
  }

  for (let z = 14; z >= 4; z -= 1) {
    const nw = latLngToWorld(maxLat, minLng, z)
    const se = latLngToWorld(minLat, maxLng, z)
    const spanX = Math.abs(se.x - nw.x)
    const spanY = Math.abs(se.y - nw.y)
    if (spanX <= SVG_W - 150 && spanY <= SVG_H - 120) {
      return { centerLat, centerLng, zoom: z }
    }
  }

  return { centerLat, centerLng, zoom: 4 }
}

/**
 * Interactive Web-Mercator Slippy Map + SVG Route & Pin Overlay.
 * Supports multi-day route sequences (Trip Planner) and destination attraction pins (Destination Pages).
 */
export function InteractiveRouteMap(props) {
  return <InteractiveRouteMapInner key={props.destinationName || 'map'} {...props} />
}

function InteractiveRouteMapInner({
  days = [],
  stops: directStops = null,
  selectedStopId,
  onSelectStop,
  destinationName,
  mode = 'route',
}) {
  const { formatPrice } = usePreferences()
  const [activeDayFilter, setActiveDayFilter] = useState(0)
  const [internalSelectedId, setInternalSelectedId] = useState(null)
  const [zoomOffset, setZoomOffset] = useState(0)
  const [pan, setPan] = useState({ x: 0, y: 0 })
  const [tileStatus, setTileStatus] = useState('loading')
  const viewportRef = useRef(null)
  const dragRef = useRef({ active: false, startX: 0, startY: 0, originX: 0, originY: 0 })

  const flattenedStops = useMemo(() => {
    if (Array.isArray(directStops) && directStops.length > 0) {
      return directStops.map((stop, idx) => ({
        ...stop,
        markerNumber: stop.markerNumber ?? idx + 1,
        dayNumber: stop.dayNumber ?? 1,
        slot: stop.slot || stop.category || 'Signature Stop',
        dayColor: DAY_PALETTE[idx % DAY_PALETTE.length],
      }))
    }

    const list = []
    days.forEach((day, dIdx) => {
      if (activeDayFilter !== 0 && day.dayNumber !== activeDayFilter) return
      day.stops.forEach((stop) => {
        list.push({
          ...stop,
          dayNumber: day.dayNumber,
          dayColor: DAY_PALETTE[dIdx % DAY_PALETTE.length],
        })
      })
    })
    return list
  }, [directStops, days, activeDayFilter])

  const fitViewport = useMemo(() => computeFitViewport(flattenedStops), [flattenedStops])
  const currentZoom = Math.max(3, Math.min(16, fitViewport.zoom + zoomOffset))

  const viewportGeometry = useMemo(() => {
    const centerWorld = latLngToWorld(fitViewport.centerLat, fitViewport.centerLng, currentZoom)
    const effCx = centerWorld.x - pan.x
    const effCy = centerWorld.y - pan.y
    const vx0 = effCx - SVG_W / 2
    const vy0 = effCy - SVG_H / 2

    // Compute visible tiles (rendered in % coordinates relative to SVG_W x SVG_H so map scales seamlessly)
    const tileCount = 2 ** currentZoom
    const txMin = Math.floor(vx0 / TILE_SIZE)
    const txMax = Math.floor((vx0 + SVG_W) / TILE_SIZE)
    const tyMin = Math.floor(vy0 / TILE_SIZE)
    const tyMax = Math.floor((vy0 + SVG_H) / TILE_SIZE)

    const tiles = []
    for (let tx = txMin; tx <= txMax; tx += 1) {
      const wrappedTx = ((tx % tileCount) + tileCount) % tileCount
      for (let ty = tyMin; ty <= tyMax; ty += 1) {
        if (ty < 0 || ty >= tileCount) continue
        tiles.push({
          key: `${currentZoom}-${tx}-${ty}`,
          leftPct: ((tx * TILE_SIZE - vx0) / SVG_W) * 100,
          topPct: ((ty * TILE_SIZE - vy0) / SVG_H) * 100,
          widthPct: (TILE_SIZE / SVG_W) * 100,
          heightPct: (TILE_SIZE / SVG_H) * 100,
          osmUrl: `https://tile.openstreetmap.org/${currentZoom}/${wrappedTx}/${ty}.png`,
        })
      }
    }

    const placed = []
    flattenedStops.forEach((stop, idx) => {
      const lat = stop.coordinates?.lat ?? fitViewport.centerLat
      const lng = stop.coordinates?.lng ?? fitViewport.centerLng
      const worldPt = latLngToWorld(lat, lng, currentZoom)
      let px = worldPt.x - vx0
      let py = worldPt.y - vy0

      const collides = placed.some((other) => Math.hypot(other.px - px, other.py - py) < 18)
      if (collides) {
        const angle = idx * 1.45
        px += Math.cos(angle) * 18
        py += Math.sin(angle) * 18
      }

      placed.push({
        ...stop,
        px,
        py,
      })
    })

    const gridLines = []
    const stepDeg = currentZoom >= 10 ? 0.5 : currentZoom >= 7 ? 2 : 5
    for (let lat = 5; lat <= 55; lat += stepDeg) {
      const wPt = latLngToWorld(lat, fitViewport.centerLng, currentZoom)
      const py = wPt.y - vy0
      if (py >= -20 && py <= SVG_H + 20) {
        gridLines.push({ key: `lat-${lat}`, type: 'h', pos: py, label: `${lat.toFixed(stepDeg < 1 ? 1 : 0)}°N` })
      }
    }
    for (let lng = -5; lng <= 145; lng += stepDeg) {
      const wPt = latLngToWorld(fitViewport.centerLat, lng, currentZoom)
      const px = wPt.x - vx0
      if (px >= -20 && px <= SVG_W + 20) {
        gridLines.push({ key: `lng-${lng}`, type: 'v', pos: px, label: `${lng.toFixed(stepDeg < 1 ? 1 : 0)}°E` })
      }
    }

    const landPaths = GEO_LANDMASS_POLYGONS.map((poly) => ({
      id: poly.id,
      fill: poly.fill,
      stroke: poly.stroke,
      d: coordsToProjectedPath(poly.coords, latLngToWorld, currentZoom, vx0, vy0),
    }))

    const seaLabels = GEO_WATER_LABELS.map((item) => {
      const pt = latLngToWorld(item.lat, item.lng, currentZoom)
      return {
        label: item.label,
        x: pt.x - vx0,
        y: pt.y - vy0,
      }
    }).filter((item) => item.x > -40 && item.x < SVG_W + 40 && item.y > -20 && item.y < SVG_H + 20)

    return { tiles, stops: placed, gridLines, landPaths, seaLabels }
  }, [flattenedStops, fitViewport, currentZoom, pan.x, pan.y])

  const effectiveSelectedId = selectedStopId !== undefined ? selectedStopId : internalSelectedId
  const activeStop = useMemo(() => {
    return (
      viewportGeometry.stops.find((s) => s.id === effectiveSelectedId) ||
      viewportGeometry.stops[0] ||
      null
    )
  }, [viewportGeometry.stops, effectiveSelectedId])

  const handleSelectMarker = (stopId) => {
    setInternalSelectedId(stopId)
    onSelectStop?.(stopId)
  }

  const pathD = useMemo(() => {
    if (mode !== 'route' || viewportGeometry.stops.length < 2) return ''
    return viewportGeometry.stops.reduce((acc, pt, idx) => {
      if (idx === 0) return `M ${pt.px.toFixed(1)} ${pt.py.toFixed(1)}`
      const prev = viewportGeometry.stops[idx - 1]
      const cx = (prev.px + pt.px) / 2
      const cy = (prev.py + pt.py) / 2 - Math.min(28, Math.hypot(pt.px - prev.px, pt.py - prev.py) * 0.14)
      return `${acc} Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${pt.px.toFixed(1)} ${pt.py.toFixed(1)}`
    }, '')
  }, [viewportGeometry.stops, mode])

  const getScaleFactor = () => {
    const rect = viewportRef.current?.getBoundingClientRect()
    if (!rect || rect.width <= 0) return 1
    return SVG_W / rect.width
  }

  const handlePointerDown = (event) => {
    if (event.target.closest('[data-map-marker="true"]')) return
    dragRef.current = {
      active: true,
      startX: event.clientX,
      startY: event.clientY,
      originX: pan.x,
      originY: pan.y,
    }
  }

  const handlePointerMove = (event) => {
    if (!dragRef.current.active) return
    const ratio = getScaleFactor()
    const dx = (event.clientX - dragRef.current.startX) * ratio
    const dy = (event.clientY - dragRef.current.startY) * ratio
    setPan({
      x: Math.max(-420, Math.min(420, dragRef.current.originX + dx)),
      y: Math.max(-280, Math.min(280, dragRef.current.originY + dy)),
    })
  }

  const handlePointerUp = () => {
    dragRef.current.active = false
  }

  const resetViewport = () => {
    setZoomOffset(0)
    setPan({ x: 0, y: 0 })
  }

  return (
    <div className="tt-route-map">
      <div className="tt-route-map__head">
        <div>
          <p className="tt-eyebrow-label tt-route-map__kicker">
            <Route size={13} strokeWidth={1.85} aria-hidden="true" />
            <span>
              {mode === 'discovery'
                ? 'Interactive Destination Map'
                : 'Interactive Route & Stop Sequence'}
            </span>
          </p>
          <h3>
            {destinationName} {mode === 'discovery' ? 'Attraction Atlas' : 'Stop Atlas'}
          </h3>
        </div>

        {mode === 'route' && days.length > 0 ? (
          <div className="tt-route-map__day-pills" role="group" aria-label="Filter map by day">
            <button
              type="button"
              onClick={() => {
                setActiveDayFilter(0)
                resetViewport()
              }}
              className={`tt-map-day-pill ${activeDayFilter === 0 ? 'is-active' : ''}`}
            >
              All Days
            </button>
            {days.map((d, dIdx) => (
              <button
                key={d.dayNumber}
                type="button"
                onClick={() => {
                  setActiveDayFilter(d.dayNumber)
                  resetViewport()
                }}
                className={`tt-map-day-pill ${activeDayFilter === d.dayNumber ? 'is-active' : ''}`}
              >
                <span
                  className="tt-map-day-dot"
                  style={{ backgroundColor: DAY_PALETTE[dIdx % DAY_PALETTE.length] }}
                  aria-hidden="true"
                />
                <span>Day {d.dayNumber}</span>
              </button>
            ))}
          </div>
        ) : (
          <div className="tt-route-map__day-pills" role="group" aria-label="Quick attraction jump">
            {viewportGeometry.stops.slice(0, 6).map((stop) => (
              <button
                key={stop.id}
                type="button"
                onClick={() => handleSelectMarker(stop.id)}
                className={`tt-map-day-pill ${activeStop?.id === stop.id ? 'is-active' : ''}`}
              >
                <span
                  className="tt-map-day-dot"
                  style={{ backgroundColor: stop.dayColor }}
                  aria-hidden="true"
                />
                <span>#{stop.markerNumber}</span>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Interactive Tile + SVG Pin Viewport */}
      <div
        ref={viewportRef}
        className="tt-route-map__viewport"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerUp}
      >
        {/* Crisp Keyless OpenStreetMap Raster Tiles Layer (with seamless vector fallback under-layer) */}
        <div className="tt-route-map__tiles" aria-hidden="true">
          {viewportGeometry.tiles.map((tile) => (
            <img
              key={tile.key}
              src={tile.osmUrl}
              alt=""
              draggable={false}
              referrerPolicy="no-referrer-when-downgrade"
              className="tt-route-map__tile"
              style={{
                left: `${tile.leftPct}%`,
                top: `${tile.topPct}%`,
                width: `${tile.widthPct}%`,
                height: `${tile.heightPct}%`,
              }}
              onLoad={(event) => {
                const img = event.currentTarget
                if (img.naturalWidth < 128 || img.naturalHeight < 128) {
                  img.style.opacity = '0'
                  img.style.display = 'none'
                  return
                }
                img.style.opacity = '1'
                setTileStatus((prev) => (prev === 'ready' ? prev : 'ready'))
              }}
              onError={(event) => {
                const img = event.currentTarget
                img.style.opacity = '0'
                img.style.display = 'none'
                setTileStatus((prev) => (prev === 'ready' ? prev : 'fallback'))
              }}
            />
          ))}
        </div>

        <div className="tt-route-map__compass" aria-hidden="true">
          <Compass size={15} strokeWidth={1.8} />
          <span>N</span>
        </div>

        <div className="tt-route-map__controls" aria-label="Map zoom controls">
          <button
            type="button"
            onClick={() => setZoomOffset((z) => (currentZoom < 16 ? z + 1 : z))}
            aria-label="Zoom in map"
            title="Zoom in"
          >
            <Plus size={15} />
          </button>
          <button
            type="button"
            onClick={() => setZoomOffset((z) => (currentZoom > 3 ? z - 1 : z))}
            aria-label="Zoom out map"
            title="Zoom out"
          >
            <Minus size={15} />
          </button>
          <button
            type="button"
            onClick={resetViewport}
            aria-label="Reset map view"
            title="Reset fit"
          >
            <LocateFixed size={15} />
          </button>
        </div>

        <svg
          viewBox={`0 0 ${SVG_W} ${SVG_H}`}
          className="tt-route-map__svg"
          role="img"
          aria-label={`Interactive map with ${viewportGeometry.stops.length} numbered markers in ${destinationName}`}
        >
          {/* Fallback Cartographic Land & Ocean Backdrop (visible cleanly whenever tiles fail or load) */}
          <g className={tileStatus === 'ready' ? 'tt-map-vector-backdrop is-subtle' : 'tt-map-vector-backdrop'}>
            <rect width={SVG_W} height={SVG_H} fill="#d8e7f0" />
            {viewportGeometry.landPaths.map((land) => (
              <path
                key={land.id}
                d={land.d}
                fill={land.fill}
                stroke={land.stroke}
                strokeWidth="1.25"
                strokeLinejoin="round"
              />
            ))}
            {viewportGeometry.gridLines.map((line) =>
              line.type === 'h' ? (
                <line
                  key={line.key}
                  x1={0}
                  y1={line.pos}
                  x2={SVG_W}
                  y2={line.pos}
                  stroke="rgba(52, 88, 71, 0.1)"
                  strokeWidth="0.8"
                  strokeDasharray="3 5"
                />
              ) : (
                <line
                  key={line.key}
                  x1={line.pos}
                  y1={0}
                  x2={line.pos}
                  y2={SVG_H}
                  stroke="rgba(52, 88, 71, 0.1)"
                  strokeWidth="0.8"
                  strokeDasharray="3 5"
                />
              ),
            )}
            {viewportGeometry.seaLabels.map((sea) => (
              <text
                key={sea.label}
                x={sea.x}
                y={sea.y}
                textAnchor="middle"
                fontSize="10"
                letterSpacing="2.2"
                fontWeight="600"
                fill="rgba(34, 68, 89, 0.45)"
              >
                {sea.label}
              </text>
            ))}
          </g>

          {/* Route Curve */}
          {pathD && (
            <>
              <path
                d={pathD}
                fill="none"
                stroke="rgba(255, 253, 248, 0.85)"
                strokeWidth="5.5"
                strokeLinecap="round"
              />
              <path
                d={pathD}
                fill="none"
                stroke="#b85835"
                strokeWidth="2.4"
                strokeDasharray="7 6"
                strokeLinecap="round"
              />
            </>
          )}

          {/* Numbered Stop Markers */}
          {viewportGeometry.stops.map((stop) => {
            const isSelected = activeStop?.id === stop.id
            const shortTitle =
              stop.title.length > 22 ? `${stop.title.slice(0, 21)}…` : stop.title
            return (
              <g
                key={stop.id}
                data-map-marker="true"
                className={`tt-map-marker ${isSelected ? 'is-selected' : ''}`}
                transform={`translate(${stop.px}, ${stop.py})`}
                onClick={() => handleSelectMarker(stop.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    handleSelectMarker(stop.id)
                  }
                }}
                tabIndex={0}
                role="button"
                aria-label={`Stop ${stop.markerNumber}: ${stop.title}`}
              >
                {isSelected && (
                  <>
                    <circle
                      r={23}
                      fill={stop.dayColor}
                      fillOpacity="0.18"
                      stroke={stop.dayColor}
                      strokeWidth="1.5"
                    />
                    <g transform="translate(0, -28)">
                      <rect
                        x={-(shortTitle.length * 3.6 + 12)}
                        y="-11"
                        width={shortTitle.length * 7.2 + 24}
                        height="20"
                        rx="10"
                        fill="#1f1916"
                      />
                      <text
                        textAnchor="middle"
                        y="2"
                        fontSize="10.5"
                        fontWeight="600"
                        fill="#fffdf8"
                      >
                        {shortTitle}
                      </text>
                    </g>
                  </>
                )}
                <circle
                  r={isSelected ? 15 : 12.5}
                  fill={isSelected ? stop.dayColor : '#fffdf8'}
                  stroke={isSelected ? '#fffdf8' : stop.dayColor}
                  strokeWidth={isSelected ? 2.5 : 2.4}
                />
                <text
                  textAnchor="middle"
                  dominantBaseline="central"
                  fontSize={isSelected ? 11.5 : 10.5}
                  fontWeight="700"
                  fill={isSelected ? '#fffdf8' : '#2f2620'}
                >
                  {stop.markerNumber}
                </text>
              </g>
            )
          })}
        </svg>

        <div className="tt-route-map__footer-overlay">
          <p className="tt-route-map__drag-hint">Drag to pan · Click markers to inspect stops</p>
          <span className="tt-route-map__attribution">
            {tileStatus === 'ready'
              ? '© OpenStreetMap contributors'
              : 'Interactive Vector Atlas · Keyless Map Mode'}
          </span>
        </div>
      </div>

      {/* Selected Stop Inspector Card */}
      {activeStop && (
        <div className="tt-map-inspector">
          <div className="tt-map-inspector__thumb">
            <EditorialImage
              src={activeStop.image}
              fallbackSrc={activeStop.fallbackImage}
              alt={activeStop.title}
            />
          </div>

          <div className="tt-map-inspector__body">
            <div className="tt-map-inspector__badges">
              <span
                className="tt-map-inspector__num"
                style={{ backgroundColor: activeStop.dayColor }}
              >
                {mode === 'discovery' ? `Spot #${activeStop.markerNumber}` : `Stop #${activeStop.markerNumber}`}
              </span>
              <span className="tt-map-inspector__day">
                {mode === 'discovery'
                  ? activeStop.category || 'Attraction'
                  : `Day ${activeStop.dayNumber} · ${activeStop.slot}`}
              </span>
            </div>

            <h4>{activeStop.title}</h4>
            <p className="tt-map-inspector__loc">
              <MapPin size={13} strokeWidth={1.8} aria-hidden="true" />
              <span>{activeStop.areaLabel || activeStop.locationLabel}</span>
            </p>

            <div className="tt-map-inspector__meta">
              {activeStop.visitDuration && (
                <span>
                  <Clock size={13} strokeWidth={1.8} aria-hidden="true" />
                  {activeStop.visitDuration}
                </span>
              )}
              {typeof activeStop.estimatedCostInr === 'number' && (
                <span className="tt-map-inspector__cost">
                  {activeStop.estimatedCostInr === 0
                    ? 'Free public entry'
                    : `Est. ${formatPrice(activeStop.estimatedCostInr)} / person`}
                </span>
              )}
              {activeStop.transitToNext && (
                <span>
                  Next leg: {activeStop.transitToNext.distanceLabel} ·{' '}
                  {activeStop.transitToNext.durationLabel}
                </span>
              )}
            </div>
          </div>

          {activeStop.attractionSlug && (
            <Link to={`/attractions/${activeStop.attractionSlug}`} className="tt-map-inspector__link">
              <span>Attraction Guide</span>
              <ArrowRight size={14} strokeWidth={1.85} aria-hidden="true" />
            </Link>
          )}
        </div>
      )}
    </div>
  )
}
