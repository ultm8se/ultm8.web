import { useEffect, useState } from 'react'
import { getStoredConsent, setAnalyticsConsent } from './analytics.js'

// Simple cookie-consent bar for ultm8.se.
// GA4 in Sweden/EU must not track before consent: index.html sets Consent
// Mode defaults to "denied", and this bar is the only thing that can turn
// analytics_storage on. Shown once, fixed at the bottom, until the visitor
// chooses. The choice is remembered in localStorage ('ultm8-cookie-consent').
export default function CookieConsent() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (!getStoredConsent()) setVisible(true)
  }, [])

  if (!visible) return null

  const choose = (granted) => {
    setAnalyticsConsent(granted)
    setVisible(false)
  }

  return (
    <div className="fixed bottom-0 inset-x-0 z-[100] p-3 sm:p-4">
      <div className="max-w-3xl mx-auto flex flex-col sm:flex-row items-center gap-3 rounded-2xl border border-white/15 bg-[#0f0f1a]/95 backdrop-blur px-5 py-4 shadow-2xl">
        <p className="text-sm text-white/80 text-center sm:text-left">
          Vi använder cookies för att se vilka produkter som är populära och
          förbättra butiken. Du väljer själv. / We use cookies to see which
          products are popular and improve the shop. Your choice.
        </p>
        <div className="flex gap-2 shrink-0">
          <button
            onClick={() => choose(false)}
            className="px-4 py-2 rounded-full text-sm font-semibold bg-white/10 hover:bg-white/20 border border-white/20 transition"
          >
            Avvisa
          </button>
          <button
            onClick={() => choose(true)}
            className="px-4 py-2 rounded-full text-sm font-bold bg-green-500 hover:bg-green-400 text-white transition"
          >
            Acceptera
          </button>
        </div>
      </div>
    </div>
  )
}
