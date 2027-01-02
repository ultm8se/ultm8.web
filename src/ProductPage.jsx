import { useEffect, useState } from 'react'
import { rememberPurchase } from './analytics.js'
import { useParams, Link } from 'react-router-dom'
import { translations } from './translations'

// قائمة اللغات
const LANG_LIST = [['sv','Svenska'],['en','English'],['no','Norsk'],['da','Dansk'],['fi','Suomi'],['de','Deutsch'],['fr','Français'],['it','Italiano'],['es','Español'],['nl','Nederlands'],['pl','Polski'],['ar','العربية'],['cs','Čeština'],['sk','Slovenčina'],['hr','Hrvatski'],['sl','Slovenščina'],['hu','Magyar'],['bg','Български'],['el','Ελληνικά'],['pt','Português']]
const LANG_NAMES = Object.fromEntries(LANG_LIST)

// نصوص واجهة صفحة المنتج حسب اللغة
const pageText = {
  sv: {
    back: 'Tillbaka till alla produkter',
    delivery: 'Fri leverans vid möte i Stockholm · ca 7 dagar i Sverige',
    deliveryLong: 'Fri leverans vid möte i Stockholm. Vi skickar från vårt lager i Sverige med PostNord eller annan fraktfirma, frakt 69 kr inom Sverige och leveransen tar vanligtvis 3–7 arbetsdagar.',
    payment: 'Swish, kort eller kontant',
    returns: '14 dagars ångerrätt',
    buyNow: 'Köp nu',
    payNote: 'Betala med kort, Klarna eller Apple Pay. Fri leverans vid möte i Stockholm, annars frakt 69 kr inom Sverige.'
  },
  en: {
    back: 'Back to all products',
    delivery: 'Free meeting delivery in Stockholm · about 7 days in Sweden',
    deliveryLong: 'Free delivery at a meeting in Stockholm. We ship from our warehouse in Sweden with PostNord or another carrier, SEK 69 shipping within Sweden, and delivery usually takes 3–7 business days.',
    payment: 'Swish, card or cash',
    returns: '14-day right of withdrawal',
    buyNow: 'Buy now',
    payNote: 'Pay by card, Klarna or Apple Pay. Free delivery at a meeting in Stockholm, otherwise SEK 69 shipping within Sweden.'
  },
  no: {
    back: 'Tilbake til alle produkter',
    delivery: 'Gratis levering ved møte i Stockholm · ca. 7 dager i Sverige',
    deliveryLong: 'Gratis levering ved møte i Stockholm. Vi sender fra lageret vårt i Sverige med PostNord eller et annet fraktselskap, frakt 69 kr innen Sverige, og leveransen tar vanligvis 3–7 virkedager.',
    payment: 'Kort eller kontant',
    returns: '14 dagers angrerett',
    buyNow: 'Kjøp nå',
    payNote: 'Betal med kort, Klarna eller Apple Pay. Gratis levering ved møte i Stockholm, ellers frakt 69 kr innen Sverige.'
  },
  da: {
    back: 'Tilbage til alle produkter',
    delivery: 'Gratis levering ved møde i Stockholm · ca. 7 dage i Sverige',
    deliveryLong: 'Gratis levering ved møde i Stockholm. Vi sender fra vores lager i Sverige med PostNord eller et andet fragtfirma, fragt 69 kr inden for Sverige, og leveringen tager normalt 3–7 hverdage.',
    payment: 'Kort eller kontant',
    returns: '14 dages fortrydelsesret',
    buyNow: 'Køb nu',
    payNote: 'Betal med kort, Klarna eller Apple Pay. Gratis levering ved møde i Stockholm, ellers fragt 69 kr inden for Sverige.'
  },
  fi: {
    back: 'Takaisin kaikkiin tuotteisiin',
    delivery: 'Ilmainen toimitus tapaamisella Tukholmassa · n. 7 päivää Ruotsissa',
    deliveryLong: 'Ilmainen toimitus tapaamisella Tukholmassa. Lähetämme varastostamme Ruotsista PostNordilla tai muulla kuljetusyrityksellä, toimitus 69 kr Ruotsin sisällä, ja toimitus kestää yleensä 3–7 arkipäivää.',
    payment: 'Kortti tai käteinen',
    returns: '14 päivän peruutusoikeus',
    buyNow: 'Osta nyt',
    payNote: 'Maksa kortilla, Klarnalla tai Apple Paylla. Ilmainen toimitus tapaamisella Tukholmassa, muuten toimitus 69 kr Ruotsin sisällä.'
  },
  de: {
    back: 'Zurück zu allen Produkten',
    delivery: 'Kostenlose Lieferung bei Treffen in Stockholm · ca. 7 Tage in Schweden',
    deliveryLong: 'Kostenlose Lieferung bei Treffen in Stockholm. Wir versenden aus unserem Lager in Schweden mit PostNord oder einem anderen Spediteur, 69 kr Versand innerhalb Schwedens, und die Lieferung dauert in der Regel 3–7 Werktage.',
    payment: 'Karte oder Bargeld',
    returns: '14 Tage Widerrufsrecht',
    buyNow: 'Jetzt kaufen',
    payNote: 'Zahle mit Karte, Klarna oder Apple Pay. Kostenlose Lieferung bei Treffen in Stockholm, sonst 69 kr Versand innerhalb Schwedens.'
  },
  fr: {
    back: 'Retour à tous les produits',
    delivery: 'Livraison gratuite lors d\'un rendez-vous à Stockholm · environ 7 jours en Suède',
    deliveryLong: 'Livraison gratuite lors d\'un rendez-vous à Stockholm. Nous expédions depuis notre entrepôt en Suède avec PostNord ou un autre transporteur, 69 kr de frais de port en Suède, et la livraison prend en général 3 à 7 jours ouvrables.',
    payment: 'Carte ou espèces',
    returns: 'Droit de rétractation de 14 jours',
    buyNow: 'Acheter',
    payNote: 'Paie par carte, Klarna ou Apple Pay. Livraison gratuite lors d\'un rendez-vous à Stockholm, sinon 69 kr de frais de port en Suède.'
  },
  it: {
    back: 'Torna a tutti i prodotti',
    delivery: 'Consegna gratuita con incontro a Stoccolma · circa 7 giorni in Svezia',
    deliveryLong: 'Consegna gratuita con incontro a Stoccolma. Spediamo dal nostro magazzino in Svezia con PostNord o un altro corriere, 69 kr di spedizione in Svezia, e la consegna richiede in genere 3–7 giorni lavorativi.',
    payment: 'Carta o contanti',
    returns: 'Diritto di recesso di 14 giorni',
    buyNow: 'Acquista ora',
    payNote: 'Paga con carta, Klarna o Apple Pay. Consegna gratuita con incontro a Stoccolma, altrimenti 69 kr di spedizione in Svezia.'
  },
  es: {
    back: 'Volver a todos los productos',
    delivery: 'Entrega gratuita en un encuentro en Estocolmo · aprox. 7 días en Suecia',
    deliveryLong: 'Entrega gratuita en un encuentro en Estocolmo. Enviamos desde nuestro almacén en Suecia con PostNord u otro transportista, 69 kr de envío dentro de Suecia, y la entrega tarda normalmente 3–7 días laborables.',
    payment: 'Tarjeta o efectivo',
    returns: 'Derecho de desistimiento de 14 días',
    buyNow: 'Comprar ahora',
    payNote: 'Paga con tarjeta, Klarna o Apple Pay. Entrega gratuita en un encuentro en Estocolmo, en caso contrario 69 kr de envío dentro de Suecia.'
  },
  nl: {
    back: 'Terug naar alle producten',
    delivery: 'Gratis levering bij een afspraak in Stockholm · ca. 7 dagen in Zweden',
    deliveryLong: 'Gratis levering bij een afspraak in Stockholm. Wij verzenden vanuit ons magazijn in Zweden met PostNord of een andere vervoerder, 69 kr verzending binnen Zweden, en de levering duurt meestal 3–7 werkdagen.',
    payment: 'Kaart of contant',
    returns: '14 dagen herroepingsrecht',
    buyNow: 'Koop nu',
    payNote: 'Betaal met kaart, Klarna of Apple Pay. Gratis levering bij een afspraak in Stockholm, anders 69 kr verzending binnen Zweden.'
  },
  pl: {
    back: 'Powrót do wszystkich produktów',
    delivery: 'Darmowa dostawa przy spotkaniu w Sztokholmie · ok. 7 dni w Szwecji',
    deliveryLong: 'Darmowa dostawa przy spotkaniu w Sztokholmie. Wysyłamy z naszego magazynu w Szwecji przez PostNord lub innego przewoźnika, 69 kr wysyłki w Szwecji, a dostawa trwa zwykle 3–7 dni roboczych.',
    payment: 'Karta lub gotówka',
    returns: '14 dni na odstąpienie od umowy',
    buyNow: 'Kup teraz',
    payNote: 'Płać kartą, Klarną lub Apple Pay. Darmowa dostawa przy spotkaniu w Sztokholmie, w przeciwnym razie 69 kr wysyłki w Szwecji.'
  },
  ar: {
    back: 'العودة إلى كل المنتجات',
    delivery: 'توصيل مجاني عند المقابلة في ستوكهولم · حوالي 7 أيام داخل السويد',
    deliveryLong: 'توصيل مجاني عند المقابلة في ستوكهولم. نشحن من مستودعنا في السويد عبر PostNord أو شركة شحن أخرى، الشحن 69 كرونة داخل السويد، والتوصيل يستغرق عادة 3–7 أيام عمل.',
    payment: 'بطاقة أو نقدًا',
    returns: 'حق الإرجاع خلال 14 يومًا',
    buyNow: 'اشترِ الآن',
    payNote: 'ادفع بالبطاقة أو Klarna أو Apple Pay. توصيل مجاني عند المقابلة في ستوكهولم، وإلا 69 كرونة شحن داخل السويد.'
  },
  cs: {
    back: 'Zpět na všechny produkty',
    delivery: 'Doprava zdarma při setkání ve Stockholmu · cca 7 dní ve Švédsku',
    deliveryLong: 'Doprava zdarma při setkání ve Stockholmu. Odesíláme z našeho skladu ve Švédsku prostřednictvím PostNord nebo jiného dopravce, poštovné 69 kr v rámci Švédska, a doručení obvykle trvá 3–7 pracovních dnů.',
    payment: 'Kartou nebo hotově',
    returns: '14denní právo na odstoupení',
    buyNow: 'Koupit nyní',
    payNote: 'Plaťte kartou, přes Klarna nebo Apple Pay. Doprava zdarma při setkání ve Stockholmu, jinak poštovné 69 kr v rámci Švédska.' 
  },
  sk: {
    back: 'Späť na všetky produkty',
    delivery: 'Doprava zadarmo pri stretnutí v Štokholme · cca 7 dní vo Švédsku',
    deliveryLong: 'Doprava zadarmo pri stretnutí v Štokholme. Odosielame z nášho skladu vo Švédsku prostredníctvom PostNord alebo iného dopravcu, poštovné 69 kr v rámci Švédska, a doručenie zvyčajne trvá 3–7 pracovných dní.',
    payment: 'Kartou alebo hotovosťou',
    returns: '14-dňové právo na odstúpenie',
    buyNow: 'Kúpiť teraz',
    payNote: 'Plaťte kartou, cez Klarna alebo Apple Pay. Doprava zadarmo pri stretnutí v Štokholme, inak poštovné 69 kr v rámci Švédska.' 
  },
  hr: {
    back: 'Natrag na sve proizvode',
    delivery: 'Besplatna dostava pri susretu u Stockholmu · oko 7 dana u Švedskoj',
    deliveryLong: 'Besplatna dostava pri susretu u Stockholmu. Šaljemo iz našeg skladišta u Švedskoj putem PostNorda ili drugog prijevoznika, dostava 69 kr unutar Švedske, a isporuka obično traje 3–7 radnih dana.',
    payment: 'Karticom ili gotovinom',
    returns: 'Pravo na odustajanje od 14 dana',
    buyNow: 'Kupite sada',
    payNote: 'Plaćajte karticom, Klarnom ili Apple Payom. Besplatna dostava pri susretu u Stockholmu, inače dostava 69 kr unutar Švedske.' 
  },
  sl: {
    back: 'Nazaj na vse izdelke',
    delivery: 'Brezplačna dostava ob srečanju v Stockholmu · približno 7 dni na Švedskem',
    deliveryLong: 'Brezplačna dostava ob srečanju v Stockholmu. Pošiljamo iz našega skladišča na Švedskem prek PostNorda ali drugega prevoznika, poštnina 69 kr znotraj Švedske, dostava pa običajno traja 3–7 delovnih dni.',
    payment: 'S kartico ali gotovino',
    returns: '14-dnevna pravica do odstopa',
    buyNow: 'Kupite zdaj',
    payNote: 'Plačajte s kartico, Klarno ali Apple Payem. Brezplačna dostava ob srečanju v Stockholmu, sicer poštnina 69 kr znotraj Švedske.' 
  },
  hu: {
    back: 'Vissza az összes termékhez',
    delivery: 'Ingyenes szállítás stockholmi találkozóval · kb. 7 nap Svédországban',
    deliveryLong: 'Ingyenes szállítás stockholmi találkozóval. Svédországi raktárunkból szállítunk PostNorddal vagy más szállítóval, 69 kr szállítás Svédországon belül, és a szállítás általában 3–7 munkanapot vesz igénybe.',
    payment: 'Kártyával vagy készpénzzel',
    returns: '14 napos elállási jog',
    buyNow: 'Vásárlás most',
    payNote: 'Fizess kártyával, Klarnával vagy Apple Pay-jel. Ingyenes szállítás stockholmi találkozóval, egyébként 69 kr szállítás Svédországon belül.' 
  },
  bg: {
    back: 'Назад към всички продукти',
    delivery: 'Безплатна доставка при среща в Стокхолм · около 7 дни в Швеция',
    deliveryLong: 'Безплатна доставка при среща в Стокхолм. Изпращаме от нашия склад в Швеция с PostNord или друг превозвач, доставка 69 kr в рамките на Швеция, а доставката обикновено отнема 3–7 работни дни.',
    payment: 'С карта или в брой',
    returns: '14-дневно право на отказ',
    buyNow: 'Купете сега',
    payNote: 'Плащайте с карта, Klarna или Apple Pay. Безплатна доставка при среща в Стокхолм, в противен случай доставка 69 kr в рамките на Швеция.' 
  },
  el: {
    back: 'Επιστροφή σε όλα τα προϊόντα',
    delivery: 'Δωρεάν παράδοση σε συνάντηση στη Στοκχόλμη · περίπου 7 ημέρες στη Σουηδία',
    deliveryLong: 'Δωρεάν παράδοση σε συνάντηση στη Στοκχόλμη. Αποστέλλουμε από την αποθήκη μας στη Σουηδία με PostNord ή άλλο μεταφορέα, αποστολή 69 kr εντός Σουηδίας, και η παράδοση διαρκεί συνήθως 3–7 εργάσιμες ημέρες.',
    payment: 'Με κάρτα ή μετρητά',
    returns: 'Δικαίωμα υπαναχώρησης 14 ημερών',
    buyNow: 'Αγοράστε τώρα',
    payNote: 'Πληρώστε με κάρτα, Klarna ή Apple Pay. Δωρεάν παράδοση σε συνάντηση στη Στοκχόλμη, διαφορετικά αποστολή 69 kr εντός Σουηδίας.' 
  },
  pt: {
    back: 'Voltar a todos os produtos',
    delivery: 'Entrega gratuita num encontro em Estocolmo · cerca de 7 dias na Suécia',
    deliveryLong: 'Entrega gratuita num encontro em Estocolmo. Enviamos do nosso armazém na Suécia com a PostNord ou outra transportadora, envio de 69 kr dentro da Suécia, e a entrega demora normalmente 3–7 dias úteis.',
    payment: 'Cartão ou dinheiro',
    returns: 'Direito de devolução de 14 dias',
    buyNow: 'Comprar agora',
    payNote: 'Pague com cartão, Klarna ou Apple Pay. Entrega gratuita num encontro em Estocolmo, caso contrário envio de 69 kr dentro da Suécia.' 
  }
}

export default function ProductPage() {
  const { id } = useParams() // جلب الـ ID من الرابط
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [lang, setLangState] = useState(() => { try { return localStorage.getItem('ultm8-lang') || 'sv' } catch (e) { return 'sv' } }) // اللغة الافتراضية
  const setLang = (l) => { setLangState(l); try { localStorage.setItem('ultm8-lang', l) } catch (e) {} }
  const [langOpen, setLangOpen] = useState(false)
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
        schema.textContent = JSON.stringify({'@context':'https://schema.org','@type':'Product',name:product.name_sv || product.name,description:product.description_sv || product.description,image:`https://ultm8.se${product.images[0]}`,brand:{'@type':'Brand',name:'Ultm8'},offers:{'@type':'Offer',url:`https://ultm8.se/product/${product.id}`,priceCurrency:'SEK',price:product.price,availability:'https://schema.org/InStock',shippingDetails:{'@type':'OfferShippingDetails',shippingRate:{'@type':'MonetaryAmount',value:69,currency:'SEK'},shippingDestination:{'@type':'DefinedRegion',addressCountry:'SE'},deliveryTime:{'@type':'ShippingDeliveryTime',handlingTime:{'@type':'QuantitativeValue',minValue:0,maxValue:2,unitCode:'DAY'},transitTime:{'@type':'QuantitativeValue',minValue:3,maxValue:7,unitCode:'DAY'}}},hasMerchantReturnPolicy:{'@type':'MerchantReturnPolicy',applicableCountry:'SE',returnPolicyCategory:'https://schema.org/MerchantReturnFiniteReturnWindow',merchantReturnDays:14,returnFees:'https://schema.org/FreeReturn',returnMethod:'https://schema.org/ReturnByMail'}}})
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
<div className="relative">
  <button onClick={() => setLangOpen(!langOpen)} className="flex items-center gap-1.5 border border-white/20 rounded-full px-3 py-1.5 text-xs hover:bg-white/10 transition">
    <span>🌐</span><span className="font-bold">{LANG_NAMES[lang]}</span><span className="text-white/50">▾</span>
  </button>
  {langOpen && (
    <>
      <div className="fixed inset-0 z-40" onClick={() => setLangOpen(false)} />
      <div className="absolute end-0 mt-2 z-50 w-44 max-h-80 overflow-auto rounded-xl border border-white/15 bg-[#0b0b14] shadow-2xl py-1">
        {LANG_LIST.map(([code, name]) => (
          <button key={code} onClick={() => { setLang(code); setLangOpen(false) }} className={`block w-full text-start px-4 py-2 text-sm hover:bg-white/10 ${lang === code ? 'font-bold text-white' : 'text-white/70'}`}>{name}</button>
        ))}
      </div>
    </>
  )}
</div>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8 bg-[#0f0f1a] p-4 md:p-8 rounded-3xl border border-white/10">
          <div className="bg-white rounded-xl overflow-hidden">
            <img src={product.images[0]} alt={lang === 'sv' ? (product.name_sv || product.name) : product.name} className={`w-full aspect-square ${product.fit === 'contain' ? 'object-contain p-4' : 'object-cover'}`} />
          </div>
          
          <div>
            <span className="text-xs tracking-widest text-cyan-300 uppercase">{lang === 'sv' ? (product.category_sv || product.category) : product.category}</span>
            <h1 className="text-3xl md:text-4xl font-black mt-2">{lang === 'sv' ? (product.name_sv || product.name) : product.name}</h1>
            {product.tagline && <p className="text-neon font-semibold mt-2">{lang === 'sv' ? (product.tagline_sv || product.tagline) : product.tagline}</p>}
            {product.price && <p className="text-3xl font-black mt-4">{product.price} kr</p>}
            <p className="text-white/70 mt-3 text-sm">{ui.deliveryLong}</p>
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
                  <a onClick={() => rememberPurchase(product)} href={{1:'https://buy.stripe.com/5kQ5kFalCckb7393Imf3a00',2:'https://buy.stripe.com/8x2aEZ3Xebg79bh6Uyf3a01',3:'https://buy.stripe.com/00w28t1P6fwn1IP6Uyf3a02',4:'https://buy.stripe.com/bJe28t51i4RJ0ELbaOf3a03'}[product.id]} target="_blank" rel="noopener noreferrer"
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