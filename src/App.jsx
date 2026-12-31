import { useEffect, useState } from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import { translations } from './translations'
import ProductPage from './ProductPage'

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

// --- نصوص قسم ماكينات البيع حسب اللغة ---
const vendingText = {
  sv: {
    badge: 'NYHET',
    intro: 'Ultm8 säljer även automatiska försäljningsmaskiner för företag, köpcentrum och offentliga miljöer. Vår första modell är en helautomatisk pizzaautomat.',
    pizzaAlt: 'Pizzaautomat som bakar färsk pizza',
    pizzaTitle: 'Pizzaautomat',
    pizzaDesc: 'En helautomatisk pizzaautomat som bakar pizzan färsk inne i maskinen och serverar den varm i kartong, på bara några minuter.',
    pizzaFeatures: [
      'Bakar färskt i maskinen vid 230–250 °C – klar på några minuter',
      'Självutvecklad varmluftsteknik med AI-styrd temperaturkontroll (±1 °C)',
      'Klar på 180–260 sekunder',
      'Öppen dygnet runt, 24/7',
      'Kapacitet: 96 pizzor',
      'Mått: 176 × 114,5 × 235 cm',
      'El: 220V',
      'Embraco-kompressor för kyl och frys',
      'Betalning med kort, Apple Pay, Google Pay och Samsung Pay',
      'Molnplattform: följ försäljning och lager och ladda upp annonser på skärmen',
      'Passar köpcentrum, offentliga platser och företag',
      'CE-, FCC- och CQC-certifierad · ISO 9001'
    ],
    pizzaBtn: 'Fråga eller beställ via Instagram DM',
    customEyebrow: 'Skräddarsydd automat',
    customTitle: 'Har du en egen idé? Vi bygger automaten för den.',
    customDesc: 'Vi erbjuder alla typer av vending machines, helt anpassade efter din idé och din produkt. Berätta vad du vill sälja, så tar vi fram en automat som passar dig: rätt storlek, rätt temperatur, betalning med kort och mobil, och din egen design med din logga på maskinen. Från idé till färdig automat på plats hos dig.',
    customFeatures: [
      'Vilken produkt som helst: mat, drycker, snacks, glass, kaffe, blommor, elektronik och mer',
      'Kyl, frys eller värme efter din produkt',
      'Betalning med kort och mobil',
      'Din egen design och logga på maskinen',
      'Molnplattform för att följa försäljning och lager'
    ],
    customNote: 'Observera: Ett skräddarsytt vendingprojekt tar minst 3 månader i design och tillverkning, eftersom varje maskin byggs på beställning.',
    examplesTitle: 'Exempel på automater vi kan bygga efter din idé.',
    customBtn: 'Berätta om din idé via Instagram DM'
  },
  en: {
    badge: 'NEW',
    intro: 'Ultm8 also sells automatic vending machines for businesses, shopping centres and public venues. Our first model is a fully automatic pizza vending machine.',
    pizzaAlt: 'Pizza vending machine that bakes fresh pizza',
    pizzaTitle: 'Pizza Vending Machine',
    pizzaDesc: 'A fully automatic pizza vending machine that bakes the pizza fresh inside the machine and serves it hot in a box, in just a few minutes.',
    pizzaFeatures: [
      'Bakes fresh inside the machine at 230–250 °C – ready in a few minutes',
      'Self-developed hot-air technology with AI temperature control (±1 °C)',
      'Ready in 180–260 seconds',
      'Open around the clock, 24/7',
      'Capacity: 96 pizzas',
      'Dimensions: 176 × 114.5 × 235 cm',
      'Power: 220V',
      'Embraco compressor for cooling and freezing',
      'Payment by card, Apple Pay, Google Pay and Samsung Pay',
      'Cloud platform: track sales and stock and upload ads to the screen',
      'Suitable for shopping centres, public venues and businesses',
      'CE, FCC and CQC certified · ISO 9001'
    ],
    pizzaBtn: 'Ask or order via Instagram DM',
    customEyebrow: 'Custom vending machine',
    customTitle: "Have an idea of your own? We'll build the machine for it.",
    customDesc: "We offer all types of vending machines, fully customized to your idea and your product. Tell us what you want to sell and we'll create a machine that fits: the right size, the right temperature, card and mobile payment, and your own design with your logo on the machine. From idea to a finished machine at your location.",
    customFeatures: [
      'Any product: food, drinks, snacks, ice cream, coffee, flowers, electronics and more',
      'Cooling, freezing or heating to suit your product',
      'Card and mobile payment',
      'Your own design and logo on the machine',
      'Cloud platform to track sales and stock'
    ],
    customNote: 'Please note: A custom vending project takes at least 3 months for design and production, as every machine is built to order.',
    examplesTitle: 'Examples of machines we can build for your idea.',
    customBtn: 'Tell us your idea via Instagram DM'
  },
  no: {
    badge: 'NYHET',
    intro: 'Ultm8 selger også automatiske salgsautomater for bedrifter, kjøpesentre og offentlige miljøer. Vår første modell er en helautomatisk pizzaautomat.',
    pizzaAlt: 'Pizzaautomat som baker fersk pizza',
    pizzaTitle: 'Pizzaautomat',
    pizzaDesc: 'En helautomatisk pizzaautomat som baker pizzaen fersk inne i maskinen og serverer den varm i eske, på bare noen få minutter.',
    pizzaFeatures: [
      'Baker ferskt i maskinen ved 230–250 °C – klar på noen få minutter',
      'Selvutviklet varmluftsteknologi med AI-styrt temperaturkontroll (±1 °C)',
      'Klar på 180–260 sekunder',
      'Åpen døgnet rundt, 24/7',
      'Kapasitet: 96 pizzaer',
      'Mål: 176 × 114,5 × 235 cm',
      'Strøm: 220V',
      'Embraco-kompressor for kjøling og frysing',
      'Betaling med kort, Apple Pay, Google Pay og Samsung Pay',
      'Skyplattform: følg salg og lager og last opp annonser på skjermen',
      'Passer for kjøpesentre, offentlige steder og bedrifter',
      'CE-, FCC- og CQC-sertifisert · ISO 9001'
    ],
    pizzaBtn: 'Spør eller bestill via Instagram DM',
    customEyebrow: 'Skreddersydd automat',
    customTitle: 'Har du en egen idé? Vi bygger automaten for den.',
    customDesc: 'Vi tilbyr alle typer salgsautomater, helt tilpasset din idé og ditt produkt. Fortell oss hva du vil selge, så lager vi en automat som passer for deg: riktig størrelse, riktig temperatur, betaling med kort og mobil, og ditt eget design med logoen din på maskinen. Fra idé til ferdig automat på plass hos deg.',
    customFeatures: [
      'Hvilket produkt som helst: mat, drikke, snacks, is, kaffe, blomster, elektronikk og mer',
      'Kjøling, frysing eller varme etter produktet ditt',
      'Betaling med kort og mobil',
      'Ditt eget design og logo på maskinen',
      'Skyplattform for å følge salg og lager'
    ],
    customNote: 'Merk: Et skreddersydd automatprosjekt tar minst 3 måneder i design og produksjon, siden hver maskin bygges på bestilling.',
    examplesTitle: 'Eksempler på automater vi kan bygge etter din idé.',
    customBtn: 'Fortell oss om ideen din via Instagram DM'
  },
  da: {
    badge: 'NYHED',
    intro: 'Ultm8 sælger også automatiske salgsautomater til virksomheder, shoppingcentre og offentlige miljøer. Vores første model er en fuldautomatisk pizzaautomat.',
    pizzaAlt: 'Pizzaautomat, der bager frisk pizza',
    pizzaTitle: 'Pizzaautomat',
    pizzaDesc: 'En fuldautomatisk pizzaautomat, der bager pizzaen frisk inde i maskinen og serverer den varm i en æske på bare få minutter.',
    pizzaFeatures: [
      'Bager frisk i maskinen ved 230–250 °C – klar på få minutter',
      'Selvudviklet varmluftsteknologi med AI-styret temperaturkontrol (±1 °C)',
      'Klar på 180–260 sekunder',
      'Åben døgnet rundt, 24/7',
      'Kapacitet: 96 pizzaer',
      'Mål: 176 × 114,5 × 235 cm',
      'Strøm: 220V',
      'Embraco-kompressor til køling og frysning',
      'Betaling med kort, Apple Pay, Google Pay og Samsung Pay',
      'Skyplatform: følg salg og lager og upload annoncer på skærmen',
      'Velegnet til shoppingcentre, offentlige steder og virksomheder',
      'CE-, FCC- og CQC-certificeret · ISO 9001'
    ],
    pizzaBtn: 'Spørg eller bestil via Instagram DM',
    customEyebrow: 'Skræddersyet automat',
    customTitle: 'Har du din egen idé? Vi bygger automaten til den.',
    customDesc: 'Vi tilbyder alle typer salgsautomater, helt tilpasset din idé og dit produkt. Fortæl os, hvad du vil sælge, så laver vi en automat, der passer til dig: den rigtige størrelse, den rigtige temperatur, betaling med kort og mobil og dit eget design med dit logo på maskinen. Fra idé til færdig automat på plads hos dig.',
    customFeatures: [
      'Ethvert produkt: mad, drikkevarer, snacks, is, kaffe, blomster, elektronik og mere',
      'Køling, frysning eller varme efter dit produkt',
      'Betaling med kort og mobil',
      'Dit eget design og logo på maskinen',
      'Skyplatform til at følge salg og lager'
    ],
    customNote: 'Bemærk: Et skræddersyet automatprojekt tager mindst 3 måneder i design og produktion, da hver maskin bygges på bestilling.',
    examplesTitle: 'Eksempler på automater, vi kan bygge efter din idé.',
    customBtn: 'Fortæl os om din idé via Instagram DM'
  },
  fi: {
    badge: 'UUTUUS',
    intro: 'Ultm8 myy myös automaattisia myyntiautomaatteja yrityksille, kauppakeskuksiin ja julkisiin tiloihin. Ensimmäinen mallimme on täysin automaattinen pizza-automaatti.',
    pizzaAlt: 'Pizza-automaatti, joka paistaa tuoretta pizzaa',
    pizzaTitle: 'Pizza-automaatti',
    pizzaDesc: 'Täysin automaattinen pizza-automaatti, joka paistaa pizzan tuoreena koneen sisällä ja tarjoilee sen lämpimänä rasiassa vain muutamassa minuutissa.',
    pizzaFeatures: [
      'Paistaa tuoreena koneessa 230–250 °C:ssa – valmista muutamassa minuutissa',
      'Itse kehitetty kuumailmatekniikka tekoälyohjatulla lämpötilan säädöllä (±1 °C)',
      'Valmista 180–260 sekunnissa',
      'Avoinna ympäri vuorokauden, 24/7',
      'Kapasiteetti: 96 pizzaa',
      'Mitat: 176 × 114,5 × 235 cm',
      'Virta: 220V',
      'Embraco-kompressori jäähdytykseen ja pakastukseen',
      'Maksu kortilla, Apple Paylla, Google Paylla ja Samsung Paylla',
      'Pilvialusta: seuraa myyntiä ja varastoa ja lataa mainoksia näytölle',
      'Sopii kauppakeskuksiin, julkisiin tiloihin ja yrityksille',
      'CE-, FCC- ja CQC-sertifioitu · ISO 9001'
    ],
    pizzaBtn: 'Kysy tai tilaa Instagramin yksityisviestillä',
    customEyebrow: 'Räätälöity automaatti',
    customTitle: 'Onko sinulla oma idea? Rakennamme automaatin sitä varten.',
    customDesc: 'Tarjoamme kaikenlaisia myyntiautomaatteja, täysin räätälöityinä ideasi ja tuotteesi mukaan. Kerro meille, mitä haluat myydä, niin teemme sinulle sopivan automaatin: oikea koko, oikea lämpötila, maksu kortilla ja mobiililla sekä oma designisi ja logosi koneessa. Ideasta valmiiseen automaattiin paikallasi.',
    customFeatures: [
      'Mikä tahansa tuote: ruoka, juomat, välipalat, jäätelö, kahvi, kukat, elektroniikka ja paljon muuta',
      'Jäähdytys, pakastus tai lämmitys tuotteesi mukaan',
      'Maksu kortilla ja mobiililla',
      'Oma designisi ja logosi koneessa',
      'Pilvialusta myynnin ja varaston seuraamiseen'
    ],
    customNote: 'Huomaa: Räätälöity automaattiprojekti kestää vähintään 3 kuukautta suunnittelussa ja valmistuksessa, koska jokainen kone valmistetaan tilauksesta.',
    examplesTitle: 'Esimerkkejä automaateista, joita voimme rakentaa ideasi pohjalta.',
    customBtn: 'Kerro ideastasi Instagramin yksityisviestillä'
  },
  de: {
    badge: 'NEU',
    intro: 'Ultm8 verkauft auch automatische Verkaufsautomaten für Unternehmen, Einkaufszentren und öffentliche Orte. Unser erstes Modell ist ein vollautomatischer Pizzaautomat.',
    pizzaAlt: 'Pizzaautomat, der frische Pizza backt',
    pizzaTitle: 'Pizzaautomat',
    pizzaDesc: 'Ein vollautomatischer Pizzaautomat, der die Pizza frisch in der Maschine backt und sie heiß im Karton serviert, in nur wenigen Minuten.',
    pizzaFeatures: [
      'Backt frisch in der Maschine bei 230–250 °C – in wenigen Minuten fertig',
      'Selbst entwickelte Heißlufttechnik mit KI-Temperatursteuerung (±1 °C)',
      'Fertig in 180–260 Sekunden',
      'Rund um die Uhr geöffnet, 24/7',
      'Kapazität: 96 Pizzen',
      'Maße: 176 × 114,5 × 235 cm',
      'Strom: 220V',
      'Embraco-Kompressor für Kühlung und Gefrieren',
      'Zahlung mit Karte, Apple Pay, Google Pay und Samsung Pay',
      'Cloud-Plattform: Verkäufe und Lager verfolgen und Werbung auf den Bildschirm laden',
      'Geeignet für Einkaufszentren, öffentliche Orte und Unternehmen',
      'CE-, FCC- und CQC-zertifiziert · ISO 9001'
    ],
    pizzaBtn: 'Per Instagram-DM fragen oder bestellen',
    customEyebrow: 'Maßgeschneiderter Automat',
    customTitle: 'Hast du eine eigene Idee? Wir bauen den Automaten dafür.',
    customDesc: 'Wir bieten alle Arten von Verkaufsautomaten, vollständig angepasst an deine Idee und dein Produkt. Erzähl uns, was du verkaufen möchtest, und wir bauen einen Automaten, der passt: die richtige Größe, die richtige Temperatur, Zahlung mit Karte und Handy und dein eigenes Design mit deinem Logo auf der Maschine. Von der Idee zum fertigen Automaten bei dir vor Ort.',
    customFeatures: [
      'Jedes Produkt: Essen, Getränke, Snacks, Eis, Kaffee, Blumen, Elektronik und mehr',
      'Kühlung, Gefrieren oder Wärme passend zu deinem Produkt',
      'Zahlung mit Karte und Handy',
      'Dein eigenes Design und Logo auf der Maschine',
      'Cloud-Plattform zum Verfolgen von Verkäufen und Lager'
    ],
    customNote: 'Hinweis: Ein maßgeschneidertes Automatenprojekt dauert mindestens 3 Monate in Design und Produktion, da jede Maschine auf Bestellung gebaut wird.',
    examplesTitle: 'Beispiele für Automaten, die wir nach deiner Idee bauen können.',
    customBtn: 'Erzähl uns per Instagram-DM von deiner Idee'
  },
  fr: {
    badge: 'NOUVEAU',
    intro: 'Ultm8 vend également des distributeurs automatiques pour les entreprises, les centres commerciaux et les lieux publics. Notre premier modèle est un distributeur de pizzas entièrement automatique.',
    pizzaAlt: 'Distributeur de pizzas qui cuit des pizzas fraîches',
    pizzaTitle: 'Distributeur de pizzas',
    pizzaDesc: 'Un distributeur de pizzas entièrement automatique qui cuit la pizza fraîchement à l\'intérieur de la machine et la sert chaude dans un carton, en quelques minutes seulement.',
    pizzaFeatures: [
      'Cuit fraîchement dans la machine à 230–250 °C – prêt en quelques minutes',
      'Technologie à air chaud développée par nos soins avec contrôle de température par IA (±1 °C)',
      'Prêt en 180 à 260 secondes',
      'Ouvert 24 h/24, 7 j/7',
      'Capacité : 96 pizzas',
      'Dimensions : 176 × 114,5 × 235 cm',
      'Alimentation : 220V',
      'Compresseur Embraco pour le refroidissement et la congélation',
      'Paiement par carte, Apple Pay, Google Pay et Samsung Pay',
      'Plateforme cloud : suis les ventes et le stock et charge des publicités sur l\'écran',
      'Adapté aux centres commerciaux, lieux publics et entreprises',
      'Certifié CE, FCC et CQC · ISO 9001'
    ],
    pizzaBtn: 'Demander ou commander via DM Instagram',
    customEyebrow: 'Distributeur sur mesure',
    customTitle: 'Tu as ta propre idée ? Nous construisons le distributeur pour elle.',
    customDesc: 'Nous proposons tous types de distributeurs automatiques, entièrement adaptés à ton idée et à ton produit. Dis-nous ce que tu veux vendre et nous créerons un distributeur adapté : la bonne taille, la bonne température, le paiement par carte et mobile, et ton propre design avec ton logo sur la machine. De l\'idée au distributeur terminé chez toi.',
    customFeatures: [
      'N\'importe quel produit : nourriture, boissons, snacks, glaces, café, fleurs, électronique et plus',
      'Réfrigération, congélation ou chauffage selon ton produit',
      'Paiement par carte et mobile',
      'Ton propre design et logo sur la machine',
      'Plateforme cloud pour suivre les ventes et le stock'
    ],
    customNote: 'Remarque : un projet de distributeur sur mesure prend au moins 3 mois de conception et de production, car chaque machine est fabriquée sur commande.',
    examplesTitle: 'Exemples de distributeurs que nous pouvons construire selon ton idée.',
    customBtn: 'Raconte-nous ton idée via DM Instagram'
  },
  it: {
    badge: 'NOVITÀ',
    intro: 'Ultm8 vende anche distributori automatici per aziende, centri commerciali e luoghi pubblici. Il nostro primo modello è un distributore di pizze completamente automatico.',
    pizzaAlt: 'Distributore di pizze che cuoce pizze fresche',
    pizzaTitle: 'Distributore di pizze',
    pizzaDesc: 'Un distributore di pizze completamente automatico che cuoce la pizza fresca all\'interno della macchina e la serve calda in un cartone, in pochi minuti.',
    pizzaFeatures: [
      'Cuoce fresca nella macchina a 230–250 °C – pronta in pochi minuti',
      'Tecnologia ad aria calda sviluppata da noi con controllo della temperatura tramite IA (±1 °C)',
      'Pronta in 180–260 secondi',
      'Aperto 24 ore su 24, 7 giorni su 7',
      'Capacità: 96 pizze',
      'Dimensioni: 176 × 114,5 × 235 cm',
      'Alimentazione: 220V',
      'Compressore Embraco per raffreddamento e congelamento',
      'Pagamento con carta, Apple Pay, Google Pay e Samsung Pay',
      'Piattaforma cloud: segui vendite e magazzino e carica pubblicità sullo schermo',
      'Adatto a centri commerciali, luoghi pubblici e aziende',
      'Certificato CE, FCC e CQC · ISO 9001'
    ],
    pizzaBtn: 'Chiedi o ordina tramite DM su Instagram',
    customEyebrow: 'Distributore su misura',
    customTitle: 'Hai un\'idea tua? Costruiamo il distributore per realizzarla.',
    customDesc: 'Offriamo tutti i tipi di distributori automatici, completamente personalizzati per la tua idea e il tuo prodotto. Dicci cosa vuoi vendere e creeremo un distributore su misura: dimensioni giuste, temperatura giusta, pagamento con carta e mobile e il tuo design con il tuo logo sulla macchina. Dall\'idea al distributore finito da te.',
    customFeatures: [
      'Qualsiasi prodotto: cibo, bevande, snack, gelato, caffè, fiori, elettronica e altro',
      'Raffreddamento, congelamento o riscaldamento in base al tuo prodotto',
      'Pagamento con carta e mobile',
      'Il tuo design e logo sulla macchina',
      'Piattaforma cloud per seguire vendite e magazzino'
    ],
    customNote: 'Nota: un progetto di distributore su misura richiede almeno 3 mesi tra progettazione e produzione, perché ogni macchina è costruita su ordinazione.',
    examplesTitle: 'Esempi di distributori che possiamo costruire secondo la tua idea.',
    customBtn: 'Raccontaci la tua idea tramite DM su Instagram'
  },
  es: {
    badge: 'NUEVO',
    intro: 'Ultm8 también vende máquinas expendedoras automáticas para empresas, centros comerciales y espacios públicos. Nuestro primer modelo es una máquina de pizzas totalmente automática.',
    pizzaAlt: 'Máquina de pizzas que hornea pizza fresca',
    pizzaTitle: 'Máquina de pizzas',
    pizzaDesc: 'Una máquina de pizzas totalmente automática que hornea la pizza fresca dentro de la máquina y la sirve caliente en una caja, en solo unos minutos.',
    pizzaFeatures: [
      'Hornea fresca dentro de la máquina a 230–250 °C – lista en pocos minutos',
      'Tecnología de aire caliente propia con control de temperatura por IA (±1 °C)',
      'Lista en 180–260 segundos',
      'Abierta las 24 horas, 7 días a la semana',
      'Capacidad: 96 pizzas',
      'Medidas: 176 × 114,5 × 235 cm',
      'Alimentación: 220V',
      'Compresor Embraco para refrigeración y congelación',
      'Pago con tarjeta, Apple Pay, Google Pay y Samsung Pay',
      'Plataforma en la nube: sigue las ventas y el stock y sube anuncios a la pantalla',
      'Adecuada para centros comerciales, espacios públicos y empresas',
      'Certificado CE, FCC y CQC · ISO 9001'
    ],
    pizzaBtn: 'Pregunta o pide por DM en Instagram',
    customEyebrow: 'Máquina a medida',
    customTitle: '¿Tienes tu propia idea? Construimos la máquina para ella.',
    customDesc: 'Ofrecemos todo tipo de máquinas expendedoras, totalmente adaptadas a tu idea y tu producto. Cuéntanos qué quieres vender y crearemos una máquina a tu medida: el tamaño adecuado, la temperatura adecuada, pago con tarjeta y móvil, y tu propio diseño con tu logo en la máquina. De la idea a la máquina terminada en tu ubicación.',
    customFeatures: [
      'Cualquier producto: comida, bebidas, snacks, helado, café, flores, electrónica y más',
      'Refrigeración, congelación o calor según tu producto',
      'Pago con tarjeta y móvil',
      'Tu propio diseño y logo en la máquina',
      'Plataforma en la nube para seguir ventas y stock'
    ],
    customNote: 'Nota: un proyecto de máquina a medida tarda al menos 3 meses en diseño y producción, ya que cada máquina se fabrica bajo pedido.',
    examplesTitle: 'Ejemplos de máquinas que podemos construir según tu idea.',
    customBtn: 'Cuéntanos tu idea por DM en Instagram'
  },
  nl: {
    badge: 'NIEUW',
    intro: 'Ultm8 verkoopt ook automatische verkoopautomaten voor bedrijven, winkelcentra en openbare locaties. Ons eerste model is een volautomatische pizzaautomaat.',
    pizzaAlt: 'Pizzaautomaat die verse pizza bakt',
    pizzaTitle: 'Pizzaautomaat',
    pizzaDesc: 'Een volautomatische pizzaautomaat die de pizza vers in de machine bakt en hem warm in een doos serveert, in slechts enkele minuten.',
    pizzaFeatures: [
      'Bakt vers in de machine op 230–250 °C – binnen enkele minuten klaar',
      'Zelfontwikkelde heteluchttechnologie met AI-temperatuurregeling (±1 °C)',
      'Klaar in 180–260 seconden',
      'Dag en nacht open, 24/7',
      'Capaciteit: 96 pizza\'s',
      'Afmetingen: 176 × 114,5 × 235 cm',
      'Voeding: 220V',
      'Embraco-compressor voor koelen en vriezen',
      'Betaling met kaart, Apple Pay, Google Pay en Samsung Pay',
      'Cloudplatform: volg verkopen en voorraad en upload advertenties naar het scherm',
      'Geschikt voor winkelcentra, openbare locaties en bedrijven',
      'CE-, FCC- en CQC-gecertificeerd · ISO 9001'
    ],
    pizzaBtn: 'Vraag of bestel via DM op Instagram',
    customEyebrow: 'Automaat op maat',
    customTitle: 'Heb je een eigen idee? Wij bouwen de automaat ervoor.',
    customDesc: 'Wij bieden alle soorten verkoopautomaten, volledig aangepast aan jouw idee en product. Vertel ons wat je wilt verkopen en wij maken een automaat die past: de juiste maat, de juiste temperatuur, betaling met kaart en mobiel, en je eigen ontwerp met je logo op de machine. Van idee tot afgewerkte automaat op jouw locatie.',
    customFeatures: [
      'Elk product: eten, drinken, snacks, ijs, koffie, bloemen, elektronica en meer',
      'Koelen, vriezen of verwarmen passend bij je product',
      'Betaling met kaart en mobiel',
      'Je eigen ontwerp en logo op de machine',
      'Cloudplatform om verkopen en voorraad te volgen'
    ],
    customNote: 'Let op: een automaatproject op maat duurt minimaal 3 maanden aan ontwerp en productie, omdat elke machine op bestelling wordt gebouwd.',
    examplesTitle: 'Voorbeelden van automaten die we naar jouw idee kunnen bouwen.',
    customBtn: 'Vertel ons je idee via DM op Instagram'
  },
  pl: {
    badge: 'NOWOŚĆ',
    intro: 'Ultm8 sprzedaje również automaty vendingowe dla firm, centrów handlowych i miejsc publicznych. Nasz pierwszy model to w pełni automatyczny automat do pizzy.',
    pizzaAlt: 'Automat do pizzy, który piecze świeżą pizzę',
    pizzaTitle: 'Automat do pizzy',
    pizzaDesc: 'W pełni automatyczny automat do pizzy, który piecze pizzę świeżą wewnątrz maszyny i podaje ją gorącą w pudełku, w zaledwie kilka minut.',
    pizzaFeatures: [
      'Piecze świeżą pizzę w maszynie w 230–250 °C – gotowa w kilka minut',
      'Własna technologia gorącego powietrza ze sterowaniem temperaturą przez AI (±1 °C)',
      'Gotowa w 180–260 sekund',
      'Otwarty przez całą dobę, 24/7',
      'Pojemność: 96 pizz',
      'Wymiary: 176 × 114,5 × 235 cm',
      'Zasilanie: 220V',
      'Sprężarka Embraco do chłodzenia i mrożenia',
      'Płatność kartą, Apple Pay, Google Pay i Samsung Pay',
      'Platforma chmurowa: śledź sprzedaż i zapasy oraz wgrywaj reklamy na ekran',
      'Odpowiedni do centrów handlowych, miejsc publicznych i firm',
      'Certyfikaty CE, FCC i CQC · ISO 9001'
    ],
    pizzaBtn: 'Zapytaj lub zamów przez DM na Instagramie',
    customEyebrow: 'Automat na zamówienie',
    customTitle: 'Masz własny pomysł? Zbudujemy do niego automat.',
    customDesc: 'Oferujemy wszystkie rodzaje automatów vendingowych, w pełni dostosowane do Twojego pomysłu i produktu. Powiedz nam, co chcesz sprzedawać, a stworzymy automat dopasowany do Ciebie: odpowiedni rozmiar, odpowiednia temperatura, płatność kartą i telefonem oraz Twój własny projekt z Twoim logo na maszynie. Od pomysłu do gotowego automatu w Twojej lokalizacji.',
    customFeatures: [
      'Dowolny produkt: jedzenie, napoje, przekąski, lody, kawa, kwiaty, elektronika i więcej',
      'Chłodzenie, mrożenie lub ogrzewanie dopasowane do Twojego produktu',
      'Płatność kartą i telefonem',
      'Twój własny projekt i logo na maszynie',
      'Platforma chmurowa do śledzenia sprzedaży i zapasów'
    ],
    customNote: 'Uwaga: projekt automatu na zamówienie trwa co najmniej 3 miesiące (projektowanie i produkcja), ponieważ każda maszyna jest budowana na zamówienie.',
    examplesTitle: 'Przykłady automatów, które możemy zbudować według Twojego pomysłu.',
    customBtn: 'Opowiedz nam o swoim pomyśle przez DM na Instagramie'
  },
  ar: {
    badge: 'جديد',
    intro: 'تبيع Ultm8 أيضًا ماكينات بيع آلية للشركات والمراكز التجارية والأماكن العامة. أول موديل لدينا هو ماكينة بيتزا آلية بالكامل.',
    pizzaAlt: 'ماكينة بيتزا تخبز البيتزا طازجة',
    pizzaTitle: 'ماكينة بيتزا',
    pizzaDesc: 'ماكينة بيتزا آلية بالكامل تخبز البيتزا طازجة داخل الماكينة وتقدمها ساخنة في علبة، في دقائق قليلة فقط.',
    pizzaFeatures: [
      'تخبز طازجة داخل الماكينة عند 230–250 درجة مئوية – جاهزة في دقائق',
      'تقنية هواء ساخن مطورة ذاتيًا مع تحكم بالحرارة بالذكاء الاصطناعي (±1 درجة)',
      'جاهزة في 180–260 ثانية',
      'مفتوحة على مدار الساعة 24/7',
      'السعة: 96 بيتزا',
      'الأبعاد: 176 × 114.5 × 235 سم',
      'الكهرباء: 220V',
      'ضاغط Embraco للتبريد والتجميد',
      'الدفع بالبطاقة وApple Pay وGoogle Pay وSamsung Pay',
      'منصة سحابية: تابع المبيعات والمخزون وارفع الإعلانات على الشاشة',
      'مناسبة للمراكز التجارية والأماكن العامة والشركات',
      'معتمدة CE وFCC وCQC · ISO 9001'
    ],
    pizzaBtn: 'اسأل أو اطلب عبر رسائل إنستغرام',
    customEyebrow: 'ماكينة حسب الطلب',
    customTitle: 'عندك فكرة خاصة؟ نبني الماكينة من أجلها.',
    customDesc: 'نوفر جميع أنواع ماكينات البيع، مخصصة بالكامل لفكرتك ومنتجك. أخبرنا بما تريد بيعه وسنصنع ماكينة تناسبك: الحجم المناسب، الحرارة المناسبة، الدفع بالبطاقة والهاتف، وتصميمك الخاص مع شعارك على الماكينة. من الفكرة إلى ماكينة جاهزة في موقعك.',
    customFeatures: [
      'أي منتج: طعام ومشروبات ووجبات خفيفة وآيس كريم وقهوة وزهور وإلكترونيات والمزيد',
      'تبريد أو تجميد أو تسخين حسب منتجك',
      'الدفع بالبطاقة والهاتف',
      'تصميمك وشعارك الخاص على الماكينة',
      'منصة سحابية لمتابعة المبيعات والمخزون'
    ],
    customNote: 'ملاحظة: مشروع الماكينة المخصصة يستغرق 3 أشهر على الأقل في التصميم والتصنيع، لأن كل ماكينة تُبنى حسب الطلب.',
    examplesTitle: 'أمثلة لماكينات يمكننا بناؤها حسب فكرتك.',
    customBtn: 'أخبرنا بفكرتك عبر رسائل إنستغرام'
  }
}

// --- الصفحة الرئيسية ---
function HomePage() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [cat, setCat] = useState('All')
  const [q, setQ] = useState('')
  
  const [lang, setLangState] = useState(() => { try { return localStorage.getItem('ultm8-lang') || 'sv' } catch (e) { return 'sv' } })
  const setLang = (l) => { setLangState(l); try { localStorage.setItem('ultm8-lang', l) } catch (e) {} }
  const t = translations[lang]
  const v = vendingText[lang] || vendingText.en

  useEffect(() => {
    fetch('/products.json').then(r => r.json()).then(setProducts).catch(() => {}).finally(() => setLoading(false))
  }, [])

  const cats = ['All', ...new Set(products.map(p => p.category))]
  const shown = products.filter(p => (cat === 'All' || p.category === cat) && (p.name + ' ' + (p.name_sv || '')).toLowerCase().includes(q.trim().toLowerCase()))

  return (
    <div dir={lang === 'ar' ? 'rtl' : 'ltr'} className="min-h-screen bg-[#07070d] text-white overflow-x-hidden">
      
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
              <button onClick={() => setLang('no')} className={`px-2 py-1 rounded-full transition ${lang === 'no' ? 'bg-white text-black font-bold' : 'hover:text-white'}`}>NO</button>
              <button onClick={() => setLang('da')} className={`px-2 py-1 rounded-full transition ${lang === 'da' ? 'bg-white text-black font-bold' : 'hover:text-white'}`}>DA</button>
              <button onClick={() => setLang('fi')} className={`px-2 py-1 rounded-full transition ${lang === 'fi' ? 'bg-white text-black font-bold' : 'hover:text-white'}`}>FI</button><button onClick={() => setLang('de')} className={`px-2 py-1 rounded-full transition ${lang === 'de' ? 'bg-white text-black font-bold' : 'hover:text-white'}`}>DE</button><button onClick={() => setLang('fr')} className={`px-2 py-1 rounded-full transition ${lang === 'fr' ? 'bg-white text-black font-bold' : 'hover:text-white'}`}>FR</button><button onClick={() => setLang('it')} className={`px-2 py-1 rounded-full transition ${lang === 'it' ? 'bg-white text-black font-bold' : 'hover:text-white'}`}>IT</button><button onClick={() => setLang('es')} className={`px-2 py-1 rounded-full transition ${lang === 'es' ? 'bg-white text-black font-bold' : 'hover:text-white'}`}>ES</button><button onClick={() => setLang('nl')} className={`px-2 py-1 rounded-full transition ${lang === 'nl' ? 'bg-white text-black font-bold' : 'hover:text-white'}`}>NL</button><button onClick={() => setLang('pl')} className={`px-2 py-1 rounded-full transition ${lang === 'pl' ? 'bg-white text-black font-bold' : 'hover:text-white'}`}>PL</button><button onClick={() => setLang('ar')} className={`px-2 py-1 rounded-full transition ${lang === 'ar' ? 'bg-white text-black font-bold' : 'hover:text-white'}`}>AR</button>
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
            <p className="inline-block text-xs tracking-[.3em] text-cyan-300 border border-cyan-300/40 rounded-full px-4 py-1 mb-6">{v.badge}</p>
            <h2 className="text-3xl md:text-4xl font-black">Vending <span className="text-neon">Machines</span></h2>
            <p className="text-white/50 mt-3 max-w-2xl mx-auto">{v.intro}</p>
          </div>
          <div className="grid md:grid-cols-2 gap-8 items-stretch">
            <div className="bg-[#0f0f1a] p-4 md:p-8 rounded-3xl border border-white/10">
              <div className="bg-white rounded-xl overflow-hidden">
                <img src="/images/pizza-machine-ultm8.svg" alt={v.pizzaAlt} loading="lazy" className="w-full h-auto" />
              </div>
              <div className="mt-6">
                <span className="text-xs tracking-widest text-cyan-300 uppercase">Vending Machines</span>
                <h3 className="text-2xl md:text-3xl font-black mt-2">{v.pizzaTitle}</h3>
                <p className="text-white/70 mt-3">{v.pizzaDesc}</p>
                <ul className="mt-5 space-y-2 text-sm text-white/80">
                  <li>🍕 {v.pizzaFeatures[0]}</li>
                  <li>🌡️ {v.pizzaFeatures[1]}</li>
                  <li>⏱️ {v.pizzaFeatures[2]}</li>
                  <li>🕒 {v.pizzaFeatures[3]}</li>
                  <li>📦 {v.pizzaFeatures[4]}</li>
                  <li>📐 {v.pizzaFeatures[5]}</li>
                  <li>🔌 {v.pizzaFeatures[6]}</li>
                  <li>❄️ {v.pizzaFeatures[7]}</li>
                  <li>💳 {v.pizzaFeatures[8]}</li>
                  <li>☁️ {v.pizzaFeatures[9]}</li>
                  <li>📍 {v.pizzaFeatures[10]}</li>
                  <li>✅ {v.pizzaFeatures[11]}</li>
                </ul>
                <a href="https://ig.me/m/ultm8.se" target="_blank" rel="noopener noreferrer" className="inline-block mt-8 px-6 py-3 rounded-full font-semibold bg-gradient-to-r from-fuchsia-500 to-pink-500 hover:scale-105 transition">
                  {v.pizzaBtn}
                </a>
              </div>
            </div>
            <div className="bg-[#0f0f1a] p-4 md:p-8 rounded-3xl border border-white/10 flex flex-col">
              <span className="text-xs tracking-widest text-cyan-300 uppercase">{v.customEyebrow}</span>
              <h3 className="text-2xl md:text-3xl font-black mt-2">{v.customTitle}</h3>
              <p className="text-white/70 mt-3">{v.customDesc}</p>
              <ul className="mt-5 space-y-2 text-sm text-white/80">
                <li>🛠️ {v.customFeatures[0]}</li>
                <li>❄️ {v.customFeatures[1]}</li>
                <li>💳 {v.customFeatures[2]}</li>
                <li>🎨 {v.customFeatures[3]}</li>
                <li>☁️ {v.customFeatures[4]}</li>
              </ul>
              <p className="mt-6 rounded-xl border border-amber-300/40 bg-amber-300/10 px-4 py-3 text-sm text-amber-200">⏳ {v.customNote}</p>
              <p className="mt-6 text-sm font-semibold text-white/90">{v.examplesTitle}</p>
              <div className="mt-3 grid grid-cols-3 gap-2">
                {[
                  { src: '/images/example-flowers.svg', sv: 'Blommor', en: 'Flowers', no: 'Blomster', da: 'Blomster', fi: 'Kukat', de: 'Blumen', fr: 'Fleurs', it: 'Fiori', es: 'Flores', nl: 'Bloemen', pl: 'Kwiaty', ar: 'زهور' },
                  { src: '/images/example-snacks.svg', sv: 'Snacks & dryck', en: 'Snacks & drinks', no: 'Snacks og drikke', da: 'Snacks og drikke', fi: 'Välipalat ja juomat', de: 'Snacks & Getränke', fr: 'Snacks et boissons', it: 'Snack e bevande', es: 'Snacks y bebidas', nl: 'Snacks en drankjes', pl: 'Przekąski i napoje', ar: 'وجبات خفيفة ومشروبات' },
                  { src: '/images/example-freshfood.svg', sv: 'Färsk mat', en: 'Fresh food', no: 'Fersk mat', da: 'Frisk mad', fi: 'Tuoretta ruokaa', de: 'Frisches Essen', fr: 'Nourriture fraîche', it: 'Cibo fresco', es: 'Comida fresca', nl: 'Vers eten', pl: 'Świeże jedzenie', ar: 'طعام طازج' },
                  { src: '/images/example-noodles.svg', sv: 'Nudlar', en: 'Noodles', no: 'Nudler', da: 'Nudler', fi: 'Nuudelit', de: 'Nudeln', fr: 'Nouilles', it: 'Noodle', es: 'Fideos', nl: 'Noedels', pl: 'Makarony', ar: 'نودلز' },
                  { src: '/images/example-perfume.svg', sv: 'Parfym', en: 'Perfume', no: 'Parfyme', da: 'Parfume', fi: 'Hajuvesi', de: 'Parfüm', fr: 'Parfum', it: 'Profumo', es: 'Perfume', nl: 'Parfum', pl: 'Perfumy', ar: 'عطور' },
                  { src: '/images/example-giftbox.svg', sv: 'Presentbox', en: 'Gift box', no: 'Gaveeske', da: 'Gaveæske', fi: 'Lahjapakkaus', de: 'Geschenkbox', fr: 'Coffret cadeau', it: 'Confezione regalo', es: 'Caja de regalo', nl: 'Cadeauverpakking', pl: 'Pudełko prezentowe', ar: 'علبة هدايا' },
                ].map((ex) => (
                  <figure key={ex.src} className="overflow-hidden rounded-xl border border-white/10">
                    <img src={ex.src} alt={ex[lang] || ex.en} loading="lazy" className="w-full h-auto" />
                    <figcaption className="bg-white/5 px-1 py-1.5 text-center text-[11px] text-white/70">{ex[lang] || ex.en}</figcaption>
                  </figure>
                ))}
              </div>
              <div className="mt-auto pt-8">
                <a href="https://ig.me/m/ultm8.se" target="_blank" rel="noopener noreferrer" className="inline-block px-6 py-3 rounded-full font-semibold bg-gradient-to-r from-fuchsia-500 to-pink-500 hover:scale-105 transition">
                  {v.customBtn}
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

