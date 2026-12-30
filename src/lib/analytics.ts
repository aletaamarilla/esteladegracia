export const GA_MEASUREMENT_ID = 'G-7MWWKM28X2'

// Analytics only runs on the real site, so local and preview visits are never counted.
const PRODUCTION_HOST = 'www.esteladegraciapsi.com'

const CONSENT_KEY = 'cookie_consent'
const CONSENT_DURATION_MS = 365 * 24 * 60 * 60 * 1000

export type ConsentChoice = 'accepted' | 'rejected'

declare global {
  interface Window {
    dataLayer?: unknown[]
    gtag?: (...args: unknown[]) => void
  }
}

export function getConsent(): ConsentChoice | null {
  try {
    const stored = JSON.parse(localStorage.getItem(CONSENT_KEY) ?? 'null')
    const isValid = stored?.choice === 'accepted' || stored?.choice === 'rejected'
    const isExpired = Date.now() - stored?.date > CONSENT_DURATION_MS
    return isValid && !isExpired ? stored.choice : null
  } catch {
    return null
  }
}

export function setConsent(choice: ConsentChoice) {
  try {
    localStorage.setItem(CONSENT_KEY, JSON.stringify({ choice, date: Date.now() }))
  } catch {
    // Storage may be blocked: the choice still applies to the current page.
  }
  applyConsent(choice)
}

export function applyConsent(choice: ConsentChoice | null) {
  const isAccepted = choice === 'accepted'
  ;(window as unknown as Record<string, unknown>)[`ga-disable-${GA_MEASUREMENT_ID}`] = !isAccepted

  if (isAccepted) loadAnalytics()
  else deleteAnalyticsCookies()
}

export function trackEvent(name: string) {
  window.gtag?.('event', name)
}

// An article's URL and title can reveal a health problem, so Google only gets the page type.
function neutralPage() {
  const path = window.location.pathname
  if (path.startsWith('/blog/')) return '/blog/articulo'
  if (path.startsWith('/servicios/')) return '/servicios/detalle'
  return path
}

// Keeps "came from Google" or "came from Instagram" without the internal page visited before.
function externalReferrer() {
  const origin = /^https?:\/\/[^/]+/.exec(document.referrer)?.[0] ?? ''
  return origin === window.location.origin ? '' : origin
}

function loadAnalytics() {
  if (window.gtag || window.location.hostname !== PRODUCTION_HOST) return

  window.dataLayer = window.dataLayer ?? []
  window.gtag = function () {
    // gtag.js only understands the `arguments` object, not an array.
    window.dataLayer!.push(arguments)
  }

  window.gtag('consent', 'default', {
    analytics_storage: 'granted',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
  })
  // gtag.js sends its first page view as soon as it starts and ignores these values if they
  // come in 'config', so they must be set before 'js'.
  window.gtag('set', {
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
    page_location: window.location.origin + neutralPage(),
    page_title: neutralPage(),
    page_referrer: externalReferrer(),
  })
  window.gtag('js', new Date())
  window.gtag('config', GA_MEASUREMENT_ID)

  const script = document.createElement('script')
  script.async = true
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`
  document.head.append(script)
}

function deleteAnalyticsCookies() {
  const names = document.cookie
    .split(';')
    .map((cookie) => cookie.split('=')[0].trim())
    .filter((name) => name === '_ga' || name.startsWith('_ga_'))
  const rootDomain = window.location.hostname.replace(/^www\./, '')

  for (const name of names) {
    document.cookie = `${name}=; Max-Age=0; path=/`
    document.cookie = `${name}=; Max-Age=0; path=/; domain=.${rootDomain}`
  }
}
