import { useEffect, useState } from 'react'
import { translations } from './translations'

const BRAND = 'ULTM8'
const CONTACT_EMAIL = 'ULTM8SE@GMAIL.COM'
const INSTAGRAM_URL = 'https://www.instagram.com/ultm8.se/'

const SOCIALS = [
  { name: 'Instagram', url: INSTAGRAM_URL, ig: true },
  { name: 'TikTok', url: 'https://www.tiktok.com/@ultm8.se', d: 'M19.600 6.300a4.800 4.800 0 01-3.800-4.300h-3.400v13.300a2.900 2.900 0 11-2-2.800V8.900a6.300 6.300 0 105.400 6.200V9a8.100 8.100 0 004.700 1.500V7.100c-.3 0-.6-.4-.9-.8z' },
  { name: 'Facebook', url: 'https://www.facebook.com/profile.php?id=61596360104000', d: 'M24 12a12 12 0 10-13.900 11.900v-8.400H7.100V12h3V9.400c0-3 1.800-4.700 4.500-4.700 1.300 0 2.700.2 2.700.2v3h-1.500c-1.500 0-2 .9-2 1.900V12h3.400l-.5 3.500h-2.900v8.400A12 12 0 0024 12z' },
]

function Socials({ size = 'w-10 h-10' }) {
  return (
    <div className="flex gap-2 md:gap-3 justify-center">
      {SOCIALS.map(s => (
        <a key={s.name} href={s.url} target="_blank" rel="noopener noreferrer" aria-label={s.name} title={s.name}
          className={`${size} rounded-full border border-white/20 flex items-center justify-center text-white/70 hover:text-white hover:border-fuchsia-500 hover:bg-white/10 transition`}>
          {s.ig ? (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-1/2 h-1/2">
              <rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.500" cy="6.500" r="1" fill="currentColor" stroke="none" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-1/2 h-1/2"><path d={s.d} /></svg>
          )}
        </a>
      ))}
    </div>
  )
}

const TICKER = ['WEAR YOUR MESSAGE', 'FULL COLOR LED', 'BLUETOOTH APP', 'ANDROID & iOS', 'RECHARGEABLE', 'WATER-RESISTANT']

export default function App() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [cat, setCat] = useState('All')
  const [q, setQ] = useState('')
  const [open, setOpen] = useState(null)
  const [img, setImg] = useState(0)

  const [lang, setLang] = useState('sv')
  const t = translations[lang]

  useEffect(() => {
    fetch('/products.json').then(r => r.json()).then(setProducts).catch(() => {}).finally(() => setLoading(false))
  }, [])

  useEffect(() => {
    const onKey = e => e.key === 'Escape' && setOpen(null)
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = open ? 'hidden' : ''
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const cats = ['All', ...new Set(products.map(p => p.category))]
  const shown = products.filter(p => (cat === 'All' || p.category === cat) && p.name.toLowerCase().includes(q.trim().toLowerCase()))
  const show = p => { setOpen(p); setImg(0) }

  return (
    <div className="min-h-screen bg-[#07070d] text-white overflow-x-hidden">
      
      {/* --- HEADER (تم تعديله للموبايل) --- */}
      <header className="sticky top-0 z-30 backdrop-blur bg-[#07070d]/80 border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          
          {/* اللوجو + اسم الشركة */}
          <a href="#top" className="flex items-center gap-2 group shrink-0">
            <img 
              src="/images/logo.png" 
              alt="ULTM8 Logo" 
              className="h-8 md:h-10 w-auto object-contain transition-transform group-hover:scale-110" 
            />
            {/* الاسم يختفي في الموبايل عشان ميزنقش */}
            <span className="font-black tracking-widest text-base md:text-lg text-neon hidden sm:block">{BRAND}</span>
          </a>
          
          {/* روابط التنقل ومبدل اللغة */}
          <nav className="flex items-center gap-2 md:gap-5 text-xs md:text-sm text-white/70">
            {/* اللينكات تظهر بس في الشاشات الكبيرة */}
            <a href="#products" className="hover:text-white transition hidden md:block">{t.navProducts}</a>
            <a href="#contact" className="hover:text-white transition hidden md:block">{t.navContact}</a>
            
            {/* مبدل اللغة */}
            <div className="flex items-center gap-1 text-[10px] md:text-xs border border-white/20 rounded-full p-1">
              <button onClick={() => setLang('sv')} className={`px-2 py-1 rounded-full transition ${lang === 'sv' ? 'bg-white text-black font-bold' : 'hover:text-white'}`}>SV</button>
              <button onClick={() => setLang('en')} className={`px-2 py-1 rounded-full transition ${lang === 'en' ? 'bg-white text-black font-bold' : 'hover:text-white'}`}>EN</button>
            </div>

            {/* أيقونات السوشيال تظهر بس في الشاشات الكبيرة */}
            <span className="hidden sm:block ml-2"><Socials size="w-7 h-7 md:w-8 md:h-8" /></span>
          </nav>
        </div>
      </header>

      {/* Social Media Price Banner */}
      <div className="bg-gradient-to-r from-fuchsia-600 to-cyan-500 text-white text-center py-2.5 px-4 text-sm font-semibold flex flex-wrap justify-center items-center gap-2">
        <span>{t.priceBanner1}</span>
        <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="bg-black/30 hover:bg-black/50 px-3 py-1 rounded-full underline decoration-white/50 underline-offset-4 transition">
          Instagram
        </a>
      </div>

      {/* Hero Section */}
      <section id="top" className="relative led-grid">
        <div className="absolute -top-24 left-1/4 w-96 h-96 bg-fuchsia-600/30 blur-[120px] rounded-full" />
        <div className="absolute top-40 right-1/4 w-96 h-96 bg-cyan-500/30 blur-[120px] rounded-full" />
        <div className="relative max-w-6xl mx-auto px-4 py-20 md:py-28 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <p className="inline-block text-xs tracking-[.3em] text-cyan-300 border border-cyan-300/40 rounded-full px-4 py-1 mb-6">{t.heroBadge}</p>
            <h1 className="text-5xl md:text-7xl font-black leading-[1.05]">
              {t.heroTitle1} <span className="text-neon">{t.heroTitle2}</span>
            </h1>
            <p className="mt-6 text-white/60 text-lg max-w-md">
              {t.heroDesc}
            </p>
            <a href="#products" className="inline-block mt-8 px-7 py-3 rounded-full font-semibold bg-gradient-to-r from-cyan-400 via-fuchsia-500 to-pink-500 hover:scale-105 transition">
              {t.heroBtn}
            </a>
          </div>
          <div className="relative flex justify-center mt-12 md:mt-0">
            <div className="absolute inset-8 bg-gradient-to-tr from-fuchsia-500/40 to-cyan-400/40 blur-3xl rounded-full" />
            {/* تصغير الصور في الموبايل عشان متطلعش برة الشاشة */}
            <img src="/images/bag-emoji.jpg" alt="LED backpack" className="floaty relative w-64 md:w-96 rounded-3xl shadow-2xl shadow-fuchsia-500/30" />
            <img src="/images/cap-newyear.jpg" alt="LED cap" className="floaty absolute -bottom-6 -left-2 md:left-0 w-24 md:w-40 rounded-2xl border border-white/20 shadow-xl" style={{ animationDelay: '1s' }} />
            <img src="/images/collar-2.jpg" alt="LED collar" className="floaty absolute -top-4 -right-2 md:right-0 w-20 md:w-36 rounded-2xl border border-white/20 shadow-xl" style={{ animationDelay: '2s' }} />
          </div>
        </div>
      </section>

      {/* LED ticker */}
      <div className="border-y border-white/10 bg-black py-3 overflow-hidden">
        <div className="marquee flex w-max whitespace-nowrap font-mono tracking-[.25em] text-sm">
          {[...TICKER, ...TICKER, ...TICKER, ...TICKER].map((t, i) => (
            <span key={i} className="mx-6" style={{ color: ['#22d3ee', '#ec4899', '#facc15', '#4ade80'][i % 4] }}>● {t}</span>
          ))}
        </div>
      </div>

      {/* Products */}
      <main id="products" className="max-w-6xl mx-auto px-4 py-20">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-black">{t.productsTitle} <span className="text-neon">{t.productsTitleSpan}</span></h2>
          <p className="text-white/50 mt-2">{t.productsSub}</p>
        </div>

        <input value={q} onChange={e => setQ(e.target.value)} placeholder={t.searchPlaceholder}
          className="block mx-auto mb-6 w-full max-w-md px-5 py-3 rounded-full bg-white/5 border border-white/15 text-white placeholder-white/40 outline-none focus:border-fuchsia-500" />
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {cats.map(c => (
            <button key={c} onClick={() => setCat(c)}
              className={`px-5 py-2 rounded-full text-sm border transition ${cat === c ? 'bg-white text-black border-white' : 'border-white/20 text-white/70 hover:border-white/60'}`}>
              {c}
            </button>
          ))}
        </div>

        {loading ? <p className="text-center text-white/50">{t.loading}</p>
          : shown.length === 0 ? <p className="text-center text-white/50">{t.noProducts}</p>
          : (
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8">
            {shown.map(p => (
              <button key={p.id} onClick={() => show(p)} className="card-glow text-left rounded-[1.25rem] group">
                <div className="relative z-10 m-[1px] rounded-[1.2rem] bg-[#0f0f1a] overflow-hidden">
                  <div className="aspect-square bg-white overflow-hidden">
                    <img src={p.images[0]} alt={p.name} loading="lazy" className={`w-full h-full ${p.fit === 'contain' ? 'object-contain p-3' : 'object-cover'} group-hover:scale-105 transition duration-500`} />
                  </div>
                  <div className="p-3 md:p-5">
                    <span className="text-xs tracking-widest text-cyan-300 uppercase">{p.category}</span>
                    <h3 className="text-base md:text-xl font-bold mt-1">{p.name}</h3>
                    <p className="text-white/50 text-xs md:text-sm mt-1">{p.tagline}</p>
                    <span className="inline-block mt-3 text-sm text-white/60 group-hover:text-white">{t.viewDetails}</span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}
      </main>

      {/* Features */}
      <section className="border-y border-white/10 led-grid">
        <div className="max-w-6xl mx-auto px-4 py-14 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {t.features.map(([i, text]) => (
            <div key={text} className="rounded-2xl bg-white/5 border border-white/10 p-6">
              <div className="text-4xl">{i}</div>
              <p className="mt-3 font-semibold">{text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="max-w-3xl mx-auto px-4 py-20 text-center">
        <h2 className="text-3xl font-black">{t.contactTitle1} <span className="text-neon">{t.contactTitle2}</span></h2>
        <p className="text-white/50 mt-3">{t.contactDesc}</p>
        <a href={`mailto:${CONTACT_EMAIL}`} className="inline-block mt-6 px-7 py-3 rounded-full font-semibold bg-white text-black hover:scale-105 transition">
          {CONTACT_EMAIL}
        </a>
        <p className="text-white/40 text-sm mt-10 mb-4">{t.followUs}</p>
        <Socials size="w-12 h-12" />
      </section>

      {/* Footer */}
      <footer className="text-center text-white/30 text-sm py-10 border-t border-white/10 flex flex-col items-center justify-center gap-4">
        <img src="/images/logo.png" alt="ULTM8 Logo" className="h-16 w-auto opacity-60 hover:opacity-100 transition duration-300" />
        <p>© {new Date().getFullYear()} {BRAND}. {t.rights}</p>
      </footer>

      {/* Modal */}
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm" onClick={() => setOpen(null)}>
          <div className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-3xl bg-[#0f0f1a] border border-white/10 grid md:grid-cols-2" onClick={e => e.stopPropagation()}>
            <button onClick={() => setOpen(null)} className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-black/60 text-white hover:bg-white hover:text-black" aria-label="Close">✕</button>
            <div className="bg-white">
              <img src={open.images[img]} alt={open.name} className={`w-full aspect-square ${open.fit === 'contain' ? 'object-contain p-4' : 'object-cover'}`} />
              {open.images.length > 1 && (
                <div className="flex gap-2 p-3 bg-[#0f0f1a]">
                  {open.images.map((s, i) => (
                    <button key={s} onClick={() => setImg(i)} className={`w-16 h-16 rounded-lg overflow-hidden border-2 ${i === img ? 'border-fuchsia-500' : 'border-transparent opacity-60'}`}>
                      <img src={s} alt="" className="w-full h-full object-cover bg-white" />
                    </button>
                  ))}
                </div>
              )}
            </div>
            <div className="p-6 md:p-8">
              <span className="text-xs tracking-widest text-cyan-300 uppercase">{open.category}</span>
              <h3 className="text-3xl font-black mt-1">{open.name}</h3>
              <p className="text-neon font-semibold mt-1">{open.tagline}</p>
              <p className="text-white/70 mt-4">{open.description}</p>
              {open.powerbank && (
                <div className="mt-5 rounded-xl border border-cyan-400/30 bg-cyan-400/10 px-4 py-3 text-sm text-cyan-100">
                  {t.modalPowerbank}
                </div>
              )}
              {open.features && (
                <ul className="mt-5 space-y-2 text-sm text-white/80">
                  {open.features.map(f => <li key={f}>{f}</li>)}
                </ul>
              )}
              {open.specs && (
                <dl className="mt-5 text-sm divide-y divide-white/10 border border-white/10 rounded-xl">
                  {Object.entries(open.specs).map(([k, v]) => (
                    <div key={k} className="flex justify-between gap-4 px-4 py-2">
                      <dt className="text-white/50">{k}</dt><dd className="text-right">{v}</dd>
                    </div>
                  ))}
                </dl>
              )}
              {open.variants && (
                <div className="mt-5">
                  <p className="text-sm font-semibold mb-2">{t.modalAvailable}</p>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    {open.variants.map(v => (
                      <div key={v.model} className="rounded-lg bg-white/5 border border-white/10 px-3 py-2">
                        <span className="font-semibold">{v.model}</span><br /><span className="text-white/50">{v.size}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              
              <div className="mt-6 flex flex-col gap-3">
                <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer"
                  className="inline-block px-6 py-3 rounded-full font-semibold bg-gradient-to-r from-fuchsia-500 to-pink-500 text-center hover:scale-105 transition">
                  {t.modalPriceBtn}
                </a>
                <a href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('Question about ' + open.name)}`}
                  className="inline-block px-6 py-3 rounded-full font-semibold bg-white/10 text-white text-center hover:bg-white/20 transition border border-white/20">
                  {t.modalAskBtn}
                </a>
              </div>

            </div>
          </div>
        </div>
      )}
    </div>
  )
}
