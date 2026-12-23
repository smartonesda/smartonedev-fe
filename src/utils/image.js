/**
 * Optimizes Cloudinary image URLs with automatic format (WebP/AVIF),
 * automatic quality, and width constraints without affecting non-Cloudinary URLs.
 */
const CLOUDINARY_UPLOAD_RE = /^(https:\/\/res\.cloudinary\.com\/[^/]+\/image\/upload\/)(.*)$/

export function optimizeImageUrl(url, { width = 720, quality = 'auto' } = {}) {
  if (!url || typeof url !== 'string') return url
  const match = CLOUDINARY_UPLOAD_RE.exec(url)
  if (!match) return url

  const [, prefix, rest] = match
  // Skip if transformations are already applied before the version/public_id segment
  if (/^(?:[a-z]+_[^/,]+,?)+(?=\/)/i.test(rest)) {
    return url
  }

  return `${prefix}f_auto,q_${quality},c_limit,w_${width}/${rest}`
}

export function buildImageSrcset(url, widths = [400, 720, 1080]) {
  if (!url || typeof url !== 'string' || !CLOUDINARY_UPLOAD_RE.test(url)) {
    return undefined
  }
  return widths.map((w) => `${optimizeImageUrl(url, { width: w })} ${w}w`).join(', ')
}
