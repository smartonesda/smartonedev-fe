/**
 * useSeoMeta — composable untuk set <title>, meta description, OG/Twitter tags,
 * canonical URL, robots directive, dan optional JSON-LD per halaman.
 */

const SITE_NAME = 'SmartOneDev'
const SITE_URL = 'https://smartonedev.smkantartika1sda.sch.id'
const DEFAULT_IMAGE = `${SITE_URL}/assets/images/light-smartone.png`
const DYNAMIC_LD_ID = 'smartonedev-dynamic-jsonld'

/**
 * @param {Object} options
 * @param {string} [options.title]       - Judul halaman (ditambah suffix "| SmartOneDev")
 * @param {string} [options.rawTitle]    - Judul lengkap tanpa suffix tambahan
 * @param {string} options.description   - Deskripsi halaman
 * @param {string} [options.image]       - URL OG image (default light-smartone.png)
 * @param {string} [options.type]        - OG type (default: 'website')
 * @param {string} [options.path]        - Path halaman untuk og:url & canonical
 * @param {string} [options.robots]      - Meta robots directive (default: 'index, follow')
 * @param {Object|null} [options.jsonLd] - Optional structured data JSON-LD untuk halaman aktif
 */
export function useSeoMeta({
  title,
  rawTitle,
  description,
  image,
  type = 'website',
  path = '/',
  robots = 'index, follow',
  jsonLd = null,
} = {}) {
  const fullTitle = rawTitle || (title ? `${title} | ${SITE_NAME}` : SITE_NAME)
  const ogImage = image || DEFAULT_IMAGE
  const normalizedPath = path ? (path.startsWith('/') ? path : `/${path}`) : '/'
  const pageUrl = `${SITE_URL}${normalizedPath}`

  const setMeta = (selector, attr, value) => {
    if (value === undefined || value === null) return
    let el = document.querySelector(selector)
    if (!el) {
      el = document.createElement('meta')
      const match = selector.match(/\[([^=]+)="([^"]+)"\]/)
      if (match) el.setAttribute(match[1], match[2])
      document.head.appendChild(el)
    }
    el.setAttribute(attr, value)
  }

  const setLink = (rel, href) => {
    let el = document.querySelector(`link[rel="${rel}"]`)
    if (!el) {
      el = document.createElement('link')
      el.setAttribute('rel', rel)
      document.head.appendChild(el)
    }
    el.setAttribute('href', href)
  }

  // Title
  document.title = fullTitle

  // Primary meta
  setMeta('meta[name="description"]', 'content', description)
  setMeta('meta[name="robots"]', 'content', robots)

  // Open Graph
  setMeta('meta[property="og:title"]', 'content', fullTitle)
  setMeta('meta[property="og:description"]', 'content', description)
  setMeta('meta[property="og:image"]', 'content', ogImage)
  setMeta('meta[property="og:image:alt"]', 'content', fullTitle)
  setMeta('meta[property="og:type"]', 'content', type)
  setMeta('meta[property="og:url"]', 'content', pageUrl)

  // Twitter
  setMeta('meta[name="twitter:title"]', 'content', fullTitle)
  setMeta('meta[name="twitter:description"]', 'content', description)
  setMeta('meta[name="twitter:image"]', 'content', ogImage)
  setMeta('meta[name="twitter:image:alt"]', 'content', fullTitle)

  // Canonical
  setLink('canonical', pageUrl)

  // Dynamic per-page JSON-LD
  const existingLd = document.getElementById(DYNAMIC_LD_ID)
  if (jsonLd) {
    const scriptEl = existingLd || document.createElement('script')
    scriptEl.id = DYNAMIC_LD_ID
    scriptEl.type = 'application/ld+json'
    scriptEl.textContent = JSON.stringify(jsonLd)
    if (!existingLd) document.head.appendChild(scriptEl)
  } else if (existingLd) {
    existingLd.remove()
  }
}
