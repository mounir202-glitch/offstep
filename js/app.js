(() => {
  "use strict";

  /* ------------------------------------------------------------------
     OFFSTEP — interactive showroom
     Fictional portfolio demonstration. No real orders are processed.
  ------------------------------------------------------------------ */

  const IMG = (n) => `photos/sneaker-${String(n).padStart(2, "0")}.png`;
  const PHOTO_HERO = "photos/hero-sneaker.png";
  const PHOTO_EDITORIAL = "photos/editorial-showroom.jpg";
  const FREE_DELIVERY_MIN = 15000;
  const MAX_QTY = 5;

  const PRODUCTS = [
    {
      id: 1, no: "OFS-001", brand: "Nike", name: "Air Force 1",
      price: 7500, sizes: [39, 40, 41, 42, 43, 44, 45], isNew: true,
      color: { en: "White", fr: "Blanc", ar: "أبيض" },
      desc: {
        en: "The original court icon in crisp triple white leather. Clean lines, timeless proportions, an essential for every rotation.",
        fr: "L'icône du terrain dans un cuir blanc immaculé. Lignes épurées, proportions intemporelles, indispensable à toute rotation.",
        ar: "أيقونة الملعب بجلد أبيض نقي. خطوط نظيفة وتناسب خالد وأساسي في كل خزانة."
      }
    },
    {
      id: 2, no: "OFS-002", brand: "Nike", name: "Dunk Low Panda",
      price: 7900, sizes: [38, 39, 40, 41, 42, 43, 44], isNew: true,
      color: { en: "Panda", fr: "Panda", ar: "باندا" },
      desc: {
        en: "Black-and-white contrast, a low profile and everyday comfort. The Panda has become the uniform of a generation.",
        fr: "Contraste noir et blanc, profil bas et confort quotidien. La Panda est devenue l'uniforme d'une génération.",
        ar: "تباين الأسود والأبيض مع قصة منخفضة وراحة يومية. أصبحت باندا زي جيل كامل."
      }
    },
    {
      id: 3, no: "OFS-003", brand: "Nike", name: "Air Max Triple Black",
      price: 8000, sizes: [40, 41, 42, 43, 44, 45, 46], isNew: false,
      color: { en: "Triple Black", fr: "Triple Noir", ar: "أسود كامل" },
      desc: {
        en: "An all-black Air Max with visible cushioning and stealth attitude. Quiet on the surface, loud in the details.",
        fr: "Une Air Max entièrement noire, amorti visible et allure furtive. Discrète en surface, affirmée dans les détails.",
        ar: "إير ماكس سوداء بالكامل بتوسيد ظاهر وحضور خفي. هادئة المظهر، جريئة في التفاصيل."
      }
    },
    {
      id: 4, no: "OFS-004", brand: "Nike", name: "Air Jordan 1 Chicago",
      price: 7800, sizes: [40, 41, 42, 43, 44, 45], isNew: true,
      color: { en: "Chicago", fr: "Chicago", ar: "شيكاغو" },
      desc: {
        en: "Red, white and black — the most storied Jordan colorway. A piece of basketball history on your feet.",
        fr: "Rouge, blanc et noir — le coloris Jordan le plus mythique. Un fragment d'histoire du basket à vos pieds.",
        ar: "أحمر وأبيض وأسود — أشهر ألوان جوردان. قطعة من تاريخ كرة السلة على قدميك."
      }
    },
    {
      id: 5, no: "OFS-005", brand: "Nike", name: "Air Jordan 4 White / Grey",
      price: 7600, sizes: [39, 40, 41, 42, 43, 44, 45], isNew: false,
      color: { en: "White / Grey", fr: "Blanc / Gris", ar: "أبيض / رمادي" },
      desc: {
        en: "Tumbled white leather, grey accents and visible Air. Structured, collectible, unmistakably Jordan.",
        fr: "Cuir blanc granuleux, accents gris et Air visible. Structurée, collectionnable, incontestablement Jordan.",
        ar: "جلد أبيض محبب ولمسات رمادية وهواء ظاهر. صلبة وقابلة للجمع وواضحة الهوية."
      }
    },
    {
      id: 6, no: "OFS-006", brand: "Adidas", name: "Campus Grey",
      price: 5900, sizes: [38, 39, 40, 41, 42, 43, 44], isNew: false,
      color: { en: "Grey", fr: "Gris", ar: "رمادي" },
      desc: {
        en: "Soft grey suede with a low, skate-ready silhouette. A quiet classic that works with everything.",
        fr: "Suède gris doux et silhouette basse inspirée du skate. Un classique discret qui va avec tout.",
        ar: "شمواه رمادي ناعم بقصة منخفضة مستوحاة من التزلج. كلاسيكي هادئ يناسب كل شيء."
      }
    },
    {
      id: 7, no: "OFS-007", brand: "Adidas", name: "Samba White / Black",
      price: 6500, sizes: [38, 39, 40, 41, 42, 43, 44, 45], isNew: true,
      color: { en: "White / Black", fr: "Blanc / Noir", ar: "أبيض / أسود" },
      desc: {
        en: "White leather, black stripes and a gum sole. The terrace classic that never left the conversation.",
        fr: "Cuir blanc, bandes noires et semelle gomme. Le classique des tribunes qui n'a jamais quitté la conversation.",
        ar: "جلد أبيض وخطوط سوداء ونعل مطاطي. كلاسيكي المدرجات الذي لم يغادر الواجهة أبداً."
      }
    },
    {
      id: 8, no: "OFS-008", brand: "Adidas", name: "Forum White / Navy",
      price: 6900, sizes: [39, 40, 41, 42, 43, 44, 45, 46], isNew: false,
      color: { en: "White / Navy", fr: "Blanc / Marine", ar: "أبيض / كحلي" },
      desc: {
        en: "Retro basketball profile in white and navy, with a strap and bold '80s attitude.",
        fr: "Profil basket rétro en blanc et marine, avec sangle et attitude eighties assumée.",
        ar: "قصة كرة سلة ريترو بالأبيض والكحلي، مع شريط وحضور جريء من الثمانينات."
      }
    },
    {
      id: 9, no: "OFS-009", brand: "New Balance", name: "550 White / Green",
      price: 7200, sizes: [39, 40, 41, 42, 43, 44, 45], isNew: true,
      color: { en: "White / Green", fr: "Blanc / Vert", ar: "أبيض / أخضر" },
      desc: {
        en: "White and green with '80s basketball DNA. Low, precise and effortlessly clean.",
        fr: "Blanc et vert, ADN basket des années 80. Basse, précise et naturellement propre.",
        ar: "أبيض وأخضر بحمض كرة السلة الثمانينات. منخفض ودقيق ونظيف بلا مجهود."
      }
    },
    {
      id: 10, no: "OFS-010", brand: "New Balance", name: "9060 Grey",
      price: 7400, sizes: [40, 41, 42, 43, 44, 45, 46], isNew: true,
      color: { en: "Grey", fr: "Gris", ar: "رمادي" },
      desc: {
        en: "A sculpted grey runner with stacked cushioning and exaggerated lines. Future-facing comfort.",
        fr: "Une runner grise sculptée, amorti empilé et lignes exagérées. Le confort tourné vers l'avenir.",
        ar: "حذاء جري رمادي منحوت بتوسيد متراكم وخطوط مبالغ فيها. راحة متجهة إلى المستقبل."
      }
    }
  ];

  const WILAYAS = [
    { code: "16", name: { en: "Algiers", fr: "Alger", ar: "الجزائر" }, fee: 400 },
    { code: "31", name: { en: "Oran", fr: "Oran", ar: "وهران" }, fee: 700 },
    { code: "25", name: { en: "Constantine", fr: "Constantine", ar: "قسنطينة" }, fee: 700 },
    { code: "23", name: { en: "Annaba", fr: "Annaba", ar: "عنابة" }, fee: 800 },
    { code: "09", name: { en: "Blida", fr: "Blida", ar: "البليدة" }, fee: 450 },
    { code: "35", name: { en: "Boumerdès", fr: "Boumerdès", ar: "بومرداس" }, fee: 500 },
    { code: "15", name: { en: "Tizi Ouzou", fr: "Tizi Ouzou", ar: "تيزي وزو" }, fee: 550 },
    { code: "06", name: { en: "Béjaïa", fr: "Béjaïa", ar: "بجاية" }, fee: 650 },
    { code: "19", name: { en: "Sétif", fr: "Sétif", ar: "سطيف" }, fee: 650 },
    { code: "05", name: { en: "Batna", fr: "Batna", ar: "باتنة" }, fee: 700 },
    { code: "13", name: { en: "Tlemcen", fr: "Tlemcen", ar: "تلمسان" }, fee: 900 },
    { code: "22", name: { en: "Sidi Bel Abbès", fr: "Sidi Bel Abbès", ar: "سيدي بلعباس" }, fee: 850 },
    { code: "07", name: { en: "Biskra", fr: "Biskra", ar: "بسكرة" }, fee: 900 },
    { code: "30", name: { en: "Ouargla", fr: "Ouargla", ar: "ورقلة" }, fee: 1000 },
    { code: "47", name: { en: "Ghardaïa", fr: "Ghardaïa", ar: "غرداية" }, fee: 1000 },
    { code: "17", name: { en: "Djelfa", fr: "Djelfa", ar: "الجلفة" }, fee: 800 },
    { code: "14", name: { en: "Tiaret", fr: "Tiaret", ar: "تيارت" }, fee: 850 },
    { code: "27", name: { en: "Mostaganem", fr: "Mostaganem", ar: "مستغانم" }, fee: 800 },
    { code: "21", name: { en: "Skikda", fr: "Skikda", ar: "سكيكدة" }, fee: 800 },
    { code: "01", name: { en: "Adrar", fr: "Adrar", ar: "أدرار" }, fee: 1100 }
  ];

  const EN = {
    "meta.title": "OFFSTEP — Step Into Your Style",
    "meta.description": "An immersive sneaker showroom from Algiers. Ten icons, three lighting atmospheres, cinematic product presentation and a fictional cash-on-delivery checkout.",
    "nav.home": "Home",
    "nav.collection": "Collection",
    "nav.new": "New Arrivals",
    "nav.about": "About",
    "nav.contact": "Contact",
    "a11y.skip": "Skip to content",
    "a11y.lang": "Language",
    "a11y.bag": "Open shopping bag",
    "a11y.menu": "Open menu",
    "a11y.close": "Close menu",
    "a11y.closeProduct": "Close product",
    "a11y.closeOrder": "Close order form",
    "a11y.closeBag": "Close bag",
    "a11y.qtyDown": "Decrease quantity",
    "a11y.qtyUp": "Increase quantity",
    "hero.eyebrow": "ALGERIA · SNEAKER CULTURE · EST. 2026",
    "hero.line1": "STEP INTO",
    "hero.line2": "YOUR STYLE.",
    "hero.sub": "Discover the next level of sneaker culture.",
    "hero.cta1": "EXPLORE COLLECTION",
    "hero.cta2": "DISCOVER OFFSTEP",
    "hero.chip1": "AIR CUSHIONED",
    "hero.chip2": "LIMITED / 2026",
    "hero.alt": "A single futuristic high-top sneaker lit by orange neon — OFFSTEP hero",
    "hero.scroll": "SCROLL TO EXPLORE",
    "hero.stat1": "CURATED ICONS",
    "hero.stat2": "LIGHTING ATMOSPHERES",
    "hero.stat3": "CASH ON DELIVERY",
    "hero.loc": "ALGIERS · 36.7538° N",
    "ticker.free": "FREE DELIVERY OVER 15,000 DA",
    "ticker.cod": "CASH ON DELIVERY",
    "ticker.algeria": "DELIVERED ACROSS ALGERIA",
    "ticker.drop": "NEW DROP · WINTER 2026",
    "showroom.eyebrow": "THE SHOWROOM",
    "showroom.title1": "TEN ICONS.",
    "showroom.title2": "ONE WALL.",
    "showroom.copy": "Ten silhouettes, staged on an illuminated architectural wall. Move through the light, change the atmosphere, and find the pair that speaks for you.",
    "showroom.atmosphere": "ATMOSPHERE",
    "showroom.pointer": "MOVE YOUR CURSOR TO LIGHT THE WALL",
    "showroom.tap": "TAP A SNEAKER TO INSPECT",
    "theme.orange": "ORANGE NEON",
    "theme.silver": "SILVER LUXURY",
    "theme.gold": "GOLDEN ATMOSPHERE",
    "product.sizes": "AVAILABLE SIZES",
    "product.selectSize": "Select a size to continue.",
    "product.order": "ORDER NOW",
    "product.note": "Home delivery only · Cash on delivery · Free delivery from 15,000 DA",
    "product.prev": "PREVIOUS",
    "product.next": "NEXT",
    "product.view": "View {name}",
    "product.sizeLabel": "SIZE",
    "index.eyebrow": "THE COLLECTION",
    "index.title": "THE INDEX",
    "index.note": "Ten sneakers. Every pair staged above, documented below.",
    "filter.all": "ALL",
    "new.eyebrow": "JUST LANDED",
    "new.title": "NEW ARRIVALS",
    "new.copy": "The latest pairs to enter the wall — photographed in the OFFSTEP studio.",
    "new.viewAll": "VIEW THE WALL",
    "new.badge": "NEW",
    "new.quick": "INSPECT",
    "about.eyebrow": "THE PHILOSOPHY",
    "about.title": "MORE THAN A SNEAKER.",
    "about.title2": "A STATEMENT.",
    "about.text": "OFFSTEP is where street culture meets contemporary design. A curated world of sneakers, individuality, and self-expression.",
    "about.stat1": "CURATED ICONS",
    "about.stat2": "LIGHTING MOODS",
    "about.stat3": "WILAYAS · DEMO",
    "about.cta": "ENTER THE SHOWROOM",
    "about.since": "SINCE 2026 · ALGIERS",
    "about.caption": "THE FLAGSHIP / DEMO",
    "about.alt": "Dark architectural sneaker showroom with orange neon lighting",
    "contact.eyebrow": "CONTACT",
    "contact.title": "VISIT THE FLAGSHIP.",
    "contact.title2": "OR JUST SAY SALAM.",
    "contact.copy": "This is a portfolio demonstration. The showroom, email and social destinations below are fictional and do not represent a real business.",
    "contact.cta": "WRITE TO THE STUDIO",
    "contact.demo": "DEMO CONTACT",
    "contact.email": "EMAIL",
    "contact.location": "LOCATION",
    "contact.locationValue": "Algiers, Algeria — demonstration showroom",
    "contact.hours": "HOURS",
    "contact.hoursValue": "Mon — Sat · 10:00 — 19:00 (demo)",
    "contact.social": "SOCIAL",
    "contact.note": "Fictional demonstration contact details. No real email or store location is represented.",
    "footer.explore": "EXPLORE",
    "footer.connect": "CONNECT",
    "footer.language": "LANGUAGE",
    "footer.tagline": "STEP INTO YOUR STYLE.",
    "footer.demo": "Fictional brand, products and contact details. Not affiliated with any brand shown. No real orders are processed.",
    "footer.rights": "© 2026 OFFSTEP. A PORTFOLIO DEMONSTRATION.",
    "footer.legal": "Fictional brand and catalog. Not affiliated with any brand shown.",
    "bag.eyebrow": "OFFSTEP / DEMO",
    "bag.title": "YOUR BAG",
    "bag.emptyTitle": "Your bag is empty.",
    "bag.emptyText": "No order yet — inspect a pair and start a demo checkout.",
    "bag.explore": "EXPLORE THE WALL",
    "bag.orderLabel": "LAST DEMO ORDER",
    "bag.item": "ITEM",
    "bag.subtotal": "Subtotal",
    "bag.delivery": "Delivery",
    "bag.total": "Total",
    "bag.note": "Demonstration only — this bag is stored in this browser session.",
    "bag.continue": "BACK TO THE SHOWROOM",
    "order.back": "BACK",
    "order.eyebrow": "CHECKOUT · CASH ON DELIVERY",
    "order.title": "SECURE YOUR PAIR.",
    "order.sub": "Home delivery across Algeria. Pay in cash when your pair arrives.",
    "order.name": "FULL NAME",
    "order.namePh": "e.g. Yacine Benali",
    "order.phone": "PHONE NUMBER",
    "order.phonePh": "05 / 06 / 07 ...",
    "order.wilaya": "WILAYA",
    "order.wilayaPh": "Select a wilaya",
    "order.commune": "COMMUNE",
    "order.communePh": "e.g. Bab El Oued",
    "order.address": "DELIVERY ADDRESS",
    "order.addressPh": "Street, building, landmark",
    "order.size": "SHOE SIZE",
    "order.sizePh": "Select a size",
    "order.sizeLabel": "SIZE",
    "order.submit": "PLACE DEMO ORDER",
    "order.legal": "Portfolio demonstration — submitting this form does not place a real order.",
    "order.summary": "ORDER SUMMARY",
    "order.demoBadge": "DEMO ORDER",
    "order.qty": "QUANTITY",
    "order.subtotal": "SUBTOTAL",
    "order.delivery": "DELIVERY",
    "order.total": "TOTAL",
    "order.cod": "PAYMENT · CASH ON DELIVERY",
    "order.freeLabel": "FREE",
    "order.freeUnlocked": "Free delivery unlocked.",
    "order.freeRemaining": "Add {amount} for free delivery.",
    "order.selectWilayaHint": "Select a wilaya to calculate delivery.",
    "success.eyebrow": "DEMO ORDER CONFIRMED",
    "success.title": "ORDER CONFIRMED.",
    "success.sub": "A demonstration order has been generated. Nothing was charged, sent or saved to a real store.",
    "success.number": "DEMO ORDER NUMBER",
    "success.size": "SIZE",
    "success.customer": "DELIVERY DETAILS",
    "success.name": "NAME",
    "success.phone": "PHONE",
    "success.wilaya": "WILAYA",
    "success.commune": "COMMUNE",
    "success.address": "ADDRESS",
    "success.payment": "PAYMENT",
    "success.paymentValue": "Cash on Delivery",
    "success.cod": "Pay the courier in cash when your pair arrives.",
    "success.disclaimer": "Portfolio demonstration — no real order has been placed.",
    "success.done": "BACK TO THE SHOWROOM",
    "validation.name": "Enter your full name (2 characters minimum).",
    "validation.phone": "Enter a valid Algerian mobile number.",
    "validation.wilaya": "Select your wilaya.",
    "validation.commune": "Enter your commune.",
    "validation.address": "Enter a delivery address (5 characters minimum).",
    "validation.size": "Select a size."
  };

  const FR = {
    "meta.title": "OFFSTEP — Entrez dans votre style",
    "meta.description": "Un showroom de sneakers immersif à Alger. Dix icônes, trois ambiances lumineuses, une présentation produit cinématique et un paiement à la livraison fictif.",
    "nav.home": "Accueil",
    "nav.collection": "Collection",
    "nav.new": "Nouveautés",
    "nav.about": "À propos",
    "nav.contact": "Contact",
    "a11y.skip": "Aller au contenu",
    "a11y.lang": "Langue",
    "a11y.bag": "Ouvrir le panier",
    "a11y.menu": "Ouvrir le menu",
    "a11y.close": "Fermer le menu",
    "a11y.closeProduct": "Fermer le produit",
    "a11y.closeOrder": "Fermer le formulaire de commande",
    "a11y.closeBag": "Fermer le panier",
    "a11y.qtyDown": "Diminuer la quantité",
    "a11y.qtyUp": "Augmenter la quantité",
    "hero.eyebrow": "ALGÉRIE · CULTURE SNEAKER · DEPUIS 2026",
    "hero.line1": "ENTREZ DANS",
    "hero.line2": "VOTRE STYLE.",
    "hero.sub": "Découvrez le nouveau niveau de la culture sneaker.",
    "hero.cta1": "EXPLORER LA COLLECTION",
    "hero.cta2": "DÉCOUVRIR OFFSTEP",
    "hero.chip1": "AMORTI AIR",
    "hero.chip2": "LIMITÉ / 2026",
    "hero.alt": "Une sneaker high-top futuriste éclairée par un néon orange — visuel OFFSTEP",
    "hero.scroll": "DÉFILEZ POUR EXPLORER",
    "hero.stat1": "ICÔNES SÉLECTIONNÉES",
    "hero.stat2": "AMBIANCES LUMINEUSES",
    "hero.stat3": "PAIEMENT À LA LIVRAISON",
    "hero.loc": "ALGER · 36.7538° N",
    "ticker.free": "LIVRAISON OFFERTE DÈS 15 000 DA",
    "ticker.cod": "PAIEMENT À LA LIVRAISON",
    "ticker.algeria": "LIVRAISON PARTOUT EN ALGÉRIE",
    "ticker.drop": "NOUVEAUTÉ · HIVER 2026",
    "showroom.eyebrow": "LE SHOWROOM",
    "showroom.title1": "DIX ICÔNES.",
    "showroom.title2": "UN MUR.",
    "showroom.copy": "Dix silhouettes, mises en scène sur un mur architectural illuminé. Traversez la lumière, changez l'ambiance et trouvez la paire qui vous parle.",
    "showroom.atmosphere": "AMBIANCE",
    "showroom.pointer": "DÉPLACEZ LE CURSEUR POUR ÉCLAIRER LE MUR",
    "showroom.tap": "TOUCHEZ UNE SNEAKER POUR L'INSPECTER",
    "theme.orange": "NÉON ORANGE",
    "theme.silver": "LUXE ARGENTÉ",
    "theme.gold": "AMBIANCE DORÉE",
    "product.sizes": "TAILLES DISPONIBLES",
    "product.selectSize": "Sélectionnez une taille pour continuer.",
    "product.order": "COMMANDER",
    "product.note": "Livraison à domicile uniquement · Paiement à la livraison · Livraison offerte dès 15 000 DA",
    "product.prev": "PRÉCÉDENT",
    "product.next": "SUIVANT",
    "product.view": "Voir {name}",
    "product.sizeLabel": "TAILLE",
    "index.eyebrow": "LA COLLECTION",
    "index.title": "L'INDEX",
    "index.note": "Dix sneakers. Chaque paire exposée ci-dessus, documentée ci-dessous.",
    "filter.all": "TOUT",
    "new.eyebrow": "TOUT JUSTE ARRIVÉ",
    "new.title": "NOUVEAUTÉS",
    "new.copy": "Les dernières paires à entrer sur le mur — photographiées dans le studio OFFSTEP.",
    "new.viewAll": "VOIR LE MUR",
    "new.badge": "NOUVEAU",
    "new.quick": "EXAMINER",
    "about.eyebrow": "LA PHILOSOPHIE",
    "about.title": "PLUS QU'UNE SNEAKER.",
    "about.title2": "UNE DÉCLARATION.",
    "about.text": "OFFSTEP est le point de rencontre entre culture urbaine et design contemporain. Un univers de sneakers, d'individualité et d'expression personnelle.",
    "about.stat1": "ICÔNES SÉLECTIONNÉES",
    "about.stat2": "AMBIANCES LUMINEUSES",
    "about.stat3": "WILAYAS · DÉMO",
    "about.cta": "ENTRER DANS LE SHOWROOM",
    "about.since": "DEPUIS 2026 · ALGER",
    "about.caption": "LE FLAGSHIP / DÉMO",
    "about.alt": "Showroom de sneakers architectural et sombre, éclairé par un néon orange",
    "contact.eyebrow": "CONTACT",
    "contact.title": "VISITEZ LE FLAGSHIP.",
    "contact.title2": "OU DITES-NOUS SALAM.",
    "contact.copy": "Ceci est une démonstration de portfolio. Le showroom, l'e-mail et les réseaux ci-dessous sont fictifs et ne représentent aucune entreprise réelle.",
    "contact.cta": "ÉCRIRE AU STUDIO",
    "contact.demo": "CONTACT DÉMO",
    "contact.email": "E-MAIL",
    "contact.location": "ADRESSE",
    "contact.locationValue": "Alger, Algérie — showroom de démonstration",
    "contact.hours": "HORAIRES",
    "contact.hoursValue": "Lun — Sam · 10:00 — 19:00 (démo)",
    "contact.social": "RÉSEAUX",
    "contact.note": "Coordonnées de démonstration fictives. Aucun e-mail ni magasin réel n'est représenté.",
    "footer.explore": "EXPLORER",
    "footer.connect": "CONTACT",
    "footer.language": "LANGUE",
    "footer.tagline": "ENTREZ DANS VOTRE STYLE.",
    "footer.demo": "Marque, produits et coordonnées fictifs. Sans affiliation aux marques présentées. Aucune commande réelle n'est traitée.",
    "footer.rights": "© 2026 OFFSTEP. UNE DÉMONSTRATION DE PORTFOLIO.",
    "footer.legal": "Marque et catalogue fictifs. Sans affiliation aux marques présentées.",
    "bag.eyebrow": "OFFSTEP / DÉMO",
    "bag.title": "VOTRE PANIER",
    "bag.emptyTitle": "Votre panier est vide.",
    "bag.emptyText": "Aucune commande pour l'instant — inspectez une paire et lancez une commande démo.",
    "bag.explore": "EXPLORER LE MUR",
    "bag.orderLabel": "DERNIÈRE COMMANDE DÉMO",
    "bag.item": "ARTICLE",
    "bag.subtotal": "Sous-total",
    "bag.delivery": "Livraison",
    "bag.total": "Total",
    "bag.note": "Démonstration uniquement — ce panier est conservé dans cette session de navigateur.",
    "bag.continue": "RETOUR AU SHOWROOM",
    "order.back": "RETOUR",
    "order.eyebrow": "COMMANDE · PAIEMENT À LA LIVRAISON",
    "order.title": "RÉSERVEZ VOTRE PAIRE.",
    "order.sub": "Livraison à domicile partout en Algérie. Payez en espèces à la réception.",
    "order.name": "NOM COMPLET",
    "order.namePh": "ex. Yacine Benali",
    "order.phone": "NUMÉRO DE TÉLÉPHONE",
    "order.phonePh": "05 / 06 / 07 ...",
    "order.wilaya": "WILAYA",
    "order.wilayaPh": "Sélectionnez une wilaya",
    "order.commune": "COMMUNE",
    "order.communePh": "ex. Bab El Oued",
    "order.address": "ADRESSE DE LIVRAISON",
    "order.addressPh": "Rue, immeuble, point de repère",
    "order.size": "POINTURE",
    "order.sizePh": "Sélectionnez une taille",
    "order.sizeLabel": "TAILLE",
    "order.submit": "PASSER LA COMMANDE DÉMO",
    "order.legal": "Démonstration de portfolio — l'envoi de ce formulaire ne passe aucune commande réelle.",
    "order.summary": "RÉCAPITULATIF",
    "order.demoBadge": "COMMANDE DÉMO",
    "order.qty": "QUANTITÉ",
    "order.subtotal": "SOUS-TOTAL",
    "order.delivery": "LIVRAISON",
    "order.total": "TOTAL",
    "order.cod": "PAIEMENT · À LA LIVRAISON",
    "order.freeLabel": "OFFERTE",
    "order.freeUnlocked": "Livraison offerte débloquée.",
    "order.freeRemaining": "Ajoutez {amount} pour la livraison offerte.",
    "order.selectWilayaHint": "Sélectionnez une wilaya pour calculer la livraison.",
    "success.eyebrow": "COMMANDE DÉMO CONFIRMÉE",
    "success.title": "COMMANDE CONFIRMÉE.",
    "success.sub": "Une commande de démonstration a été générée. Aucun montant n'a été débité, envoyé ou enregistré dans un magasin réel.",
    "success.number": "NUMÉRO DE COMMANDE DÉMO",
    "success.size": "TAILLE",
    "success.customer": "DÉTAILS DE LIVRAISON",
    "success.name": "NOM",
    "success.phone": "TÉLÉPHONE",
    "success.wilaya": "WILAYA",
    "success.commune": "COMMUNE",
    "success.address": "ADRESSE",
    "success.payment": "PAIEMENT",
    "success.paymentValue": "Paiement à la livraison",
    "success.cod": "Payez le livreur en espèces à la réception de votre paire.",
    "success.disclaimer": "Démonstration de portfolio — aucune commande réelle n'a été passée.",
    "success.done": "RETOUR AU SHOWROOM",
    "validation.name": "Saisissez votre nom complet (2 caractères minimum).",
    "validation.phone": "Saisissez un numéro mobile algérien valide.",
    "validation.wilaya": "Sélectionnez votre wilaya.",
    "validation.commune": "Saisissez votre commune.",
    "validation.address": "Saisissez une adresse de livraison (5 caractères minimum).",
    "validation.size": "Sélectionnez une taille."
  };

  const AR = {
    "meta.title": "أوفستيب — ادخل إلى أسلوبك",
    "meta.description": "صالة عرض أحذية سنيكرز غامرة من الجزائر. عشر أيقونات، ثلاثة أجواء إضاءة، عرض سينمائي للمنتجات وطلب تجريبي بالدفع عند الاستلام.",
    "nav.home": "الرئيسية",
    "nav.collection": "المجموعة",
    "nav.new": "وصل حديثاً",
    "nav.about": "من نحن",
    "nav.contact": "اتصل بنا",
    "a11y.skip": "الانتقال إلى المحتوى",
    "a11y.lang": "اللغة",
    "a11y.bag": "فتح حقيبة التسوق",
    "a11y.menu": "فتح القائمة",
    "a11y.close": "إغلاق القائمة",
    "a11y.closeProduct": "إغلاق المنتج",
    "a11y.closeOrder": "إغلاق نموذج الطلب",
    "a11y.closeBag": "إغلاق الحقيبة",
    "a11y.qtyDown": "تقليل الكمية",
    "a11y.qtyUp": "زيادة الكمية",
    "hero.eyebrow": "الجزائر · ثقافة السنيكرز · منذ 2026",
    "hero.line1": "اخطُ نحو",
    "hero.line2": "أسلوبك.",
    "hero.sub": "اكتشف المستوى التالي من ثقافة السنيكرز.",
    "hero.cta1": "استكشف المجموعة",
    "hero.cta2": "اكتشف أوفستيب",
    "hero.chip1": "وسادة هوائية",
    "hero.chip2": "إصدار محدود / 2026",
    "hero.alt": "حذاء سنيكرز مستقبلي مضاء بنيون برتقالي — واجهة أوفستيب",
    "hero.scroll": "مرّر للاستكشاف",
    "hero.stat1": "أيقونات مختارة",
    "hero.stat2": "أجواء إضاءة",
    "hero.stat3": "الدفع عند الاستلام",
    "hero.loc": "الجزائر · 36.7538° شمالاً",
    "ticker.free": "توصيل مجاني فوق 15,000 دج",
    "ticker.cod": "الدفع عند الاستلام",
    "ticker.algeria": "التوصيل عبر الجزائر",
    "ticker.drop": "إصدار جديد · شتاء 2026",
    "showroom.eyebrow": "صالة العرض",
    "showroom.title1": "عشر أيقونات.",
    "showroom.title2": "جدار واحد.",
    "showroom.copy": "عشرة تصاميم معروضة على جدار معماري مضاء. تنقّل عبر الضوء، غيّر الأجواء، واعثر على الحذاء الذي يشبهك.",
    "showroom.atmosphere": "الأجواء",
    "showroom.pointer": "حرّك المؤشر لإضاءة الجدار",
    "showroom.tap": "اضغط على حذاء للاستكشاف",
    "theme.orange": "نيون برتقالي",
    "theme.silver": "فخامة فضية",
    "theme.gold": "أجواء ذهبية",
    "product.sizes": "المقاسات المتوفرة",
    "product.selectSize": "اختر مقاساً للمتابعة.",
    "product.order": "اطلب الآن",
    "product.note": "توصيل للمنزل فقط · الدفع عند الاستلام · توصيل مجاني من 15,000 دج",
    "product.prev": "السابق",
    "product.next": "التالي",
    "product.view": "عرض {name}",
    "product.sizeLabel": "المقاس",
    "index.eyebrow": "المجموعة",
    "index.title": "الفهرس",
    "index.note": "عشرة أحذية. كل حذاء معروض أعلاه وموثّق أدناه.",
    "filter.all": "الكل",
    "new.eyebrow": "وصل للتو",
    "new.title": "وصل حديثاً",
    "new.copy": "أحدث الأحذية التي دخلت الجدار — مصوّرة في استوديو أوفستيب.",
    "new.viewAll": "شاهد الجدار",
    "new.badge": "جديد",
    "new.quick": "استكشف",
    "about.eyebrow": "الفلسفة",
    "about.title": "أكثر من حذاء.",
    "about.title2": "تعبير عن الذات.",
    "about.text": "أوفستيب حيث تلتقي ثقافة الشارع بالتصميم المعاصر. عالم من الأحذية والفردية والتعبير عن الذات.",
    "about.stat1": "أيقونات مختارة",
    "about.stat2": "أجواء إضاءة",
    "about.stat3": "ولايات · تجريبي",
    "about.cta": "ادخل صالة العرض",
    "about.since": "منذ 2026 · الجزائر",
    "about.caption": "المتجر الرئيسي / تجريبي",
    "about.alt": "صالة عرض أحذية معمارية داكنة بإضاءة نيون برتقالية",
    "contact.eyebrow": "اتصل بنا",
    "contact.title": "زر المتجر الرئيسي.",
    "contact.title2": "أو قل سلام.",
    "contact.copy": "هذا عرض تجريبي ضمن ملف أعمال. صالة العرض والبريد وحسابات التواصل أدناه خيالية ولا تمثل نشاطاً حقيقياً.",
    "contact.cta": "راسل الاستوديو",
    "contact.demo": "اتصال تجريبي",
    "contact.email": "البريد الإلكتروني",
    "contact.location": "الموقع",
    "contact.locationValue": "الجزائر العاصمة — صالة عرض تجريبية",
    "contact.hours": "ساعات العمل",
    "contact.hoursValue": "الإثنين — السبت · 10:00 — 19:00 (تجريبي)",
    "contact.social": "التواصل",
    "contact.note": "بيانات تواصل تجريبية خيالية. لا يوجد بريد أو متجر حقيقي.",
    "footer.explore": "استكشف",
    "footer.connect": "تواصل",
    "footer.language": "اللغة",
    "footer.tagline": "ادخل إلى أسلوبك.",
    "footer.demo": "علامة ومنتجات وبيانات تواصل خيالية. لا ارتباط بأي علامة معروضة. لا تُنفّذ أي طلبات حقيقية.",
    "footer.rights": "© 2026 أوفستيب. عرض تجريبي ضمن ملف أعمال.",
    "footer.legal": "علامة وكتالوج خياليان. لا ارتباط بأي علامة معروضة.",
    "bag.eyebrow": "أوفستيب / تجريبي",
    "bag.title": "حقيبتك",
    "bag.emptyTitle": "حقيبتك فارغة.",
    "bag.emptyText": "لا يوجد طلب بعد — استكشف حذاءً وابدأ طلباً تجريبياً.",
    "bag.explore": "استكشف الجدار",
    "bag.orderLabel": "آخر طلب تجريبي",
    "bag.item": "المنتج",
    "bag.subtotal": "المجموع الفرعي",
    "bag.delivery": "التوصيل",
    "bag.total": "الإجمالي",
    "bag.note": "للتجربة فقط — تُحفظ هذه الحقيبة في جلسة المتصفح الحالية.",
    "bag.continue": "العودة إلى صالة العرض",
    "order.back": "رجوع",
    "order.eyebrow": "إتمام الطلب · الدفع عند الاستلام",
    "order.title": "احجز حذاءك.",
    "order.sub": "توصيل للمنزل عبر الجزائر. ادفع نقداً عند وصول طلبك.",
    "order.name": "الاسم الكامل",
    "order.namePh": "مثال: ياسين بن علي",
    "order.phone": "رقم الهاتف",
    "order.phonePh": "05 / 06 / 07 ...",
    "order.wilaya": "الولاية",
    "order.wilayaPh": "اختر ولاية",
    "order.commune": "البلدية",
    "order.communePh": "مثال: باب الوادي",
    "order.address": "عنوان التوصيل",
    "order.addressPh": "الشارع، المبنى، علامة مميزة",
    "order.size": "المقاس",
    "order.sizePh": "اختر مقاساً",
    "order.sizeLabel": "المقاس",
    "order.submit": "تأكيد الطلب التجريبي",
    "order.legal": "عرض تجريبي — إرسال هذا النموذج لا ينشئ طلباً حقيقياً.",
    "order.summary": "ملخص الطلب",
    "order.demoBadge": "طلب تجريبي",
    "order.qty": "الكمية",
    "order.subtotal": "المجموع الفرعي",
    "order.delivery": "التوصيل",
    "order.total": "الإجمالي",
    "order.cod": "الدفع · عند الاستلام",
    "order.freeLabel": "مجاني",
    "order.freeUnlocked": "تم تفعيل التوصيل المجاني.",
    "order.freeRemaining": "أضف {amount} للحصول على توصيل مجاني.",
    "order.selectWilayaHint": "اختر ولاية لحساب التوصيل.",
    "success.eyebrow": "تم تأكيد الطلب التجريبي",
    "success.title": "تم تأكيد الطلب.",
    "success.sub": "تم إنشاء طلب تجريبي. لم يُخصم أو يُرسل أو يُحفظ أي شيء في متجر حقيقي.",
    "success.number": "رقم الطلب التجريبي",
    "success.size": "المقاس",
    "success.customer": "تفاصيل التوصيل",
    "success.name": "الاسم",
    "success.phone": "الهاتف",
    "success.wilaya": "الولاية",
    "success.commune": "البلدية",
    "success.address": "العنوان",
    "success.payment": "الدفع",
    "success.paymentValue": "الدفع عند الاستلام",
    "success.cod": "ادفع للمندوب نقداً عند وصول حذائك.",
    "success.disclaimer": "عرض تجريبي — لم يتم تقديم طلب حقيقي.",
    "success.done": "العودة إلى صالة العرض",
    "validation.name": "أدخل اسمك الكامل (حرفان على الأقل).",
    "validation.phone": "أدخل رقم هاتف محمول جزائري صالح.",
    "validation.wilaya": "اختر ولايتك.",
    "validation.commune": "أدخل بلديتك.",
    "validation.address": "أدخل عنوان التوصيل (5 أحرف على الأقل).",
    "validation.size": "اختر مقاساً."
  };

  const I18N = { en: EN, fr: FR, ar: AR };
  const THEMES = ["orange", "silver", "gold"];
  const LANG_META = { en: "en", fr: "fr", ar: "ar" };

  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));
  const pad2 = (n) => String(n).padStart(2, "0");

  const readSession = (key, fallback) => {
    try {
      return sessionStorage.getItem(key) || fallback;
    } catch (error) {
      return fallback;
    }
  };

  const writeSession = (key, value) => {
    try {
      sessionStorage.setItem(key, value);
    } catch (error) {
      /* private mode — ignore */
    }
  };

  const state = {
    lang: ["en", "fr", "ar"].includes(readSession("offstep.lang", "en")) ? readSession("offstep.lang", "en") : "en",
    theme: THEMES.includes(readSession("offstep.theme", "orange")) ? readSession("offstep.theme", "orange") : "orange",
    modalProduct: 0,
    size: null,
    qty: 1,
    wilaya: "",
    lastOrder: null,
    returnToProduct: false,
    openStack: [],
    reduced: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    finePointer: window.matchMedia("(hover: hover) and (pointer: fine)").matches,
    wallLive: false
  };

  const els = {
    html: document.documentElement,
    header: $("#site-header"),
    bagBadge: $("#bag-badge"),
    mobileMenu: $("#mobile-menu"),
    menuOpen: $("#menu-open"),
    menuClose: $("#menu-close"),
    wall: $("#wall"),
    wallGrid: $("#wall-grid"),
    wallPointer: $("#wall-pointer"),
    index: $("#index"),
    indexRows: $("#index-rows"),
    indexPreview: $("#index-preview"),
    indexPreviewImg: $("#index-preview-img"),
    arrivals: $("#arrivals-grid"),
    filters: $$(".filter"),
    themeButtons: $$("[data-theme-set]"),
    productModal: $("#product-modal"),
    productDialog: $("#product-dialog"),
    productImage: $("#p-image"),
    productNo: $("#p-no"),
    productCounter: $("#p-counter"),
    productBrand: $("#p-brand"),
    productName: $("#p-name"),
    productPrice: $("#p-price"),
    productDesc: $("#p-desc"),
    productSizes: $("#p-sizes"),
    sizesError: $("#sizes-error"),
    sizesWrap: $(".sizes"),
    productOrder: $("#p-order"),
    productIndex: $("#p-index"),
    productPrev: $("#p-prev"),
    productNext: $("#p-next"),
    productClose: $("#product-close"),
    orderModal: $("#order-modal"),
    orderDialog: $("#order-dialog"),
    orderMain: $("#order-main"),
    orderSuccess: $("#order-success"),
    orderBack: $("#order-back"),
    orderClose: $("#order-close"),
    orderForm: $("#order-form"),
    orderSubmit: $("#order-submit"),
    successTitle: $("#success-title"),
    successDone: $("#success-done"),
    orderTitle: $("#order-title"),
    name: $("#f-name"),
    phone: $("#f-phone"),
    wilaya: $("#f-wilaya"),
    commune: $("#f-commune"),
    address: $("#f-address"),
    size: $("#f-size"),
    sumImg: $("#sum-img"),
    sumBrand: $("#sum-brand"),
    sumName: $("#sum-name"),
    sumSize: $("#sum-size"),
    sumUnit: $("#sum-unit"),
    sumSubtotal: $("#sum-subtotal"),
    sumDelivery: $("#sum-delivery"),
    sumTotal: $("#sum-total"),
    sumFree: $("#sum-free"),
    qtyMinus: $("#qty-minus"),
    qtyPlus: $("#qty-plus"),
    qtyValue: $("#qty-value"),
    sNumber: $("#s-number"),
    sImg: $("#s-img"),
    sBrand: $("#s-brand"),
    sName: $("#s-name"),
    sSize: $("#s-size"),
    sQty: $("#s-qty"),
    sUnit: $("#s-unit"),
    sSubtotal: $("#s-subtotal"),
    sCname: $("#s-cname"),
    sCphone: $("#s-cphone"),
    sCwilaya: $("#s-cwilaya"),
    sCcommune: $("#s-ccommune"),
    sCaddress: $("#s-caddress"),
    sDelivery: $("#s-delivery"),
    sTotal: $("#s-total"),
    bagOpen: $("#bag-open"),
    bagModal: $("#bag-modal"),
    bagClose: $("#bag-close"),
    bagContent: $("#bag-content")
  };

  function t(key, vars) {
    const dict = I18N[state.lang] || EN;
    let value = dict[key] ?? EN[key] ?? key;
    if (vars) {
      Object.keys(vars).forEach((name) => {
        value = value.split(`{${name}}`).join(String(vars[name]));
      });
    }
    return value;
  }

  function formatDA(amount) {
    const n = Math.max(0, Math.round(Number(amount) || 0));
    const separator = state.lang === "fr" ? "\u202f" : ",";
    const grouped = String(n).replace(/\B(?=(\d{3})+(?!\d))/g, separator);
    return `${grouped} ${state.lang === "ar" ? "دج" : "DA"}`;
  }

  function colorway(product) {
    return product.color[state.lang] || product.color.en;
  }

  function productTitle(product) {
    return `${product.brand} · ${colorway(product)}`;
  }

  function normalizePhone(value) {
    return String(value || "").replace(/[\s\-().]/g, "");
  }

  function isValidPhone(value) {
    return /^(?:\+213|00213|0)(5|6|7)\d{8}$/.test(normalizePhone(value));
  }

  function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, (char) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    }[char]));
  }

  function clamp(value, min, max) {
    return Math.min(max, Math.max(min, value));
  }

  function currentProduct() {
    return PRODUCTS[state.modalProduct] || PRODUCTS[0];
  }

  function findWilaya(code) {
    return WILAYAS.find((w) => w.code === code) || null;
  }

  function deliveryFor(subtotal, code) {
    if (subtotal >= FREE_DELIVERY_MIN) return { fee: 0, free: true, wilaya: findWilaya(code) };
    const wilaya = findWilaya(code);
    if (!wilaya) return { fee: null, free: false, wilaya: null };
    return { fee: wilaya.fee, free: false, wilaya };
  }

  const ARROW_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6"/></svg>';

  /* ---------------- Render showroom ---------------- */

  function renderWall() {
    els.wallGrid.innerHTML = PRODUCTS.map((product, index) => {
      const label = t("product.view", { name: `${product.brand} ${product.name}` });
      return `
        <button class="bay" type="button" data-product="${index}" style="--i:${index}" aria-label="${escapeHTML(label)}">
          <span class="bay__neon" aria-hidden="true"></span>
          <span class="bay__halo" aria-hidden="true"></span>
          <span class="bay__media">
            <span class="bay__shadow" aria-hidden="true"></span>
            <img src="${IMG(product.id)}" alt="" loading="lazy" decoding="async">
          </span>
          <span class="bay__shelf" aria-hidden="true"></span>
          <span class="bay__label">
            <span class="bay__row">
              <span class="bay__name">${escapeHTML(product.name)}</span>
              <span class="bay__no">${pad2(product.id)}</span>
            </span>
            <span class="bay__row">
              <span class="bay__brand">${escapeHTML(product.brand)}</span>
              <span class="bay__price">${formatDA(product.price)}</span>
            </span>
          </span>
        </button>`;
    }).join("");
  }

  function renderIndex() {
    els.indexRows.innerHTML = PRODUCTS.map((product, index) => {
      const label = t("product.view", { name: `${product.brand} ${product.name}` });
      const sizes = `${product.sizes[0]}–${product.sizes[product.sizes.length - 1]}`;
      return `
        <button class="index-row" type="button" data-product="${index}" data-brand="${escapeHTML(product.brand)}" aria-label="${escapeHTML(label)}">
          <span class="index-row__no">${pad2(product.id)}</span>
          <span class="index-row__main">
            <span class="index-row__brand">${escapeHTML(product.brand)}</span>
            <span class="index-row__name">${escapeHTML(product.name)}</span>
          </span>
          <span class="index-row__sizes">${sizes}</span>
          <span class="index-row__price">${formatDA(product.price)}</span>
          <span class="index-row__thumb" aria-hidden="true"></span>
          <span class="index-row__arrow" aria-hidden="true">${ARROW_SVG}</span>
        </button>`;
    }).join("");
  }

  function renderArrivals() {
    const items = PRODUCTS.map((product, index) => ({ product, index })).filter(({ product }) => product.isNew);
    els.arrivals.innerHTML = items.map(({ product, index }, position) => {
      const label = t("product.view", { name: `${product.brand} ${product.name}` });
      return `
        <article class="card reveal" style="--rd:${position * 70}ms">
          <button class="card__open" type="button" data-product="${index}" aria-label="${escapeHTML(label)}">
            <span class="card__media">
              <img src="${IMG(product.id)}" alt="" loading="lazy" decoding="async">
              <span class="card__badge">${t("new.badge")}</span>
              <span class="card__quick">${t("new.quick")} ${ARROW_SVG}</span>
            </span>
            <span class="card__body">
              <span class="card__brand">${escapeHTML(product.brand)}</span>
              <span class="card__name">${escapeHTML(product.name)}</span>
              <span class="card__foot">
                <span class="card__price">${formatDA(product.price)}</span>
                <span class="card__arrow" aria-hidden="true">${ARROW_SVG}</span>
              </span>
            </span>
          </button>
        </article>`;
    }).join("");
  }

  function refreshGeneratedText() {
    $$(".bay", els.wallGrid).forEach((bay) => {
      const product = PRODUCTS[Number(bay.dataset.product)];
      if (!product) return;
      const label = t("product.view", { name: `${product.brand} ${product.name}` });
      bay.setAttribute("aria-label", label);
      $(".bay__name", bay).textContent = product.name;
      $(".bay__brand", bay).textContent = product.brand;
      $(".bay__price", bay).textContent = formatDA(product.price);
    });

    $$(".index-row", els.indexRows).forEach((row) => {
      const product = PRODUCTS[Number(row.dataset.product)];
      if (!product) return;
      row.setAttribute("aria-label", t("product.view", { name: `${product.brand} ${product.name}` }));
      $(".index-row__brand", row).textContent = product.brand;
      $(".index-row__name", row).textContent = product.name;
      $(".index-row__price", row).textContent = formatDA(product.price);
    });

    $$(".card", els.arrivals).forEach((card) => {
      const button = $(".card__open", card);
      const product = PRODUCTS[Number(button && button.dataset.product)];
      if (!product) return;
      button.setAttribute("aria-label", t("product.view", { name: `${product.brand} ${product.name}` }));
      $(".card__brand", card).textContent = product.brand;
      $(".card__name", card).textContent = product.name;
      $(".card__price", card).textContent = formatDA(product.price);
      $(".card__badge", card).textContent = t("new.badge");
      $(".card__quick", card).innerHTML = `${t("new.quick")} ${ARROW_SVG}`;
    });
  }

  /* ---------------- Themes ---------------- */

  function setTheme(theme, persist = true) {
    if (!THEMES.includes(theme)) return;
    state.theme = theme;
    const section = $("#collection");
    if (section) section.dataset.theme = theme;
    if (els.productDialog) els.productDialog.dataset.theme = theme;
    els.themeButtons.forEach((button) => {
      const active = button.dataset.themeSet === theme;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });
    if (persist) writeSession("offstep.theme", theme);
  }

  function initThemes() {
    setTheme(state.theme, false);
    els.themeButtons.forEach((button) => {
      button.addEventListener("click", () => setTheme(button.dataset.themeSet));
    });
  }

  /* ---------------- Wall lighting ---------------- */

  function initWallEntrance() {
    if (state.reduced) {
      els.wall.classList.add("is-live");
      state.wallLive = true;
      return;
    }
    if (!("IntersectionObserver" in window)) {
      els.wall.classList.add("is-live");
      state.wallLive = true;
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          els.wall.classList.add("is-live");
          state.wallLive = true;
          observer.disconnect();
        }
      });
    }, { threshold: 0.16 });
    observer.observe(els.wall);
  }

  function initWallPointer() {
    if (!state.finePointer || state.reduced || !els.wallPointer) return;

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let raf = 0;
    let active = false;

    const render = () => {
      currentX += (targetX - currentX) * 0.14;
      currentY += (targetY - currentY) * 0.14;
      els.wallPointer.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;
      if (active) raf = requestAnimationFrame(render);
    };

    const start = () => {
      if (active) return;
      active = true;
      els.wall.classList.add("is-pointer");
      raf = requestAnimationFrame(render);
    };

    const stop = () => {
      active = false;
      cancelAnimationFrame(raf);
      els.wall.classList.remove("is-pointer");
    };

    els.wall.addEventListener("pointerenter", (event) => {
      const rect = els.wall.getBoundingClientRect();
      currentX = targetX = event.clientX - rect.left;
      currentY = targetY = event.clientY - rect.top;
      start();
    });

    els.wall.addEventListener("pointermove", (event) => {
      const rect = els.wall.getBoundingClientRect();
      targetX = clamp(event.clientX - rect.left, -40, rect.width + 40);
      targetY = clamp(event.clientY - rect.top, -40, rect.height + 40);
      start();
    });

    els.wall.addEventListener("pointerleave", stop);
    window.addEventListener("blur", stop);
  }

  /* ---------------- Reveal on scroll ---------------- */

  function initReveals() {
    const items = $$(".reveal");
    if (!items.length) return;
    if (state.reduced || !("IntersectionObserver" in window)) {
      items.forEach((item) => item.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14, rootMargin: "0px 0px -6% 0px" });
    items.forEach((item) => observer.observe(item));
  }

  /* ---------------- Collection filters ---------------- */

  function applyFilter(filter) {
    els.filters.forEach((button) => {
      const active = button.dataset.filter === filter;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });
    $$(".index-row", els.indexRows).forEach((row) => {
      const matches = filter === "all" || row.dataset.brand === filter;
      row.classList.toggle("is-filtered", !matches);
      row.tabIndex = matches ? 0 : -1;
    });
  }

  function initFilters() {
    els.filters.forEach((button) => {
      button.addEventListener("click", () => applyFilter(button.dataset.filter || "all"));
    });
  }

  /* ---------------- Index hover preview ---------------- */

  function initIndexPreview() {
    if (!els.indexRows || !els.indexPreview) return;

    const place = (clientX, clientY) => {
      const indexRect = els.index.getBoundingClientRect();
      const previewRect = els.indexPreview.getBoundingClientRect();
      const halfW = (previewRect.width || 240) / 2;
      const halfH = (previewRect.height || 240) / 2;
      const x = clamp(clientX - indexRect.left, halfW + 8, indexRect.width - halfW - 8);
      const y = clamp(clientY - indexRect.top, halfH + 8, indexRect.height - halfH - 8);
      els.indexPreview.style.left = `${x}px`;
      els.indexPreview.style.top = `${y}px`;
    };

    const show = (row, clientX, clientY) => {
      const product = PRODUCTS[Number(row.dataset.product)];
      if (!product) return;
      els.indexPreviewImg.src = IMG(product.id);
      els.indexPreview.classList.add("is-visible");
      place(clientX, clientY);
    };

    const hide = () => els.indexPreview.classList.remove("is-visible");

    els.indexRows.addEventListener("pointermove", (event) => {
      const row = event.target.closest(".index-row");
      if (!row || !state.finePointer) return;
      show(row, event.clientX, event.clientY);
    });

    els.indexRows.addEventListener("pointerleave", hide);

    els.indexRows.addEventListener("focusin", (event) => {
      const row = event.target.closest(".index-row");
      if (!row) return;
      const rect = row.getBoundingClientRect();
      show(row, rect.right - 40, rect.top + rect.height / 2);
    });

    els.indexRows.addEventListener("focusout", (event) => {
      if (!els.indexRows.contains(event.relatedTarget)) hide();
    });
  }

  /* ---------------- Header + active navigation ---------------- */

  function initHeader() {
    if (!els.header) return;

    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        els.header.classList.toggle("is-scrolled", window.scrollY > 12);
        ticking = false;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    if (!("IntersectionObserver" in window)) return;
    const links = $$(".nav-link");
    const sections = ["home", "collection", "new-arrivals", "about", "contact"]
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((link) => {
          link.classList.toggle("is-active", link.getAttribute("href") === `#${entry.target.id}`);
        });
      });
    }, { rootMargin: "-42% 0px -52% 0px", threshold: 0 });

    sections.forEach((section) => observer.observe(section));
  }

  /* ---------------- Overlay plumbing ---------------- */

  function openOverlay(overlay, trigger) {
    if (!overlay) return;
    clearTimeout(overlay._hideTimer);
    if (overlay.hidden) {
      overlay.hidden = false;
      overlay._lastFocus = trigger || document.activeElement;
    }
    if (!state.openStack.includes(overlay)) state.openStack.push(overlay);
    document.body.classList.add("is-locked");
    requestAnimationFrame(() => {
      requestAnimationFrame(() => overlay.classList.add("is-open"));
    });
  }

  function closeOverlay(overlay, options = {}) {
    if (!overlay) return;
    overlay.classList.remove("is-open");
    state.openStack = state.openStack.filter((item) => item !== overlay);
    if (!state.openStack.length) document.body.classList.remove("is-locked");

    const finish = () => {
      overlay.hidden = true;
      if (options.restore !== false && overlay._lastFocus && document.contains(overlay._lastFocus)) {
        overlay._lastFocus.focus({ preventScroll: true });
      }
      if (typeof options.after === "function") options.after();
    };

    clearTimeout(overlay._hideTimer);
    if (state.reduced) {
      finish();
    } else {
      overlay._hideTimer = setTimeout(finish, 400);
    }
  }

  function topOverlay() {
    return state.openStack[state.openStack.length - 1] || null;
  }

  function closeTopOverlay() {
    const top = topOverlay();
    if (!top) return;
    if (top === els.productModal) closeProduct();
    else if (top === els.orderModal) closeOrder();
    else if (top === els.bagModal) closeBag();
  }

  function trapFocus(event) {
    const top = topOverlay();
    if (!top) return;
    const focusables = $$(
      'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
      top
    ).filter((el) => !el.hidden && el.getClientRects().length > 0 && getComputedStyle(el).visibility !== "hidden");

    if (!focusables.length) {
      event.preventDefault();
      return;
    }

    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    } else if (!top.contains(document.activeElement)) {
      event.preventDefault();
      first.focus();
    }
  }

  /* ---------------- Product modal ---------------- */

  function renderSizeButtons() {
    const product = currentProduct();
    els.productSizes.innerHTML = product.sizes.map((size) => {
      const selected = Number(state.size) === Number(size);
      return `<button class="size-btn${selected ? " is-selected" : ""}" type="button" data-size="${size}" aria-pressed="${selected}" aria-label="${escapeHTML(t("product.sizeLabel"))} ${size}">${size}</button>`;
    }).join("");
  }

  function updateProductInfo(index) {
    state.modalProduct = clamp(Number(index) || 0, 0, PRODUCTS.length - 1);
    const product = currentProduct();

    els.productImage.src = IMG(product.id);
    els.productImage.alt = `${product.brand} ${product.name} — ${colorway(product)}`;
    els.productNo.textContent = product.no;
    els.productCounter.textContent = `${pad2(state.modalProduct + 1)} / ${pad2(PRODUCTS.length)}`;
    els.productIndex.textContent = `${pad2(state.modalProduct + 1)} — ${pad2(PRODUCTS.length)}`;
    els.productBrand.textContent = productTitle(product);
    els.productName.textContent = product.name;
    els.productPrice.textContent = formatDA(product.price);
    els.productDesc.textContent = product.desc[state.lang] || product.desc.en;
    els.productDialog.dataset.theme = state.theme;

    if (state.size != null && !product.sizes.includes(Number(state.size))) state.size = null;
    renderSizeButtons();
  }

  function setSizeError(show) {
    els.sizesError.hidden = !show;
    els.sizesWrap.classList.toggle("is-error", show);
  }

  function selectSize(size) {
    const product = currentProduct();
    const next = Number(size);
    if (!product.sizes.includes(next)) return;
    state.size = state.size === next ? null : next;
    $$(".size-btn", els.productSizes).forEach((button) => {
      const selected = Number(button.dataset.size) === state.size;
      button.classList.toggle("is-selected", selected);
      button.setAttribute("aria-pressed", String(selected));
    });
    if (state.size) setSizeError(false);
    if (els.orderModal && !els.orderModal.hidden && els.size) {
      els.size.value = state.size ? String(state.size) : "";
      clearFieldError("size");
      updateSummary();
    }
  }

  function openProduct(index, trigger) {
    state.modalProduct = clamp(Number(index) || 0, 0, PRODUCTS.length - 1);
    state.size = null;
    setSizeError(false);
    updateProductInfo(state.modalProduct);
    els.productDialog.classList.remove("is-swapping");
    openOverlay(els.productModal, trigger);
    setTimeout(() => {
      if (!els.productModal.hidden) els.productClose.focus({ preventScroll: true });
    }, state.reduced ? 0 : 80);
  }

  function closeProduct() {
    closeOverlay(els.productModal);
    state.size = null;
    setSizeError(false);
  }

  function navigateProduct(direction) {
    if (els.productDialog.classList.contains("is-swapping")) return;
    els.productDialog.classList.add("is-swapping");
    state.size = null;
    setSizeError(false);
    const next = (state.modalProduct + direction + PRODUCTS.length) % PRODUCTS.length;
    const swap = () => {
      updateProductInfo(next);
      requestAnimationFrame(() => els.productDialog.classList.remove("is-swapping"));
    };
    if (state.reduced) swap();
    else setTimeout(swap, 200);
  }

  function openOrderFromProduct() {
    if (!state.size) {
      setSizeError(true);
      const first = $(".size-btn", els.productSizes);
      if (first) first.focus({ preventScroll: true });
      return;
    }
    openOrder(els.productOrder);
  }

  /* ---------------- Order modal ---------------- */

  function refreshWilayaOptions(preserve = true) {
    const current = preserve ? (state.wilaya || (els.wilaya && els.wilaya.value) || "") : "";
    els.wilaya.innerHTML = `<option value="" disabled selected hidden>${escapeHTML(t("order.wilayaPh"))}</option>` +
      WILAYAS.map((wilaya) => {
        const name = wilaya.name[state.lang] || wilaya.name.en;
        return `<option value="${wilaya.code}">${escapeHTML(`${wilaya.code} — ${name}`)}</option>`;
      }).join("");
    if (current && findWilaya(current)) {
      els.wilaya.value = current;
      els.wilaya.querySelector("option[selected]")?.removeAttribute("selected");
    } else {
      els.wilaya.value = "";
    }
  }

  function refreshSizeOptions(preserve = true) {
    const product = currentProduct();
    const current = preserve ? (state.size ? String(state.size) : "") : "";
    els.size.innerHTML = `<option value="" disabled selected hidden>${escapeHTML(t("order.sizePh"))}</option>` +
      product.sizes.map((size) => `<option value="${size}">${size}</option>`).join("");
    if (current && product.sizes.includes(Number(current))) {
      els.size.value = current;
    } else {
      els.size.value = "";
    }
  }

  function openOrder(trigger) {
    const product = currentProduct();
    els.orderMain.hidden = false;
    els.orderSuccess.hidden = true;
    els.orderBack.hidden = false;
    els.orderSubmit.classList.remove("is-loading");
    els.orderSubmit.disabled = false;
    clearAllFieldErrors();
    state.qty = 1;
    state.wilaya = "";

    els.sumImg.src = IMG(product.id);
    els.sumBrand.textContent = product.brand;
    els.sumName.textContent = product.name;
    els.sumUnit.textContent = formatDA(product.price);
    els.qtyValue.textContent = "1";
    updateQtyButtons();

    refreshWilayaOptions(false);
    refreshSizeOptions(true);
    updateSummary();

    openOverlay(els.orderModal, trigger);
    setTimeout(() => {
      if (!els.orderModal.hidden) els.orderTitle.focus({ preventScroll: true });
    }, state.reduced ? 0 : 90);
  }

  function closeOrder() {
    els.orderSubmit.classList.remove("is-loading");
    els.orderSubmit.disabled = false;
    closeOverlay(els.orderModal);
  }

  function updateQtyButtons() {
    els.qtyMinus.disabled = state.qty <= 1;
    els.qtyPlus.disabled = state.qty >= MAX_QTY;
    els.qtyValue.textContent = String(state.qty);
  }

  function updateSummary() {
    const product = currentProduct();
    const subtotal = product.price * state.qty;
    const delivery = deliveryFor(subtotal, els.wilaya.value || state.wilaya);

    els.sumBrand.textContent = product.brand;
    els.sumName.textContent = product.name;
    els.sumSize.textContent = `${t("order.sizeLabel")} ${state.size || "—"}`;
    els.sumUnit.textContent = formatDA(product.price);
    els.sumSubtotal.textContent = formatDA(subtotal);

    if (!delivery.wilaya && !delivery.free) {
      els.sumDelivery.textContent = "—";
      els.sumTotal.textContent = formatDA(subtotal);
      els.sumFree.textContent = t("order.selectWilayaHint");
      els.sumFree.classList.remove("is-free");
    } else if (subtotal >= FREE_DELIVERY_MIN) {
      els.sumDelivery.textContent = t("order.freeLabel");
      els.sumTotal.textContent = formatDA(subtotal);
      els.sumFree.textContent = t("order.freeUnlocked");
      els.sumFree.classList.add("is-free");
    } else {
      els.sumDelivery.textContent = formatDA(delivery.fee);
      els.sumTotal.textContent = formatDA(subtotal + delivery.fee);
      els.sumFree.textContent = t("order.freeRemaining", { amount: formatDA(FREE_DELIVERY_MIN - subtotal) });
      els.sumFree.classList.remove("is-free");
    }
  }

  /* ---------------- Form validation ---------------- */

  const FIELD_KEYS = ["name", "phone", "wilaya", "commune", "address", "size"];
  const fieldLabels = {
    name: "name", phone: "phone", wilaya: "wilaya", commune: "commune", address: "address", size: "size"
  };

  function fieldElement(field) {
    if (field === "wilaya") return els.wilaya;
    if (field === "size") return els.size;
    return els[field];
  }

  function errorElement(field) {
    return document.getElementById(`err-${field}`);
  }

  function setFieldError(field, message) {
    const input = fieldElement(field);
    const error = errorElement(field);
    if (input) input.setAttribute("aria-invalid", "true");
    if (error) {
      error.textContent = message;
      error.hidden = false;
    }
  }

  function clearFieldError(field) {
    const input = fieldElement(field);
    const error = errorElement(field);
    if (input) input.removeAttribute("aria-invalid");
    if (error) {
      error.textContent = "";
      error.hidden = true;
    }
  }

  function clearAllFieldErrors() {
    FIELD_KEYS.forEach(clearFieldError);
  }

  function validateField(field) {
    const value = fieldElement(field) ? fieldElement(field).value.trim() : "";
    if (field === "name" && value.length < 2) return t("validation.name");
    if (field === "phone" && !isValidPhone(value)) return t("validation.phone");
    if (field === "wilaya" && !findWilaya(value)) return t("validation.wilaya");
    if (field === "commune" && value.length < 2) return t("validation.commune");
    if (field === "address" && value.length < 5) return t("validation.address");
    if (field === "size" && !currentProduct().sizes.includes(Number(value))) return t("validation.size");
    return "";
  }

  function validateForm() {
    let firstInvalid = null;
    FIELD_KEYS.forEach((field) => {
      const message = validateField(field);
      if (message) {
        setFieldError(field, message);
        if (!firstInvalid) firstInvalid = fieldElement(field);
      } else {
        clearFieldError(field);
      }
    });
    if (firstInvalid) {
      firstInvalid.focus({ preventScroll: false });
      firstInvalid.scrollIntoView({ block: "center", behavior: state.reduced ? "auto" : "smooth" });
      return false;
    }
    return true;
  }

  function makeOrderNumber() {
    const now = new Date();
    const date = `${String(now.getFullYear()).slice(-2)}${pad2(now.getMonth() + 1)}${pad2(now.getDate())}`;
    const suffix = String(Math.floor(1000 + Math.random() * 9000));
    return `OFS-${date}-${suffix}`;
  }

  function fillSuccess(order) {
    const product = PRODUCTS[order.productIndex];
    els.sNumber.textContent = order.number;
    els.sImg.src = IMG(product.id);
    els.sBrand.textContent = product.brand;
    els.sName.textContent = product.name;
    els.sSize.textContent = String(order.size);
    els.sQty.textContent = String(order.qty);
    els.sUnit.textContent = formatDA(product.price);
    els.sSubtotal.textContent = formatDA(order.subtotal);
    els.sCname.textContent = order.name;
    els.sCphone.textContent = order.phone;
    els.sCwilaya.textContent = order.wilayaName;
    els.sCcommune.textContent = order.commune;
    els.sCaddress.textContent = order.address;
    els.sDelivery.textContent = order.free ? t("order.freeLabel") : formatDA(order.fee);
    els.sTotal.textContent = formatDA(order.total);

    if (state.lang === "ar") {
      els.orderSuccess.setAttribute("dir", "rtl");
    } else {
      els.orderSuccess.removeAttribute("dir");
    }
  }

  function submitOrder(event) {
    event.preventDefault();
    if (els.orderSubmit.classList.contains("is-loading")) return;
    if (!validateForm()) return;

    const product = currentProduct();
    const subtotal = product.price * state.qty;
    const wilaya = findWilaya(els.wilaya.value);
    const delivery = deliveryFor(subtotal, els.wilaya.value);
    const fee = delivery.free ? 0 : (delivery.fee || 0);
    const total = subtotal + fee;

    els.orderSubmit.classList.add("is-loading");
    els.orderSubmit.disabled = true;

    const finish = () => {
      const order = {
        number: makeOrderNumber(),
        productIndex: state.modalProduct,
        qty: state.qty,
        size: Number(els.size.value),
        name: els.name.value.trim(),
        phone: els.phone.value.trim(),
        wilayaCode: wilaya.code,
        wilayaName: `${wilaya.name[state.lang] || wilaya.name.en} (${wilaya.code})`,
        commune: els.commune.value.trim(),
        address: els.address.value.trim(),
        subtotal,
        fee,
        total,
        free: delivery.free
      };

      state.lastOrder = order;
      fillSuccess(order);
      els.orderMain.hidden = true;
      els.orderSuccess.hidden = false;
      els.orderBack.hidden = true;
      els.orderSubmit.classList.remove("is-loading");
      els.orderSubmit.disabled = false;
      renderBag();
      els.orderSuccess.scrollTop = 0;
      setTimeout(() => {
        if (!els.orderModal.hidden) els.successTitle.focus({ preventScroll: true });
      }, state.reduced ? 0 : 60);
    };

    if (state.reduced) finish();
    else setTimeout(finish, 850);
  }

  function finishSuccess() {
    const productWasOpen = els.productModal && !els.productModal.hidden;
    closeOverlay(els.orderModal, { restore: false });
    if (productWasOpen) closeOverlay(els.productModal, { restore: false });
    state.openStack = [];
    document.body.classList.remove("is-locked");
    const target = document.getElementById("collection");
    if (target) target.scrollIntoView({ behavior: state.reduced ? "auto" : "smooth", block: "start" });
  }

  /* ---------------- Bag drawer ---------------- */

  function bagMarkup() {
    const order = state.lastOrder;
    if (!order) {
      return `
        <div class="bag-empty">
          <span class="bag-empty__icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M5.5 8.5h13l-1 11.5h-11z"/><path d="M9 8.5V7a3 3 0 0 1 6 0v1.5"/></svg>
          </span>
          <h3>${t("bag.emptyTitle")}</h3>
          <p>${t("bag.emptyText")}</p>
          <button class="btn btn--primary" type="button" data-bag-explore>
            <span>${t("bag.explore")}</span>
            ${ARROW_SVG}
          </button>
        </div>`;
    }

    const product = PRODUCTS[order.productIndex];
    return `
      <div class="bag-order">
        <div class="bag-order__label">
          <span>${t("bag.orderLabel")}</span>
          <strong>${escapeHTML(order.number)}</strong>
        </div>
        <div class="bag-order__item">
          <div class="summary__media"><img src="${IMG(product.id)}" alt="${escapeHTML(`${product.brand} ${product.name}`)}" loading="lazy" decoding="async"></div>
          <div>
            <h3>${escapeHTML(product.name)}</h3>
            <p>${escapeHTML(product.brand)} · ${t("order.sizeLabel")} ${escapeHTML(String(order.size))} · ×${escapeHTML(String(order.qty))}</p>
          </div>
        </div>
        <div class="bag-order__rows">
          <div><span>${t("bag.subtotal")}</span><strong>${formatDA(order.subtotal)}</strong></div>
          <div><span>${t("bag.delivery")}</span><strong>${order.free ? t("order.freeLabel") : formatDA(order.fee)}</strong></div>
          <div class="is-total"><span>${t("bag.total")}</span><strong>${formatDA(order.total)}</strong></div>
        </div>
        <p class="bag-order__note">${t("bag.note")}</p>
        <button class="btn btn--primary btn--wide" type="button" data-bag-continue>
          <span>${t("bag.continue")}</span>
          ${ARROW_SVG}
        </button>
      </div>`;
  }

  function renderBag() {
    if (!els.bagContent) return;
    els.bagContent.innerHTML = bagMarkup();
    if (els.bagBadge) els.bagBadge.hidden = !state.lastOrder;
  }

  function openBag(trigger) {
    renderBag();
    openOverlay(els.bagModal, trigger);
    setTimeout(() => {
      if (!els.bagModal.hidden) els.bagClose.focus({ preventScroll: true });
    }, state.reduced ? 0 : 80);
  }

  function closeBag() {
    closeOverlay(els.bagModal);
  }

  function syncProductSizeButtons() {
    $$(".size-btn", els.productSizes).forEach((button) => {
      const selected = Number(button.dataset.size) === Number(state.size);
      button.classList.toggle("is-selected", selected);
      button.setAttribute("aria-pressed", String(selected));
    });
  }

  function initModals() {
    document.addEventListener("click", (event) => {
      const trigger = event.target.closest("[data-product]");
      if (!trigger) return;
      const index = Number(trigger.dataset.product);
      if (!Number.isInteger(index) || !PRODUCTS[index]) return;
      event.preventDefault();
      openProduct(index, trigger);
    });

    els.productClose.addEventListener("click", closeProduct);
    els.productPrev.addEventListener("click", () => navigateProduct(-1));
    els.productNext.addEventListener("click", () => navigateProduct(1));
    els.productOrder.addEventListener("click", openOrderFromProduct);
    $$("[data-close-product]").forEach((el) => el.addEventListener("click", closeProduct));

    els.productSizes.addEventListener("click", (event) => {
      const button = event.target.closest(".size-btn");
      if (button) selectSize(button.dataset.size);
    });

    els.orderClose.addEventListener("click", closeOrder);
    els.orderBack.addEventListener("click", closeOrder);
    $$("[data-close-order]").forEach((el) => el.addEventListener("click", closeOrder));
    els.successDone.addEventListener("click", finishSuccess);

    els.bagOpen.addEventListener("click", () => openBag(els.bagOpen));
    els.bagClose.addEventListener("click", closeBag);
    $$("[data-close-bag]").forEach((el) => el.addEventListener("click", closeBag));

    if (els.bagContent) {
      els.bagContent.addEventListener("click", (event) => {
        const action = event.target.closest("[data-bag-explore], [data-bag-continue]");
        if (!action) return;
        closeBag();
        const target = document.getElementById("collection");
        if (target) target.scrollIntoView({ behavior: state.reduced ? "auto" : "smooth", block: "start" });
      });
    }
  }

  function initOrderEvents() {
    els.orderForm.addEventListener("submit", submitOrder);

    els.wilaya.addEventListener("change", () => {
      state.wilaya = els.wilaya.value;
      clearFieldError("wilaya");
      updateSummary();
    });

    els.size.addEventListener("change", () => {
      const next = Number(els.size.value);
      state.size = currentProduct().sizes.includes(next) ? next : null;
      clearFieldError("size");
      syncProductSizeButtons();
      updateSummary();
    });

    els.qtyMinus.addEventListener("click", () => {
      state.qty = Math.max(1, state.qty - 1);
      updateQtyButtons();
      updateSummary();
    });

    els.qtyPlus.addEventListener("click", () => {
      state.qty = Math.min(MAX_QTY, state.qty + 1);
      updateQtyButtons();
      updateSummary();
    });

    ["name", "phone", "commune", "address"].forEach((field) => {
      const input = els[field];
      if (!input) return;
      input.addEventListener("input", () => clearFieldError(field));
    });
  }

  /* ---------------- Language + direction ---------------- */

  function applyLanguage(lang, options = {}) {
    if (!I18N[lang]) return;
    state.lang = lang;
    if (options.persist !== false) writeSession("offstep.lang", lang);

    const html = document.documentElement;
    html.lang = LANG_META[lang];
    html.dir = lang === "ar" ? "rtl" : "ltr";

    document.title = t("meta.title");
    const description = document.querySelector('meta[name="description"]');
    if (description) description.setAttribute("content", t("meta.description"));

    $$("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;
      if (key) el.textContent = t(key);
    });

    $$("[data-i18n-ph]").forEach((el) => {
      const key = el.dataset.i18nPh;
      if (key) el.setAttribute("placeholder", t(key));
    });

    $$("[data-i18n-aria]").forEach((el) => {
      const key = el.dataset.i18nAria;
      if (key) el.setAttribute("aria-label", t(key));
    });

    $$("[data-i18n-alt]").forEach((el) => {
      const key = el.dataset.i18nAlt;
      if (key) el.setAttribute("alt", t(key));
    });

    $$("[data-lang]").forEach((button) => {
      const active = button.dataset.lang === lang;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });

    refreshWilayaOptions(true);
    refreshSizeOptions(true);
    refreshGeneratedText();
    updateProductInfo(state.modalProduct);

    if (state.lastOrder) {
      const storedWilaya = findWilaya(state.lastOrder.wilayaCode);
      if (storedWilaya) {
        state.lastOrder.wilayaName = `${storedWilaya.name[lang] || storedWilaya.name.en} (${storedWilaya.code})`;
      }
      if (els.orderSuccess && !els.orderSuccess.hidden) fillSuccess(state.lastOrder);
    }

    renderBag();
    updateSummary();
  }

  function initLanguage() {
    $$("[data-lang]").forEach((button) => {
      button.addEventListener("click", () => {
        if (button.dataset.lang === state.lang) return;
        applyLanguage(button.dataset.lang);
      });
    });
    applyLanguage(state.lang, { persist: false });
  }

  /* ---------------- Mobile menu ---------------- */

  function trapMenuFocus(event) {
    if (!els.mobileMenu) return;
    const focusables = $$(
      'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
      els.mobileMenu
    ).filter((el) => !el.hidden && el.getClientRects().length > 0);
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  function openMenu() {
    if (!els.mobileMenu || state.menuOpen) return;
    state.menuOpen = true;
    els.mobileMenu.hidden = false;
    els.menuOpen.setAttribute("aria-expanded", "true");
    document.body.classList.add("is-locked");
    requestAnimationFrame(() => {
      requestAnimationFrame(() => els.mobileMenu.classList.add("is-open"));
    });
    setTimeout(() => {
      if (state.menuOpen) els.menuClose.focus({ preventScroll: true });
    }, state.reduced ? 0 : 60);
  }

  function closeMenu() {
    if (!els.mobileMenu || !state.menuOpen) return;
    state.menuOpen = false;
    els.mobileMenu.classList.remove("is-open");
    els.menuOpen.setAttribute("aria-expanded", "false");
    if (!state.openStack.length) document.body.classList.remove("is-locked");
    const finish = () => {
      els.mobileMenu.hidden = true;
      els.menuOpen.focus({ preventScroll: true });
    };
    if (state.reduced) finish();
    else setTimeout(finish, 350);
  }

  function initMobileMenu() {
    if (!els.mobileMenu) return;
    els.menuOpen.addEventListener("click", openMenu);
    els.menuClose.addEventListener("click", closeMenu);
    $$("[data-mobile-link]", els.mobileMenu).forEach((link) => {
      link.addEventListener("click", closeMenu);
    });
  }

  /* ---------------- Keyboard ---------------- */

  function initKeyboard() {
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        if (state.menuOpen) {
          closeMenu();
          return;
        }
        if (state.openStack.length) {
          event.preventDefault();
          closeTopOverlay();
        }
        return;
      }

      if (event.key !== "Tab") return;
      if (state.menuOpen) trapMenuFocus(event);
      else if (state.openStack.length) trapFocus(event);
    });
  }

  /* ---------------- Init ---------------- */

  function init() {
    state.menuOpen = false;

    renderWall();
    renderIndex();
    renderArrivals();

    initThemes();
    initLanguage();
    initHeader();
    initWallEntrance();
    initWallPointer();
    initIndexPreview();
    initFilters();
    initModals();
    initOrderEvents();
    initMobileMenu();
    initKeyboard();
    initReveals();
    renderBag();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
