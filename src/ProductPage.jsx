import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { translations } from './translations'

// نصوص واجهة صفحة المنتج حسب اللغة
const pageText = {
  sv: {
    back: 'Tillbaka till alla produkter',
    delivery: 'Fri leverans vid möte i Stockholm · ca 7 dagar i Sverige',
    payment: 'Swish, kort eller kontant',
    returns: '14 dagars ångerrätt',
    buyNow: 'Köp nu',
    payNote: 'Betala med kort, Klarna eller Apple Pay. Fri leverans vid möte i Stockholm, annars frakt 69 kr inom Sverige.'
  },
  en: {
    back: 'Back to all products',
    delivery: 'Free meeting delivery in Stockholm · about 7 days in Sweden',
    payment: 'Swish, card or cash',
    returns: '14-day right of withdrawal',
    buyNow: 'Buy now',
    payNote: 'Pay by card, Klarna or Apple Pay. Free delivery at a meeting in Stockholm, otherwise SEK 69 shipping within Sweden.'
  },
  no: {
    back: 'Tilbake til alle produkter',
    delivery: 'Gratis levering ved møte i Stockholm · ca. 7 dager i Sverige',
    payment: 'Kort eller kontant',
    returns: '14 dagers angrerett',
    buyNow: 'Kjøp nå',
    payNote: 'Betal med kort, Klarna eller Apple Pay. Gratis levering ved møte i Stockholm, ellers frakt 69 kr innen Sverige.'
  },
  da: {
    back: 'Tilbage til alle produkter',
    delivery: 'Gratis levering ved møde i Stockholm · ca. 7 dage i Sverige',
    payment: 'Kort eller kontant',
    returns: '14 dages fortrydelsesret',
    buyNow: 'Køb nu',
    payNote: 'Betal med kort, Klarna eller Apple Pay. Gratis levering ved møde i Stockholm, ellers fragt 69 kr inden for Sverige.'
  },
  fi: {
    back: 'Takaisin kaikkiin tuotteisiin',
    delivery: 'Ilmainen toimitus tapaamisella Tukholmassa · n. 7 päivää Ruotsissa',
    payment: 'Kortti tai käteinen',
    returns: '14 päivän peruutusoikeus',
    buyNow: 'Osta nyt',
    payNote: 'Maksa kortilla, Klarnalla tai Apple Paylla. Ilmainen toimitus tapaamisella Tukholmassa, muuten toimitus 69 kr Ruotsin sisällä.'
  },
  de: {
    back: 'Zurück zu allen Produkten',
    delivery: 'Kostenlose Lieferung bei Treffen in Stockholm · ca. 7 Tage in Schweden',
    payment: 'Karte oder Bargeld',
    returns: '14 Tage Widerrufsrecht',
    buyNow: 'Jetzt kaufen',
    payNote: 'Zahle mit Karte, Klarna oder Apple Pay. Kostenlose Lieferung bei Treffen in Stockholm, sonst 69 kr Versand innerhalb Schwedens.'
  },
  fr: {
    back: 'Retour à tous les produits',
    delivery: 'Livraison gratuite lors d\'un rendez-vous à Stockholm · environ 7 jours en Suède',
    payment: 'Carte ou espèces',
    returns: 'Droit de rétractation de 14 jours',
    buyNow: 'Acheter',
    payNote: 'Paie par carte, Klarna ou Apple Pay. Livraison gratuite lors d\'un rendez-vous à Stockholm, sinon 69 kr de frais de port en Suède.'
  },
  it: {
    back: 'Torna a tutti i prodotti',
    delivery: 'Consegna gratuita con incontro a Stoccolma · circa 7 giorni in Svezia',
    payment: 'Carta o contanti',
    returns: 'Diritto di recesso di 14 giorni',
    buyNow: 'Acquista ora',
    payNote: 'Paga con carta, Klarna o Apple Pay. Consegna gratuita con incontro a Stoccolma, altrimenti 69 kr di spedizione in Svezia.'
  },
  es: {
    back: 'Volver a todos los productos',
    delivery: 'Entrega gratuita en un encuentro en Estocolmo · aprox. 7 días en Suecia',
    payment: 'Tarjeta o efectivo',
    returns: 'Derecho de desistimiento de 14 días',
    buyNow: 'Comprar ahora',
    payNote: 'Paga con tarjeta, Klarna o Apple Pay. Entrega gratuita en un encuentro en Estocolmo, en caso contrario 69 kr de envío dentro de Suecia.'
  },
  nl: {
    back: 'Terug naar alle producten',
    delivery: 'Gratis levering bij een afspraak in Stockholm · ca. 7 dagen in Zweden',
    payment: 'Kaart of contant',
    returns: '14 dagen herroepingsrecht',
    buyNow: 'Koop nu',
    payNote: 'Betaal met kaart, Klarna of Apple Pay. Gratis levering bij een afspraak in Stockholm, anders 69 kr verzending binnen Zweden.'
  },
  pl: {
    back: 'Powrót do wszystkich produktów',
    delivery: 'Darmowa dostawa przy spotkaniu w Sztokholmie · ok. 7 dni w Szwecji',
    payment: 'Karta lub gotówka',
    returns: '14 dni na odstąpienie od umowy',
    buyNow: 'Kup teraz',
    payNote: 'Płać kartą, Klarną lub Apple Pay. Darmowa dostawa przy spotkaniu w Sztokholmie, w przeciwnym razie 69 kr wysyłki w Szwecji.'
  },
  ar: {
    back: 'العودة إلى كل المنتجات',
    delivery: 'توصيل مجاني عند المقابلة في ستوكهولم · حوالي 7 أيام داخل السويد',
    payment: 'بطاقة أو نقدًا',
    returns: 'حق الإرجاع خلال 14 يومًا',
    buyNow: 'اشترِ الآن',
    payNote: 'ادفع بالبطاقة أو Klarna أو Apple Pay. توصيل مجاني عند المقابلة في ستوكهولم، وإلا 69 كرونة شحن داخل السويد.'
  }
}

export default function ProductPage() {
  const { id } = useParams() // جلب الـ ID من الرابط
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [lang, setLangState] = useState(() => { try { return localStorage.getItem('ultm8-lang') || 'sv' } catch (e) { return 'sv' } }) // اللغة الافتراضية
  const setLang = (l) => { setLangState(l); try { localStorage.setItem('ultm8-lang', l) } catch (e) {} }
  const t = translations[lang]
  const ui = pageText[lang] || pageText.en

  useEffect(() => {
    // جلب بيانات المنتجات واختيار المنتج المطلوب
    fetch('/products.json')
      .then(res => res.json())
      .then(data => {
        const found = data.find(p => p.id.toString() === id)
        setProduct(found)
      })
      .finally(() => setLoading(false))
  }, [id])

  // تحديث بيانات السيو (SEO) ديناميكياً
  useEffect(() => {
    if (product) {
      // 1. تغيير عنوان الصفحة
      document.title = `${lang === 'sv' ? (product.name_sv || product.name) : product.name} | ULTM8`
      
      // 2. تحديث وصف الصفحة
      let metaDescription = document.querySelector('meta[name="description"]')
      if (!metaDescription) {
        metaDescription = document.createElement('meta')
        metaDescription.setAttribute('name', 'description')
        document.head.appendChild(metaDescription)
      }
      metaDescription.setAttribute('content', product.description_sv || product.description)

      // 3. تحديث صورة المشاركة (Open Graph Image)
      let ogImage = document.querySelector('meta[property="og:image"]')
      if (!ogImage) {
        ogImage = document.createElement('meta')
        ogImage.setAttribute('property', 'og:image')
        document.head.appendChild(ogImage)
      }
      // نأخذ أول صورة من صور المنتج
      ogImage.setAttribute('content', `https://ultm8.se${product.images[0]}`)
      // بيانات المنتج المنظمة لـGoogle تُرسل فقط للمنتجات ذات السعر، لأن Google يرفض بيانات منتج بلا offers
      let schema = document.querySelector('script[data-product-schema]')
      if (product.price) {
        if (!schema) { schema = document.createElement('script'); schema.type = 'application/ld+json'; schema.dataset.productSchema = 'true'; document.head.appendChild(schema) }
        schema.textContent = JSON.stringify({'@context':'https://schema.org','@type':'Product',name:product.name_sv || product.name,description:product.description_sv || product.description,image:`https://ultm8.se${product.images[0]}`,brand:{'@type':'Brand',name:'Ultm8'},offers:{'@type':'Offer',url:`https://ultm8.se/product/${product.id}`,priceCurrency:'SEK',price:product.price,availability:'https://schema.org/InStock',shippingDetails:{'@type':'OfferShippingDetails',shippingDestination:{'@type':'DefinedRegion',addressCountry:'SE'},deliveryTime:{'@type':'ShippingDeliveryTime',handlingTime:{'@type':'QuantitativeValue',minValue:0,maxValue:2,unitCode:'DAY'},transitTime:{'@type':'QuantitativeValue',minValue:3,maxValue:7,unitCode:'DAY'}}},hasMerchantReturnPolicy:{'@type':'MerchantReturnPolicy',applicableCountry:'SE',returnPolicyCategory:'https://schema.org/MerchantReturnFiniteReturnWindow',merchantReturnDays:14,returnMethod:'https://schema.org/ReturnByMail'}}})
      } else if (schema) { schema.remove() }
    }
  }, [product])

  if (loading) return <div className="min-h-screen bg-[#07070d] text-white flex justify-center items-center">Laddar... / Loading...</div>
  if (!product) return (
    <div className="min-h-screen bg-[#07070d] text-white flex flex-col gap-4 justify-center items-center">
      <p>Produkten hittades inte. / Product not found.</p>
      <Link to="/" className="text-fuchsia-500 underline hover:text-white transition">Gå tillbaka / Go Back</Link>
    </div>
  )

  return (
    <div dir={lang === 'ar' ? 'rtl' : 'ltr'} className="min-h-screen bg-[#07070d] text-white p-4 md:p-10">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-6"><Link to="/" className="text-cyan-400 hover:text-white transition font-semibold">
          ← {ui.back}</Link>        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 my-6 text-center text-sm">
          <div className="border border-white/15 rounded-2xl p-3">🚚 {ui.delivery}</div>
          <div className="border border-white/15 rounded-2xl p-3">💳 {ui.payment}</div>
          <div className="border border-white/15 rounded-2xl p-3">↩️ {ui.returns}</div>
        </div>
<div className="flex gap-1 border border-white/20 rounded-full p-1 text-xs"><button onClick={() => setLang('sv')} className={`px-2 py-1 rounded-full ${lang === 'sv' ? 'bg-white text-black font-bold' : ''}`}>SV</button><button onClick={() => setLang('en')} className={`px-2 py-1 rounded-full ${lang === 'en' ? 'bg-white text-black font-bold' : ''}`}>EN</button><button onClick={() => setLang('no')} className={`px-2 py-1 rounded-full ${lang === 'no' ? 'bg-white text-black font-bold' : ''}`}>NO</button><button onClick={() => setLang('da')} className={`px-2 py-1 rounded-full ${lang === 'da' ? 'bg-white text-black font-bold' : ''}`}>DA</button><button onClick={() => setLang('fi')} className={`px-2 py-1 rounded-full ${lang === 'fi' ? 'bg-white text-black font-bold' : ''}`}>FI</button><button onClick={() => setLang('de')} className={`px-2 py-1 rounded-full ${lang === 'de' ? 'bg-white text-black font-bold' : ''}`}>DE</button><button onClick={() => setLang('fr')} className={`px-2 py-1 rounded-full ${lang === 'fr' ? 'bg-white text-black font-bold' : ''}`}>FR</button><button onClick={() => setLang('it')} className={`px-2 py-1 rounded-full ${lang === 'it' ? 'bg-white text-black font-bold' : ''}`}>IT</button><button onClick={() => setLang('es')} className={`px-2 py-1 rounded-full ${lang === 'es' ? 'bg-white text-black font-bold' : ''}`}>ES</button><button onClick={() => setLang('nl')} className={`px-2 py-1 rounded-full ${lang === 'nl' ? 'bg-white text-black font-bold' : ''}`}>NL</button><button onClick={() => setLang('pl')} className={`px-2 py-1 rounded-full ${lang === 'pl' ? 'bg-white text-black font-bold' : ''}`}>PL</button><button onClick={() => setLang('ar')} className={`px-2 py-1 rounded-full ${lang === 'ar' ? 'bg-white text-black font-bold' : ''}`}>AR</button></div></div>
        
        <div className="grid md:grid-cols-2 gap-8 bg-[#0f0f1a] p-4 md:p-8 rounded-3xl border border-white/10">
          <div className="bg-white rounded-xl overflow-hidden">
            <img src={product.images[0]} alt={lang === 'sv' ? (product.name_sv || product.name) : product.name} className={`w-full aspect-square ${product.fit === 'contain' ? 'object-contain p-4' : 'object-cover'}`} />
          </div>
          
          <div>
            <span className="text-xs tracking-widest text-cyan-300 uppercase">{lang === 'sv' ? (product.category_sv || product.category) : product.category}</span>
            <h1 className="text-3xl md:text-4xl font-black mt-2">{lang === 'sv' ? (product.name_sv || product.name) : product.name}</h1>
            {product.tagline && <p className="text-neon font-semibold mt-2">{lang === 'sv' ? (product.tagline_sv || product.tagline) : product.tagline}</p>}
            {product.price && <p className="text-3xl font-black mt-4">{product.price} kr</p>}
            <p className="text-white/70 mt-3 text-sm">Fri leverans vid möte i Stockholm. Vi skickar från vårt lager i Sverige med PostNord eller annan fraktfirma, frakt 69 kr inom Sverige och leveransen tar vanligtvis 3–7 arbetsdagar.</p>
            <p className="text-white/70 mt-4">{lang === 'sv' ? (product.description_sv || product.description) : product.description}</p>
            
            {product.powerbank && (
              <div className="mt-5 rounded-xl border border-cyan-400/30 bg-cyan-400/10 px-4 py-3 text-sm text-cyan-100">
                {t.modalPowerbank}
              </div>
            )}
            
            {product.features && (
              <ul className="mt-5 space-y-2 text-sm text-white/80">
                {(lang === 'sv' ? (product.features_sv || product.features) : product.features).map(f => <li key={f}>{f}</li>)}
              </ul>
            )}
            
            {product.specs && (
              <dl className="mt-5 text-sm divide-y divide-white/10 border border-white/10 rounded-xl">
                {Object.entries(lang === 'sv' ? (product.specs_sv || product.specs) : product.specs).map(([k, v]) => (
                  <div key={k} className="flex justify-between gap-4 px-4 py-2">
                    <dt className="text-white/50">{k}</dt><dd className="text-right">{v}</dd>
                  </div>
                ))}
              </dl>
            )}

            <style>{`@keyframes kopNuPulse{0%,100%{transform:scale(1);box-shadow:0 0 0 0 rgba(34,197,94,.55)}50%{transform:scale(1.045);box-shadow:0 0 22px 4px rgba(34,197,94,.45)}}.kop-nu-btn{animation:kopNuPulse 1.6s ease-in-out infinite}`}</style>
            <div className="mt-8 flex flex-col gap-3">
              {{1:'https://buy.stripe.com/5kQ5kFalCckb7393Imf3a00',2:'https://buy.stripe.com/8x2aEZ3Xebg79bh6Uyf3a01',3:'https://buy.stripe.com/00w28t1P6fwn1IP6Uyf3a02',4:'https://buy.stripe.com/bJe28t51i4RJ0ELbaOf3a03'}[product.id] && (
                <>
                  <a href={{1:'https://buy.stripe.com/5kQ5kFalCckb7393Imf3a00',2:'https://buy.stripe.com/8x2aEZ3Xebg79bh6Uyf3a01',3:'https://buy.stripe.com/00w28t1P6fwn1IP6Uyf3a02',4:'https://buy.stripe.com/bJe28t51i4RJ0ELbaOf3a03'}[product.id]} target="_blank" rel="noopener noreferrer"
                    className="kop-nu-btn inline-block px-6 py-3 rounded-full font-bold bg-gradient-to-r from-green-500 to-emerald-500 text-white text-center transition">
                    {ui.buyNow}
                  </a>
                  <p className="text-white/60 text-xs text-center">{ui.payNote}</p>
                </>
              )}
              <a href="https://www.instagram.com/ultm8.se/" target="_blank" rel="noopener noreferrer"
                className="inline-block px-6 py-3 rounded-full font-semibold bg-gradient-to-r from-fuchsia-500 to-pink-500 text-center hover:scale-105 transition">
                {t.modalPriceBtn}
              </a>
              <a href={`mailto:INFO@ULTM8.SE,ULTM8SE@GMAIL.COM?subject=${encodeURIComponent('Question about ' + product.name)}`}
                className="inline-block px-6 py-3 rounded-full font-semibold bg-white/10 text-white text-center hover:bg-white/20 transition border border-white/20">
                {t.modalAskBtn}
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
