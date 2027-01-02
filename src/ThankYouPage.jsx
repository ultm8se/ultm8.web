import { useEffect, useRef, useState } from 'react'
import { trackPurchaseFromStorage } from './analytics.js'
import { Link } from 'react-router-dom'

const MERCHANT_ID = 5949298702

function estimatedDeliveryDate() {
  const d = new Date()
  d.setDate(d.getDate() + 7)
  return d.toISOString().slice(0, 10)
}

function loadSurveyOptin(params) {
  const render = () => {
    window.gapi.load('surveyoptin', () => {
      window.gapi.surveyoptin.render(params)
    })
  }
  if (window.gapi && window.gapi.load) {
    render()
  } else {
    const s = document.createElement('script')
    s.src = 'https://apis.google.com/js/platform.js'
    s.async = true
    s.defer = true
    s.onload = render
    document.head.appendChild(s)
  }
}

export default function ThankYouPage() {
  const purchaseSent = useRef(false)
  useEffect(() => {
    if (purchaseSent.current) return
    purchaseSent.current = true
    const params = new URLSearchParams(window.location.search)
    trackPurchaseFromStorage(params.get('session_id'))
  }, [])
  const [email, setEmail] = useState('')
  const [done, setDone] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    const params = new URLSearchParams(window.location.search)
    const orderId = params.get('session_id') || 'ULTM8-' + Date.now()
    loadSurveyOptin({
      merchant_id: MERCHANT_ID,
      order_id: orderId,
      email: email.trim(),
      delivery_country: 'SE',
      estimated_delivery_date: estimatedDeliveryDate(),
    })
    setDone(true)
  }

  return (
    <div className="min-h-screen bg-[#07070d] text-white p-4 md:p-10">
      <div className="max-w-2xl mx-auto">
        <div className="mb-6">
          <Link to="/" className="text-cyan-400 hover:text-white transition font-semibold">← Tillbaka till startsidan</Link>
        </div>

        <div className="bg-[#0f0f1a] p-6 md:p-10 rounded-3xl border border-white/10 text-center">
          <img src="/images/logo.png" alt="ULTM8 Logo" className="h-16 w-auto mx-auto mb-6 opacity-80" />
          <h1 className="text-3xl md:text-4xl font-bold mb-4">Tack för din beställning! 🎉</h1>
          <p className="text-white/70 mb-8">
            Din beställning är bekräftad och ett kvitto har skickats av Stripe till din e-postadress.
          </p>
          <p className="text-white/70 mb-8">
            Vi kontaktar dig inom kort för att bestämma leveransen. Frågor? Mejla info@ultm8.se
          </p>

          <div className="border border-white/15 rounded-2xl p-5 md:p-6 text-left">
            <p className="font-semibold mb-3">Vill du betygsätta din upplevelse hos Google? Ange e-postadressen du använde vid köpet:</p>
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="din@epost.se"
                className="flex-1 rounded-full bg-white/5 border border-white/20 px-5 py-3 text-white placeholder-white/40 focus:outline-none focus:border-fuchsia-500"
              />
              <button
                type="submit"
                className="px-7 py-3 rounded-full font-semibold bg-fuchsia-600 hover:bg-fuchsia-500 transition"
              >
                Betygsätt hos Google
              </button>
            </form>
            <div id="gcr-optin"></div>
            {done && (
              <p className="text-emerald-400 mt-4">Tack! Google skickar enkäten till din e-post efter leveransen.</p>
            )}
          </div>

          <p className="text-white/40 text-sm mt-8">Frågor om din beställning? Kontakta oss på INFO@ULTM8.SE eller via DM på Instagram.</p>
        </div>

        <footer className="text-center text-white/30 text-sm py-10">
          <p>© {new Date().getFullYear()} ULTM8. Alla rättigheter förbehållna.</p>
        </footer>
      </div>
    </div>
  )
}
