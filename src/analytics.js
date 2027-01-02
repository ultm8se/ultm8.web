// analytics.js — Google Analytics 4 helpers for ultm8.se
// PREPARED ONLY — NOT PUBLISHED. Replace the placeholder ID after the user
// approves creating the GA4 property and Google issues the real Measurement ID.
// The gtag.js loader + Consent Mode defaults live in index.html (must run
// before any other Google tag). This module only sends events / consent updates.

export const GA_MEASUREMENT_ID = 'G-CJTKCE78RH' // TODO: real ID from GA4, after user approval

export function gtag() {
  if (typeof window !== 'undefined') {
    window.dataLayer = window.dataLayer || []
    window.dataLayer.push(arguments)
  }
}

// Called by the cookie banner when the visitor chooses.
export function setAnalyticsConsent(granted) {
  gtag('consent', 'update', {
    analytics_storage: granted ? 'granted' : 'denied',
    ad_storage: 'denied', // we run no ads; ad storage stays off either way
    ad_user_data: 'denied',
    ad_personalization: 'denied',
  })
  try {
    localStorage.setItem('ultm8-cookie-consent', granted ? 'granted' : 'denied')
  } catch (e) {}
}

export function getStoredConsent() {
  try {
    return localStorage.getItem('ultm8-cookie-consent')
  } catch (e) {
    return null
  }
}

// Called on the "Köp nu" click on a product page: remember what is being
// bought, because the Stripe-hosted checkout and the /tack page do not tell
// us which product was purchased.
export function rememberPurchase(product) {
  if (!product || !product.price) return
  try {
    localStorage.setItem(
      'ultm8-last-purchase',
      JSON.stringify({
        item_id: 'ULTM8-' + product.id,
        item_name: product.name_sv || product.name,
        price: product.price,
        currency: 'SEK',
        saved_at: Date.now(),
      })
    )
  } catch (e) {}
}

// Called once on /tack. transaction_id = Stripe session_id, so GA4
// deduplicates if the buyer reloads the thank-you page.
// Returns true only when an event was actually sent.
export function trackPurchaseFromStorage(sessionId) {
  if (!sessionId) return false
  let saved = null
  try {
    saved = JSON.parse(localStorage.getItem('ultm8-last-purchase') || 'null')
  } catch (e) {}
  if (!saved || !saved.price) return false
  // Guard against double-firing for the same Stripe session in this browser.
  const sentKey = 'ultm8-purchase-sent-' + sessionId
  try {
    if (localStorage.getItem(sentKey)) return false
  } catch (e) {}
  gtag('event', 'purchase', {
    transaction_id: sessionId,
    value: saved.price,
    currency: saved.currency || 'SEK',
    items: [
      {
        item_id: saved.item_id,
        item_name: saved.item_name,
        price: saved.price,
        quantity: 1,
      },
    ],
  })
  try {
    localStorage.setItem(sentKey, '1')
    localStorage.removeItem('ultm8-last-purchase')
  } catch (e) {}
  return true
}
