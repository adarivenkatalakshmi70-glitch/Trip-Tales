import { DEMO_ATTRACTION_REVIEWS } from '../data/demoReviewsCatalog'
import { apiClient, extractApiErrorMessage, isBackendUnavailable, STORAGE_KEYS } from './apiClient'

const ILLUSTRATIVE_REVIEWERS = [
  { name: 'Debanjana Sengupta', origin: 'Kolkata, West Bengal', type: 'Couple', month: 'November 2025' },
  { name: 'Karthikeya Reddy', origin: 'Hyderabad, Telangana', type: 'Family', month: 'December 2025' },
  { name: 'Sukhmani Grewal', origin: 'Chandigarh', type: 'Friends', month: 'January 2026' },
  { name: 'Anirudh Kulkarni', origin: 'Pune, Maharashtra', type: 'Solo', month: 'February 2026' },
  { name: 'Revathi Nair', origin: 'Kochi, Kerala', type: 'Couple', month: 'October 2025' },
  { name: 'Bikramjit Borah', origin: 'Guwahati, Assam', type: 'Family', month: 'December 2025' },
  { name: 'Meenakshi Sundaram', origin: 'Chennai, Tamil Nadu', type: 'Couple', month: 'January 2026' },
  { name: 'Parthasarathi Panda', origin: 'Bhubaneswar, Odisha', type: 'Friends', month: 'February 2026' },
  { name: 'Sophie Vermeulen', origin: 'Utrecht, Netherlands', type: 'Solo', month: 'November 2025' },
  { name: 'Daniel Takahashi', origin: 'Osaka, Japan', type: 'Couple', month: 'January 2026' },
]

function hashSlug(str) {
  let h = 0
  for (let i = 0; i < str.length; i += 1) {
    h = (h * 31 + str.charCodeAt(i)) >>> 0
  }
  return h
}

function buildIllustrativeDemoReviews(slug, subjectName) {
  const cleanName = subjectName || slug.replace(/-/g, ' ')
  const seed = hashSlug(slug)
  const first = ILLUSTRATIVE_REVIEWERS[seed % ILLUSTRATIVE_REVIEWERS.length]
  const second = ILLUSTRATIVE_REVIEWERS[(seed + 3) % ILLUSTRATIVE_REVIEWERS.length]

  return [
    {
      id: `demo-auto-${slug}-1`,
      attractionSlug: slug,
      authorName: first.name,
      authorOrigin: first.origin,
      rating: 5,
      title: `Morning hours offered the calmest atmosphere at ${cleanName}`,
      body: `Illustrative preview note: Arriving shortly after opening kept pedestrian walkways easy to explore at our own pace. Spending 2–3 unhurried hours around ${cleanName} made photography and nearby local food stops straightforward.`,
      visitedWhen: first.month,
      travelType: first.type,
      createdAt: '2026-02-14T09:15:00Z',
      helpfulCount: 6 + (seed % 7),
      photos: [],
      isDemoSample: true,
    },
    {
      id: `demo-auto-${slug}-2`,
      attractionSlug: slug,
      authorName: second.name,
      authorOrigin: second.origin,
      rating: 4,
      title: `Well worth pairing with neighbouring sights around ${cleanName}`,
      body: `Illustrative preview note: Comfortable footwear and carrying water helped on longer stretches. Mid-afternoon tends to get livelier with domestic families, so booking early transit connections saved waiting time.`,
      visitedWhen: second.month,
      travelType: second.type,
      createdAt: '2026-01-22T14:40:00Z',
      helpfulCount: 3 + (seed % 5),
      photos: [],
      isDemoSample: true,
    },
  ]
}

export const REVIEW_SORT_OPTIONS = [
  { id: 'relevant', label: 'Most Relevant' },
  { id: 'newest', label: 'Newest' },
  { id: 'highest', label: 'Highest Rated' },
  { id: 'lowest', label: 'Lowest Rated' },
]

export const REPORT_REASONS = [
  { id: 'inaccurate', label: 'Inaccurate location or factual details' },
  { id: 'spam', label: 'Spam or promotional content' },
  { id: 'off-topic', label: 'Off-topic / unrelated to this place' },
  { id: 'inappropriate', label: 'Inappropriate or abusive language' },
]

function readJsonMap(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    if (!raw) return fallback
    const parsed = JSON.parse(raw)
    return parsed ?? fallback
  } catch {
    return fallback
  }
}

function writeJsonValue(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
    return true
  } catch {
    return false
  }
}

function normalizeReview(raw, votesMap = {}, reportsMap = {}) {
  const id = String(raw.id)
  const votedHelpful = Boolean(votesMap[id])
  const baseHelpful = Number(raw.helpfulCount ?? raw.helpful_count ?? 0)
  const reportEntry = reportsMap[id] || null

  return {
    id,
    attractionSlug: raw.attractionSlug || raw.attraction_slug || '',
    authorName: raw.authorName || raw.author_name || 'Guest Demo Contributor',
    authorOrigin: raw.authorOrigin || raw.author_origin || 'India',
    rating: Math.min(5, Math.max(1, Number(raw.rating || 5))),
    title: String(raw.title || '').trim(),
    body: String(raw.body || raw.comment || '').trim(),
    visitedWhen: raw.visitedWhen || raw.visited_when || 'Recent Visit',
    travelType: raw.travelType || raw.travel_type || 'Leisure',
    createdAt: raw.createdAt || raw.created_at || new Date().toISOString(),
    helpfulCount: baseHelpful + (votedHelpful ? 1 : 0),
    votedHelpful,
    reportInfo: reportEntry,
    photos: Array.isArray(raw.photos) ? raw.photos : [],
    isDemoSample: Boolean(raw.isDemoSample),
    isLocalSubmission: Boolean(raw.isLocalSubmission),
  }
}

/**
 * Fetch reviews for an attraction or aggregate across multiple attraction slugs for a destination page.
 */
export async function fetchAttractionReviews(attractionSlug, options = {}) {
  const slug = String(attractionSlug || '').trim().toLowerCase()
  const extraSlugs = Array.isArray(options.extraSlugs)
    ? options.extraSlugs.map((s) => String(s).trim().toLowerCase()).filter(Boolean)
    : []
  const slugSet = new Set([slug, ...extraSlugs])
  const votesMap = readJsonMap(STORAGE_KEYS.reviewVotesDb, {})
  const reportsMap = readJsonMap(STORAGE_KEYS.reviewReportsDb, {})

  try {
    const response = await apiClient.get(`/community/attractions/${slug}/reviews/`)
    const rawList = Array.isArray(response.data)
      ? response.data
      : response.data?.results || []
    const items = rawList.map((r) => normalizeReview(r, votesMap, reportsMap))
    return { items, mode: 'api' }
  } catch (error) {
    if (!isBackendUnavailable(error)) {
      throw new Error(extractApiErrorMessage(error, 'Unable to load community reviews.'), {
        cause: error,
      })
    }

    const localSubmitted = readJsonMap(STORAGE_KEYS.reviewsDb, []).filter((r) =>
      slugSet.has(String(r.attractionSlug).toLowerCase()),
    )
    const seededDemo = DEMO_ATTRACTION_REVIEWS.filter((r) =>
      slugSet.has(String(r.attractionSlug).toLowerCase()),
    )

    const baseDemo =
      seededDemo.length > 0
        ? seededDemo
        : buildIllustrativeDemoReviews(slug, options.displayName)

    const items = [...localSubmitted, ...baseDemo].map((r) =>
      normalizeReview(r, votesMap, reportsMap),
    )

    return { items, mode: 'local-preview' }
  }
}

/**
 * Submit a traveller review with optional compressed photo previews.
 */
export async function submitAttractionReview({
  attractionSlug,
  rating,
  title,
  body,
  authorName,
  authorOrigin,
  travelType,
  visitedWhen,
  photos = [],
}) {
  const slug = String(attractionSlug || '').trim().toLowerCase()
  const payload = {
    id: `local-rev-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    attractionSlug: slug,
    rating: Number(rating),
    title: title.trim(),
    body: body.trim(),
    authorName: authorName.trim() || 'Guest Demo Contributor',
    authorOrigin: authorOrigin.trim() || 'India',
    travelType: travelType || 'Leisure',
    visitedWhen: visitedWhen.trim() || 'Recent Visit',
    createdAt: new Date().toISOString(),
    helpfulCount: 0,
    photos,
    isDemoSample: false,
    isLocalSubmission: true,
  }

  try {
    const response = await apiClient.post(`/community/attractions/${slug}/reviews/`, {
      rating: payload.rating,
      title: payload.title,
      body: payload.body,
      author_name: payload.authorName,
      author_origin: payload.authorOrigin,
      travel_type: payload.travelType,
      visited_when: payload.visitedWhen,
      photos: payload.photos,
    })
    return {
      review: normalizeReview(response.data),
      mode: 'api',
    }
  } catch (error) {
    if (!isBackendUnavailable(error)) {
      throw new Error(extractApiErrorMessage(error, 'Unable to submit review.'), {
        cause: error,
      })
    }

    const existing = readJsonMap(STORAGE_KEYS.reviewsDb, [])
    const updated = [payload, ...existing]
    const savedOk = writeJsonValue(STORAGE_KEYS.reviewsDb, updated)
    if (!savedOk) {
      throw new Error('Local browser storage is full. Please remove photos or try fewer images.', {
        cause: error,
      })
    }
    return {
      review: normalizeReview(payload, readJsonMap(STORAGE_KEYS.reviewVotesDb, {}), {}),
      mode: 'local-preview',
    }
  }
}

/**
 * Toggle helpful vote on a review (persisted locally + Django API hook).
 */
export async function toggleReviewHelpful(reviewId, currentlyVoted) {
  const id = String(reviewId)
  const votesMap = readJsonMap(STORAGE_KEYS.reviewVotesDb, {})
  const nextVoted = !currentlyVoted

  if (nextVoted) {
    votesMap[id] = true
  } else {
    delete votesMap[id]
  }
  writeJsonValue(STORAGE_KEYS.reviewVotesDb, votesMap)

  try {
    await apiClient.post(`/community/reviews/${id}/helpful/`, { helpful: nextVoted })
    return { voted: nextVoted, mode: 'api' }
  } catch (error) {
    if (!isBackendUnavailable(error)) {
      throw new Error(extractApiErrorMessage(error, 'Unable to record helpful vote.'), {
        cause: error,
      })
    }
    return { voted: nextVoted, mode: 'local-preview' }
  }
}

/**
 * Report a review with reason & optional note (persisted locally + Django API hook).
 */
export async function reportAttractionReview(reviewId, { reason, notes = '' }) {
  const id = String(reviewId)
  const reportsMap = readJsonMap(STORAGE_KEYS.reviewReportsDb, {})
  const reportInfo = {
    reason,
    notes: notes.trim(),
    reportedAt: new Date().toISOString(),
  }

  reportsMap[id] = reportInfo
  writeJsonValue(STORAGE_KEYS.reviewReportsDb, reportsMap)

  try {
    await apiClient.post(`/community/reviews/${id}/report/`, reportInfo)
    return { reportInfo, mode: 'api' }
  } catch (error) {
    if (!isBackendUnavailable(error)) {
      throw new Error(extractApiErrorMessage(error, 'Unable to submit review report.'), {
        cause: error,
      })
    }
    return { reportInfo, mode: 'local-preview' }
  }
}

export function sortReviews(reviews, sortBy = 'relevant') {
  const copy = [...reviews]

  if (sortBy === 'newest') {
    return copy.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
  }

  if (sortBy === 'highest') {
    return copy.sort((a, b) => {
      if (b.rating !== a.rating) return b.rating - a.rating
      if (b.helpfulCount !== a.helpfulCount) return b.helpfulCount - a.helpfulCount
      return new Date(b.createdAt) - new Date(a.createdAt)
    })
  }

  if (sortBy === 'lowest') {
    return copy.sort((a, b) => {
      if (a.rating !== b.rating) return a.rating - b.rating
      if (b.helpfulCount !== a.helpfulCount) return b.helpfulCount - a.helpfulCount
      return new Date(b.createdAt) - new Date(a.createdAt)
    })
  }

  // 'relevant': weights helpfulness, photo evidence, detailed narrative, and recency
  return copy.sort((a, b) => {
    const scoreA =
      a.helpfulCount * 3 + (a.photos?.length ? 5 : 0) + (a.body.length > 150 ? 2 : 0)
    const scoreB =
      b.helpfulCount * 3 + (b.photos?.length ? 5 : 0) + (b.body.length > 150 ? 2 : 0)
    if (scoreB !== scoreA) return scoreB - scoreA
    return new Date(b.createdAt) - new Date(a.createdAt)
  })
}

export function computeRatingSummary(reviews) {
  const totalCount = reviews.length
  const counts = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 }

  let sum = 0
  for (const r of reviews) {
    const star = Math.min(5, Math.max(1, Math.round(r.rating)))
    counts[star] += 1
    sum += r.rating
  }

  const average = totalCount > 0 ? Number((sum / totalCount).toFixed(1)) : 0
  const distribution = [5, 4, 3, 2, 1].map((star) => ({
    star,
    count: counts[star],
    percentage: totalCount > 0 ? Math.round((counts[star] / totalCount) * 100) : 0,
  }))

  return { average, totalCount, distribution }
}

/**
 * Resize and compress a traveller photo upload safely for instant preview and local persistence.
 */
export function compressImageForReview(file) {
  return new Promise((resolve, reject) => {
    const allowedTypes = ['image/jpeg', 'image/png', 'image/webp']
    if (!allowedTypes.includes(file.type)) {
      reject(new Error('Please upload JPG, PNG, or WebP photos only.'))
      return
    }
    if (file.size > 5 * 1024 * 1024) {
      reject(new Error('Each image must be under 5 MB.'))
      return
    }

    const reader = new FileReader()
    reader.onerror = () => reject(new Error('Could not read selected image file.'))
    reader.onload = () => {
      const img = new Image()
      img.onerror = () => reject(new Error('Invalid image file selected.'))
      img.onload = () => {
        const maxWidth = 720
        const scale = img.width > maxWidth ? maxWidth / img.width : 1
        const canvas = document.createElement('canvas')
        canvas.width = Math.round(img.width * scale)
        canvas.height = Math.round(img.height * scale)

        const ctx = canvas.getContext('2d')
        if (!ctx) {
          resolve({
            src: String(reader.result),
            caption: file.name.replace(/\.[^/.]+$/, ''),
          })
          return
        }

        ctx.drawImage(img, 0, 0, canvas.width, canvas.height)
        const compressedSrc = canvas.toDataURL('image/jpeg', 0.74)
        resolve({
          src: compressedSrc,
          caption: file.name.replace(/\.[^/.]+$/, ''),
        })
      }
      img.src = String(reader.result)
    }
    reader.readAsDataURL(file)
  })
}
