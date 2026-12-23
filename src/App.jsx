import { useEffect, useState } from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import { translations } from './translations'
import ProductPage from './ProductPage'
import { GOD_JUL_IMG } from './godjul'

const BRAND = 'ULTM8'
const CONTACT_EMAIL = 'INFO@ULTM8.SE'
const CONTACT_EMAIL_2 = 'ULTM8SE@GMAIL.COM'
const INSTAGRAM_URL = 'https://www.instagram.com/ultm8.se/'

const SOCIALS = [
  { name: 'Instagram', url: INSTAGRAM_URL, ig: true },
  { name: 'TikTok', url: 'https://www.tiktok.com/@ultm8.se', d: 'M19.600 6.300a4.800 4.800 0 01-3.800-4.300h-3.400v13.300a2.900 2.900 0 11-2-2.800V8.900a6.300 6.300 0 105.400 6.200V9a8.100 8.100 0 004.700 1.500V7.100c-.3 0-.6-.4-.9-.8z' },
  { name: 'Facebook', url: 'https://www.facebook.com/profile.php?id=61597300407526', d: 'M24 12a12 12 0 10-13.900 11.900v-8.400H7.100V12h3V9.400c0-3 1.800-4.700 4.500-4.700 1.300 0 2.700.2 2.700.2v3h-1.500c-1.500 0-2 .9-2 1.900V12h3.400l-.5 3.500h-2.900v8.400A12 12 0 0024 12z' },
,
  { name: 'Threads', url: 'https://www.threads.com/@ultm8.se', d: 'M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm4.7 7.1c-.3-1.6-1.5-2.6-3.2-2.6-2 0-3.5 1.5-3.5 3.5s1.5 3.5 3.5 3.5c1.2 0 2.2-.5 2.8-1.4l-1.2-.8c-.4.5-1 .8-1.6.8-1.1 0-2-.9-2-2.1s.9-2.1 2-2.1c.8 0 1.4.4 1.7 1.1l1.5-.9z' },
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

// --- الصفحة الرئيسية ---
function HomePage() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [cat, setCat] = useState('All')
  const [q, setQ] = useState('')
  
  const [lang, setLang] = useState('sv')
  const t = translations[lang]

  useEffect(() => {
    fetch('/products.json').then(r => r.json()).then(setProducts).catch(() => {}).finally(() => setLoading(false))
  }, [])

  const cats = ['All', ...new Set(products.map(p => p.category))]
  const shown = products.filter(p => (cat === 'All' || p.category === cat) && (p.name + ' ' + (p.name_sv || '')).toLowerCase().includes(q.trim().toLowerCase()))

  return (
    <div className="min-h-screen bg-[#07070d] text-white overflow-x-hidden">
      
      {/* --- HEADER --- */}
      <header className="sticky top-0 z-30 backdrop-blur bg-[#07070d]/80 border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          
          <Link to="/" className="flex items-center gap-2 group shrink-0">
            <img src="/images/logo.png" alt="ULTM8 Logo" className="h-8 md:h-10 w-auto object-contain transition-transform group-hover:scale-110" />
            <span className="font-black tracking-widest text-base md:text-lg text-neon hidden sm:block">{BRAND}</span>
          </Link>
          
          <nav className="flex items-center gap-2 md:gap-5 text-xs md:text-sm text-white/70">
            <a href="#products" className="hover:text-white transition hidden md:block">{t.navProducts}</a>
            <a href="#contact" className="hover:text-white transition hidden md:block">{t.navContact}</a>
            
            <div className="flex items-center gap-1 text-[10px] md:text-xs border border-white/20 rounded-full p-1">
              <button onClick={() => setLang('sv')} className={`px-2 py-1 rounded-full transition ${lang === 'sv' ? 'bg-white text-black font-bold' : 'hover:text-white'}`}>SV</button>
              <button onClick={() => setLang('en')} className={`px-2 py-1 rounded-full transition ${lang === 'en' ? 'bg-white text-black font-bold' : 'hover:text-white'}`}>EN</button>
            </div>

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

      {/* Christmas Greeting */}
      <section className="max-w-6xl mx-auto px-4 pt-8">
        <img src={GOD_JUL_IMG} alt="God Jul och gott nytt år önskar Ultm8" className="w-full rounded-3xl border border-white/10 shadow-2xl" />
      </section>

      {/* Hero Section */}
      <section id="top" className="relative led-grid">
        <div className="absolute -top-24 left-1/4 w-96 h-96 bg-fuchsia-600/30 blur-[120px] rounded-full" />
        <div className="absolute top-40 right-1/4 w-96 h-96 bg-cyan-500/30 blur-[120px] rounded-full" />
        <div className="relative max-w-6xl mx-auto px-4 py-12 md:py-16 grid md:grid-cols-2 gap-10 items-center">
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
            <img src="/images/bag-emoji.jpg" alt="LED-ryggsäck med egen text i Stockholm" className="floaty relative w-64 md:w-96 rounded-3xl shadow-2xl shadow-fuchsia-500/30" />
            <img src="/images/cap-newyear.jpg" alt="LED-keps med egen text" className="floaty absolute -bottom-6 -left-2 md:left-0 w-24 md:w-40 rounded-2xl border border-white/20 shadow-xl" style={{ animationDelay: '1s' }} />
            <img src="/images/collar-2.jpg" alt="LED-hundhalsband med egen text" className="floaty absolute -top-4 -right-2 md:right-0 w-20 md:w-36 rounded-2xl border border-white/20 shadow-xl" style={{ animationDelay: '2s' }} />
          </div>
        </div>
      </section>

      {/* Vending Machines */}
      <section id="vending-machines" className="border-t border-white/10">
        <div className="max-w-6xl mx-auto px-4 py-12">
          <div className="text-center mb-8">
            <p className="inline-block text-xs tracking-[.3em] text-cyan-300 border border-cyan-300/40 rounded-full px-4 py-1 mb-6">{lang === 'sv' ? 'NYHET' : 'NEW'}</p>
            <h2 className="text-3xl md:text-4xl font-black">Vending <span className="text-neon">Machines</span></h2>
            <p className="text-white/50 mt-3 max-w-2xl mx-auto">{lang === 'sv' ? 'Ultm8 säljer även automatiska försäljningsmaskiner för företag, köpcentrum och offentliga miljöer. Vår första modell är en helautomatisk pizzaautomat.' : 'Ultm8 also sells automatic vending machines for businesses, shopping centres and public venues. Our first model is a fully automatic pizza vending machine.'}</p>
          </div>
          <div className="grid md:grid-cols-2 gap-8 items-stretch">
            <div className="bg-[#0f0f1a] p-4 md:p-8 rounded-3xl border border-white/10">
              <div className="bg-white rounded-xl overflow-hidden">
                <img src="/images/pizza-machine-ultm8.svg" alt={lang === 'sv' ? 'Pizzaautomat som bakar färsk pizza' : 'Pizza vending machine that bakes fresh pizza'} loading="lazy" className="w-full h-auto" />
              </div>
              <div className="mt-6">
                <span className="text-xs tracking-widest text-cyan-300 uppercase">Vending Machines</span>
                <h3 className="text-2xl md:text-3xl font-black mt-2">{lang === 'sv' ? 'Pizzaautomat' : 'Pizza Vending Machine'}</h3>
                <p className="text-white/70 mt-3">{lang === 'sv' ? 'En helautomatisk pizzaautomat som bakar pizzan färsk inne i maskinen och serverar den varm i kartong, på bara några minuter.' : 'A fully automatic pizza vending machine that bakes the pizza fresh inside the machine and serves it hot in a box, in just a few minutes.'}</p>
                <ul className="mt-5 space-y-2 text-sm text-white/80">
                  <li>🍕 {lang === 'sv' ? 'Bakar färskt i maskinen vid 230–250 °C – klar på några minuter' : 'Bakes fresh inside the machine at 230–250 °C – ready in a few minutes'}</li>
                  <li>🌡️ {lang === 'sv' ? 'Självutvecklad varmluftsteknik med AI-styrd temperaturkontroll (±1 °C)' : 'Self-developed hot-air technology with AI temperature control (±1 °C)'}</li>
                  <li>⏱️ {lang === 'sv' ? 'Klar på 180–260 sekunder' : 'Ready in 180–260 seconds'}</li>
                  <li>🕒 {lang === 'sv' ? 'Öppen dygnet runt, 24/7' : 'Open around the clock, 24/7'}</li>
                  <li>📦 {lang === 'sv' ? 'Kapacitet: 96 pizzor' : 'Capacity: 96 pizzas'}</li>
                  <li>📐 {lang === 'sv' ? 'Mått: 176 × 114,5 × 235 cm' : 'Dimensions: 176 × 114.5 × 235 cm'}</li>
                  <li>🔌 {lang === 'sv' ? 'El: 220V' : 'Power: 220V'}</li>
                  <li>❄️ {lang === 'sv' ? 'Embraco-kompressor för kyl och frys' : 'Embraco compressor for cooling and freezing'}</li>
                  <li>💳 {lang === 'sv' ? 'Betalning med kort, Apple Pay, Google Pay och Samsung Pay' : 'Payment by card, Apple Pay, Google Pay and Samsung Pay'}</li>
                  <li>☁️ {lang === 'sv' ? 'Molnplattform: följ försäljning och lager och ladda upp annonser på skärmen' : 'Cloud platform: track sales and stock and upload ads to the screen'}</li>
                  <li>📍 {lang === 'sv' ? 'Passar köpcentrum, offentliga platser och företag' : 'Suitable for shopping centres, public venues and businesses'}</li>
                  <li>✅ {lang === 'sv' ? 'CE-, FCC- och CQC-certifierad · ISO 9001' : 'CE, FCC and CQC certified · ISO 9001'}</li>
                </ul>
                <a href="https://ig.me/m/ultm8.se" target="_blank" rel="noopener noreferrer" className="inline-block mt-8 px-6 py-3 rounded-full font-semibold bg-gradient-to-r from-fuchsia-500 to-pink-500 hover:scale-105 transition">
                  {lang === 'sv' ? 'Fråga eller beställ via Instagram DM' : 'Ask or order via Instagram DM'}
                </a>
              </div>
            </div>
            <div className="bg-[#0f0f1a] p-4 md:p-8 rounded-3xl border border-white/10 flex flex-col">
              <span className="text-xs tracking-widest text-cyan-300 uppercase">{lang === 'sv' ? 'Skräddarsydd automat' : 'Custom vending machine'}</span>
              <h3 className="text-2xl md:text-3xl font-black mt-2">{lang === 'sv' ? 'Har du en egen idé? Vi bygger automaten för den.' : "Have an idea of your own? We'll build the machine for it."}</h3>
              <p className="text-white/70 mt-3">{lang === 'sv' ? 'Vi erbjuder alla typer av vending machines, helt anpassade efter din idé och din produkt. Berätta vad du vill sälja, så tar vi fram en automat som passar dig: rätt storlek, rätt temperatur, betalning med kort och mobil, och din egen design med din logga på maskinen. Från idé till färdig automat på plats hos dig.' : "We offer all types of vending machines, fully customized to your idea and your product. Tell us what you want to sell and we'll create a machine that fits: the right size, the right temperature, card and mobile payment, and your own design with your logo on the machine. From idea to a finished machine at your location."}</p>
              <ul className="mt-5 space-y-2 text-sm text-white/80">
                <li>🛠️ {lang === 'sv' ? 'Vilken produkt som helst: mat, drycker, snacks, glass, kaffe, blommor, elektronik och mer' : 'Any product: food, drinks, snacks, ice cream, coffee, flowers, electronics and more'}</li>
                <li>❄️ {lang === 'sv' ? 'Kyl, frys eller värme efter din produkt' : 'Cooling, freezing or heating to suit your product'}</li>
                <li>💳 {lang === 'sv' ? 'Betalning med kort och mobil' : 'Card and mobile payment'}</li>
                <li>🎨 {lang === 'sv' ? 'Din egen design och logga på maskinen' : 'Your own design and logo on the machine'}</li>
                <li>☁️ {lang === 'sv' ? 'Molnplattform för att följa försäljning och lager' : 'Cloud platform to track sales and stock'}</li>
              </ul>
              <p className="mt-6 rounded-xl border border-amber-300/40 bg-amber-300/10 px-4 py-3 text-sm text-amber-200">⏳ {lang === 'sv' ? 'Observera: Ett skräddarsytt vendingprojekt tar minst 3 månader i design och tillverkning, eftersom varje maskin byggs på beställning.' : 'Please note: A custom vending project takes at least 3 months for design and production, as every machine is built to order.'}</p>
              <p className="mt-6 text-sm font-semibold text-white/90">{lang === 'sv' ? 'Exempel på automater vi kan bygga efter din idé.' : 'Examples of machines we can build for your idea.'}</p>
              <div className="mt-3 grid grid-cols-3 gap-2">
                {[
                  { src: '/images/example-flowers.svg', sv: 'Blommor', en: 'Flowers' },
                  { src: '/images/example-snacks.svg', sv: 'Snacks & dryck', en: 'Snacks & drinks' },
                  { src: '/images/example-freshfood.svg', sv: 'Färsk mat', en: 'Fresh food' },
                  { src: '/images/example-noodles.svg', sv: 'Nudlar', en: 'Noodles' },
                  { src: '/images/example-perfume.svg', sv: 'Parfym', en: 'Perfume' },
                  { src: '/images/example-giftbox.svg', sv: 'Presentbox', en: 'Gift box' },
                ].map((ex) => (
                  <figure key={ex.src} className="overflow-hidden rounded-xl border border-white/10">
                    <img src={ex.src} alt={lang === 'sv' ? ex.sv : ex.en} loading="lazy" className="w-full h-auto" />
                    <figcaption className="bg-white/5 px-1 py-1.5 text-center text-[11px] text-white/70">{lang === 'sv' ? ex.sv : ex.en}</figcaption>
                  </figure>
                ))}
              </div>
              <div className="mt-auto pt-8">
                <a href="https://ig.me/m/ultm8.se" target="_blank" rel="noopener noreferrer" className="inline-block px-6 py-3 rounded-full font-semibold bg-gradient-to-r from-fuchsia-500 to-pink-500 hover:scale-105 transition">
                  {lang === 'sv' ? 'Berätta om din idé via Instagram DM' : 'Tell us your idea via Instagram DM'}
                </a>
              </div>
            </div>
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
      <main id="products" className="max-w-6xl mx-auto px-4 py-12">
        <div className="text-center mb-8">
          <h2 className="text-3xl md:text-4xl font-black">{t.productsTitle} <span className="text-neon">{t.productsTitleSpan}</span></h2>
          <p className="text-white/50 mt-2">{t.productsSub}</p>
        </div>

        <input value={q} onChange={e => setQ(e.target.value)} placeholder={t.searchPlaceholder}
          className="block mx-auto mb-6 w-full max-w-md px-5 py-3 rounded-full bg-white/5 border border-white/15 text-white placeholder-white/40 outline-none focus:border-fuchsia-500" />
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {cats.map(c => (
            <button key={c} onClick={() => setCat(c)}
              className={`px-5 py-2 rounded-full text-sm border transition ${cat === c ? 'bg-white text-black border-white' : 'border-white/20 text-white/70 hover:border-white/60'}`}>
              {lang === 'sv' ? ({All:'Alla',Backpacks:'Ryggsäckar',Bags:'Väskor',Wearables:'Bärbart',Pets:'Husdjur',Accessories:'Tillbehör','Bike & Helmet':'Cykel & hjälm','Flexible Displays':'Flexibla skärmar'}[c] || c) : c}
            </button>
          ))}
        </div>

        {loading ? <p className="text-center text-white/50">{t.loading}</p>
          : shown.length === 0 ? <p className="text-center text-white/50">{t.noProducts}</p>
          : (
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8">
            {shown.map(p => (
              /* تم تحويل الزر إلى Link هنا */
              <Link to={`/product/${p.id}`} key={p.id} className="card-glow text-left rounded-[1.25rem] group block">
                <div className="relative z-10 m-[1px] rounded-[1.2rem] bg-[#0f0f1a] overflow-hidden h-full">
                  <div className="aspect-square bg-white overflow-hidden">
                    <img src={p.images[0]} alt={lang === 'sv' ? (p.name_sv || p.name) : p.name} loading="lazy" className={`w-full h-full ${p.fit === 'contain' ? 'object-contain p-3' : 'object-cover'} group-hover:scale-105 transition duration-500`} />
                  </div>
                  <div className="p-3 md:p-5">
                    <span className="text-xs tracking-widest text-cyan-300 uppercase">{lang === 'sv' ? (p.category_sv || p.category) : p.category}</span>
                    <h3 className="text-base md:text-xl font-bold mt-1">{lang === 'sv' ? (p.name_sv || p.name) : p.name}</h3>
                    <p className="text-white/50 text-xs md:text-sm mt-1">{lang === 'sv' ? (p.tagline_sv || p.tagline) : p.tagline}</p>
                    {p.price && <p className="text-lg font-black mt-2">{p.price} kr</p>}
                    <span className="inline-block mt-3 text-sm text-white/60 group-hover:text-white">{t.viewDetails}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </main>

      {/* SEO: popular products in Stockholm */}
      <section className="max-w-6xl mx-auto px-4 py-10">
        <h2 className="text-3xl font-black">{lang === 'sv' ? 'Populära LED-produkter med egen text i Stockholm' : 'Popular LED products with your own text in Stockholm'}</h2>
        <p className="text-white/60 mt-3 max-w-3xl">{lang === 'sv' ? 'Ultm8 säljer innovativa smarta produkter som styrs från mobilen. Beställ via DM på Instagram: fri leverans vid möte i Stockholm, annars skickas varan från Sverige med PostNord eller annan fraktfirma (frakt betalas av kunden, leverans vanligtvis cirka 7 dagar). Betalning med Swish, kort eller kontant.' : 'Order via Instagram DM: free delivery at a meeting in Stockholm, otherwise shipped from Sweden in about 7 days. Pay with Swish, card or cash.'}</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-8">
          {[[1,'LED-ryggsäck med egen text',599],[3,'LED-keps med egen text',249],[4,'LED-hundhalsband med egen text',199],[2,'LED-midjeväska med egen text',320]].map(([id,name,price]) => (
            <Link key={id} to={`/product/${id}`} className="rounded-2xl bg-white/5 border border-white/10 p-5 hover:border-fuchsia-500/60 transition">
              <h3 className="font-bold">{name}</h3>
              <p className="text-white/50 text-sm mt-1">{lang === 'sv' ? 'Visa egen text, bild eller animation från mobilen.' : 'Show your own text, image or animation from your phone.'}</p>
              <p className="text-lg font-black mt-3">{price} kr</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="border-y border-white/10 led-grid">
        <div className="max-w-6xl mx-auto px-4 py-10 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {t.features.map(([i, text]) => (
            <div key={text} className="rounded-2xl bg-white/5 border border-white/10 p-6">
              <div className="text-4xl">{i}</div>
              <p className="mt-3 font-semibold">{text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="max-w-3xl mx-auto px-4 py-12 text-center">
        <h2 className="text-3xl font-black">{t.contactTitle1} <span className="text-neon">{t.contactTitle2}</span></h2>
        <p className="text-white/50 mt-3">{t.contactDesc}</p>
        <a href={`mailto:${CONTACT_EMAIL}`} className="inline-block mt-6 px-7 py-3 rounded-full font-semibold bg-white text-black hover:scale-105 transition">
          {CONTACT_EMAIL}
        </a>
        <br />
        <a href={`mailto:${CONTACT_EMAIL_2}`} className="inline-block mt-3 px-7 py-3 rounded-full font-semibold border border-white/40 text-white hover:scale-105 transition">
          {CONTACT_EMAIL_2}
        </a>
        <p className="text-white/40 text-sm mt-10 mb-4">{t.followUs}</p>
        <Socials size="w-12 h-12" />
      </section>

      {/* Footer */}
              <section className="grid grid-cols-1 sm:grid-cols-3 gap-3 my-10 text-center">
          <div className="border border-white/15 rounded-2xl p-4"><div className="text-2xl mb-1">🚚</div><div className="font-bold">{lang === 'sv' ? 'Fri leverans vid möte i Stockholm' : 'Free delivery at a meeting in Stockholm'}</div><div className="text-sm text-white/70">{lang === 'sv' ? 'Skickas från Sverige, leverans vanligtvis inom ca 7 dagar.' : 'Ships from Sweden, usually delivered in about 7 days.'}</div></div>
          <div className="border border-white/15 rounded-2xl p-4"><div className="text-2xl mb-1">💳</div><div className="font-bold">{lang === 'sv' ? 'Betalning' : 'Payment'}</div><div className="text-sm text-white/70">Swish, {lang === 'sv' ? 'kort eller kontant' : 'card or cash'}.</div></div>
          <div className="border border-white/15 rounded-2xl p-4"><div className="text-2xl mb-1">↩️</div><div className="font-bold">{lang === 'sv' ? '14 dagars ångerrätt' : '14-day right of withdrawal'}</div><div className="text-sm text-white/70">{lang === 'sv' ? 'Du har rätt att ångra köpet inom 14 dagar från mottagandet. Kontakta oss via DM eller e-post så hjälper vi dig med returen. Varan ska vara oanvänd och i originalskick.' : 'Contact us by DM and we will help you.'}</div></div>
        </section>
        <footer className="text-center text-white/30 text-sm py-10 border-t border-white/10 flex flex-col items-center justify-center gap-4">
        <img src="/images/logo.png" alt="ULTM8 Logo" className="h-16 w-auto opacity-60 hover:opacity-100 transition duration-300" />
        <p>© {new Date().getFullYear()} {BRAND}. {t.rights}</p>
      </footer>

    </div>
  )
}

// --- الراوتر الرئيسي ---
export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/product/:id" element={<ProductPage />} />
    </Routes>
  )
}

