/* ============================================================
   ENCHANTRESS — LANGUAGES (French / English)

   - English page text is written in the .html files.
   - French page text is in PAGE_FR below: edit it here.
   - Product names and descriptions in French go in js/products.js
     (the "fr: { ... }" part of each product).
   - Link to a language directly with ?lang=fr or ?lang=en,
     e.g. mist.html?id=mist-1&lang=fr for a French ad.
   ============================================================ */
(function () {
  /* ---------- texts used by the scripts (cart, order form, product pages) ---------- */
  const DICT = {
    en: {
      "price.ph": "[Price] dh", "free": "Free",
      "photo.product": "Product photo", "photo.main": "Main photo", "photo.n": "Photo {n}",
      "promo": "Cash on delivery · All over Morocco",
      "nav.all": "Shop all", "nav.wa": "WhatsApp us", "nav.home": "Home",
      "aria.menu": "Menu", "aria.bag": "Bag", "aria.home": "Enchantress home", "aria.search": "Shop all",
      "aria.close": "Close", "aria.closeBag": "Close bag", "aria.less": "Less", "aria.more": "More", "aria.lang": "Language",
      "wa.hello": "Hello Enchantress!", "wa.cart": "Hello! I'd like to order:", "wa.product": "Hello! I'd like to order {name}.",
      "wa.order": "Order on WhatsApp", "wa.about": "Hello! About my order {id}",
      "trust.cod": "Pay on delivery", "trust.delivery": "Delivery all over Morocco", "trust.care": "Crafted with care",
      "foot.tagline": "The art of seduction.", "foot.shop": "Shop", "foot.help": "Help", "foot.order": "Order",
      "foot.delivery": "Delivery", "foot.returns": "Returns", "foot.faq": "FAQ", "foot.contact": "Contact us",
      "foot.cash": "Pay cash on delivery", "foot.rights": "All rights reserved.", "foot.made": "Made in Morocco",
      "card.best": "Best seller", "card.add": "Add to bag",
      "cart.title": "Your bag", "cart.note": 'You get <b style="color:var(--wine);font-weight:500">free delivery</b> and pay cash when it arrives',
      "cart.delivery": "Delivery", "cart.total": "Total", "cart.checkout": "Checkout · pay on delivery",
      "cart.continue": "Continue shopping", "cart.empty": "Your bag is empty.", "cart.remove": "Remove",
      "form.title": "Complete your order", "form.name": "Full name", "form.namePh": "Your name", "form.nameErr": "Please write your name",
      "form.phone": "Phone number", "form.phoneErr": "Please write a valid Moroccan number",
      "form.city": "City", "form.cityPh": "Your city", "form.cityErr": "Please write your city",
      "form.address": "Address", "form.addressPh": "Street, building, neighbourhood", "form.addressErr": "Please write your address",
      "form.confirm": "Confirm order", "form.fine": "You pay cash when you receive it. No account needed.",
      "form.sending": "Sending…", "form.try": "Try again",
      "form.error": "Sorry, the order could not be sent. Please try again or order on WhatsApp.",
      "shop.all1": "All our", "shop.all2": "treasures", "count.one": "1 product", "count.many": "{n} products",
      "piece": "piece", "pieces": "pieces", "save": "Save {n} dh", "save.ph": "Save [X] dh",
      "note.top": "Top", "note.heart": "Heart", "note.base": "Base",
      "howto.mist": "Shake gently, then spray from about 20 cm onto your body and hair. Reapply whenever you want a fresh touch.",
      "confirm.order": "Order {id}", "confirm.cod": "Cash on delivery", "confirm.total": "Total to pay on delivery",
      "confirm.address": "Delivery address", "confirm.on": " on "
    },
    fr: {
      "price.ph": "[Prix] dh", "free": "Gratuite",
      "photo.product": "Photo du produit", "photo.main": "Photo principale", "photo.n": "Photo {n}",
      "promo": "Paiement à la livraison · Partout au Maroc",
      "nav.all": "Toute la boutique", "nav.wa": "Écrivez-nous sur WhatsApp", "nav.home": "Accueil",
      "aria.menu": "Menu", "aria.bag": "Panier", "aria.home": "Accueil Enchantress", "aria.search": "Toute la boutique",
      "aria.close": "Fermer", "aria.closeBag": "Fermer le panier", "aria.less": "Moins", "aria.more": "Plus", "aria.lang": "Langue",
      "wa.hello": "Bonjour Enchantress !", "wa.cart": "Bonjour ! Je voudrais commander :", "wa.product": "Bonjour ! Je voudrais commander {name}.",
      "wa.order": "Commander sur WhatsApp", "wa.about": "Bonjour ! À propos de ma commande {id}",
      "trust.cod": "Paiement à la livraison", "trust.delivery": "Livraison partout au Maroc", "trust.care": "Fait avec soin",
      "foot.tagline": "L'art de la séduction.", "foot.shop": "Boutique", "foot.help": "Aide", "foot.order": "Commander",
      "foot.delivery": "Livraison", "foot.returns": "Retours", "foot.faq": "FAQ", "foot.contact": "Contactez-nous",
      "foot.cash": "Paiement en espèces à la livraison", "foot.rights": "Tous droits réservés.", "foot.made": "Fabriqué au Maroc",
      "card.best": "Best-seller", "card.add": "Ajouter au panier",
      "cart.title": "Votre panier", "cart.note": '<b style="color:var(--wine);font-weight:500">Livraison gratuite</b> et paiement en espèces à la réception',
      "cart.delivery": "Livraison", "cart.total": "Total", "cart.checkout": "Commander · paiement à la livraison",
      "cart.continue": "Continuer mes achats", "cart.empty": "Votre panier est vide.", "cart.remove": "Retirer",
      "form.title": "Finalisez votre commande", "form.name": "Nom complet", "form.namePh": "Votre nom", "form.nameErr": "Veuillez écrire votre nom",
      "form.phone": "Numéro de téléphone", "form.phoneErr": "Veuillez écrire un numéro marocain valide",
      "form.city": "Ville", "form.cityPh": "Votre ville", "form.cityErr": "Veuillez écrire votre ville",
      "form.address": "Adresse", "form.addressPh": "Rue, immeuble, quartier", "form.addressErr": "Veuillez écrire votre adresse",
      "form.confirm": "Confirmer la commande", "form.fine": "Vous payez en espèces à la réception. Aucun compte nécessaire.",
      "form.sending": "Envoi…", "form.try": "Réessayer",
      "form.error": "Désolé, la commande n'a pas pu être envoyée. Veuillez réessayer ou commander sur WhatsApp.",
      "shop.all1": "Tous nos", "shop.all2": "trésors", "count.one": "1 produit", "count.many": "{n} produits",
      "piece": "pièce", "pieces": "pièces", "save": "Économisez {n} dh", "save.ph": "Économisez [X] dh",
      "note.top": "Tête", "note.heart": "Cœur", "note.base": "Fond",
      "howto.mist": "Agitez doucement, puis vaporisez à environ 20 cm sur le corps et les cheveux. Réappliquez dès que vous avez envie d'une touche de fraîcheur.",
      "confirm.order": "Commande {id}", "confirm.cod": "Paiement à la livraison", "confirm.total": "Total à payer à la livraison",
      "confirm.address": "Adresse de livraison", "confirm.on": " au ",
      // offer labels from js/products.js
      "Most loved": "Le plus aimé", "Best deal": "Meilleure offre"
    }
  };

  /* ---------- FRENCH PAGE TEXT: edit your French texts here ---------- */
  const PAGE_FR = {
    // shared
    "cat.all": "Tout", "cat.mist": "Brumes corps &amp; cheveux", "cat.care": "Soins du corps", "cat.pack": "Coffrets",
    "band": "La séduction est un art",
    "alt.eyes": "Gros plan sur les yeux d'un léopard", "alt.paw": "Patte de léopard avec un bracelet en diamants",
    "love.title": 'Pourquoi vous allez <span class="script">l\'adorer</span>',
    "reviews.title": 'Elles <span class="script">l\'adorent</span>', "review.ph": "Avis client",
    "offer.choose": "Choisissez votre offre", "buy.cod": "Acheter · paiement à la livraison",

    // index.html
    "index.title": "Enchantress — L'art de la séduction",
    "index.desc": "Brumes corps & cheveux, soins du corps et coffrets cadeaux. Paiement à la livraison partout au Maroc.",
    "index.h1": 'Libérez votre<br><span class="script">côté sauvage</span>',
    "index.lead": "Brumes corps &amp; cheveux, gommages et coffrets pour vous sentir irrésistible.",
    "index.shop": "Découvrir la boutique", "index.packs": "Voir les coffrets",
    "index.collection": "La collection", "index.spell": 'Trouvez votre <span class="script">sortilège</span>',
    "index.viewall": "Voir tous les produits →",
    "story.eyebrow": "Notre histoire",
    "story.title": 'Fait main,<br><span class="script" style="font-size:60px">pour envoûter</span>',
    "story.body": "[Votre histoire : qui vous êtes, pourquoi vous avez créé Enchantress et ce qui rend vos produits uniques.]",
    "story.more": "En savoir plus",
    "gift.eyebrow": "Coffrets cadeaux", "gift.title": 'Offrez un peu de <span class="script" style="font-size:64px">magie</span>',
    "gift.body": "Nos coffrets sont prêts à offrir, emballés avec amour pour l'enchanteresse de votre vie.",

    // shop.html
    "shop.title": "Boutique — Enchantress", "shop.eyebrow": "Boutique",
    "shop.desc": "Brumes corps & cheveux, soins du corps et coffrets Enchantress. Paiement à la livraison partout au Maroc.",

    // product.html
    "p.scent": "Le parfum", "p.howto": "Mode d'emploi", "p.delivery": "Livraison &amp; paiement",
    "p.deliveryBody": "Nous livrons partout au Maroc et vous payez en espèces à la réception. Après votre commande, nous vous appelons pour la confirmer avant l'envoi.",
    "love.1h": "Pour le corps &amp; les cheveux", "love.1p": "Un seul geste pour les deux : votre peau et vos cheveux sentent bon toute la journée.",
    "love.2h": "Un doux voile parfumé", "love.2p": "Plus léger qu'un parfum, parfait au quotidien et à réappliquer à tout moment.",
    "love.3h": "Se glisse dans votre sac", "love.3p": "Emportez-la partout pour une touche d'enchantement à tout moment.",

    // mist.html (ad landing page)
    "lp.title": "Brume corps & cheveux — Enchantress",
    "lp.cod": "Paiement à<br>la livraison", "lp.delivery": "Livraison partout<br>au Maroc", "lp.care": "Fait<br>avec soin",
    "lp.lifePh": "Photo du produit utilisé",
    "lp.p1": "<b>Pour le corps &amp; les cheveux.</b> Un seul geste pour les deux : votre peau et vos cheveux sentent bon toute la journée.",
    "lp.p2": "<b>Un doux voile parfumé.</b> Plus léger qu'un parfum, parfait au quotidien et à réappliquer à tout moment.",
    "lp.p3": "<b>Se glisse dans votre sac.</b> Emportez-la partout pour une touche d'enchantement à tout moment.",
    "lp.scent": 'Le <span class="script" style="color:var(--pink)">parfum</span>',
    "lp.top": "Notes de tête", "lp.heart": "Notes de cœur", "lp.base": "Notes de fond",
    "lp.howtoTitle": 'Mode <span class="script">d\'emploi</span>',
    "lp.visit": "Visiter la boutique", "lp.free": "Livraison gratuite", "lp.buy": "Acheter",

    // info.html
    "info.title": "Aide — Enchantress", "info.eyebrow": "Aide",
    "info.h1": 'Tout ce qu\'il vous <span class="script">faut</span>',
    "info.story": "Notre histoire",
    "info.deliveryP": "Nous livrons partout au Maroc. Après votre commande, nous vous appelons pour confirmer la commande et l'adresse, puis nous l'envoyons.",
    "info.time": "Délai de livraison : [X à X jours]", "info.price": "Prix de livraison : [Gratuite / X dh]",
    "info.cash": "Vous payez en espèces au livreur à la réception de votre commande.",
    "info.returnsP": "[Votre politique de retour : par exemple, que faire si un produit arrive abîmé et combien de jours les clientes ont pour vous contacter.]",
    "info.q1": "Dois-je créer un compte pour commander ?", "info.a1": "Non. Écrivez simplement votre nom, téléphone, ville et adresse, puis confirmez.",
    "info.q2": "Comment payer ?", "info.a2": "En espèces à la livraison : vous payez à la réception de votre commande.",
    "info.q3": "Puis-je commander sur WhatsApp ?", "info.a3": "Oui, appuyez sur un bouton « Commander sur WhatsApp » et envoyez-nous votre commande.",
    "info.q4": "[Votre question]", "info.a4": "[Votre réponse]",
    "info.contactP": "Envoyez-nous un message sur WhatsApp ou par e-mail, nous répondons au plus vite.",
    "info.waBtn": "WhatsApp", "info.mailBtn": "Nous écrire",

    // confirm.html
    "confirm.title": "Merci — Enchantress", "confirm.thanks": "Merci",
    "confirm.p1": "Votre commande est bien reçue. Nous vous appellerons", "confirm.p2": " pour la confirmer avant l'envoi.",
    "confirm.wa": "Des questions ? WhatsApp"
  };
  Object.assign(DICT.fr, PAGE_FR);

  /* ---------- which language ---------- */
  const ok = (l) => l === "fr" || l === "en";
  const q = new URLSearchParams(location.search).get("lang");
  let saved = null; try { saved = localStorage.getItem("ench_lang"); } catch (e) {}
  // ?lang= in the link, then the visitor's last choice, then the phone's language (French unless it is English)
  const lang = ok(q) ? q : ok(saved) ? saved : ((navigator.language || "").toLowerCase().startsWith("en") ? "en" : "fr");
  if (ok(q)) { try { localStorage.setItem("ench_lang", q); } catch (e) {} }
  window.LANG = lang;
  document.documentElement.lang = lang;

  window.t = function (k, vars) {
    let s = DICT[lang][k] != null ? DICT[lang][k] : DICT.en[k] != null ? DICT.en[k] : k;
    if (vars) for (const n in vars) s = s.split("{" + n + "}").join(vars[n]);
    return s;
  };

  window.langSwitch = () =>
    '<div class="lang" role="group" aria-label="' + window.t("aria.lang") + '">' +
    ["fr", "en"].map((l) => '<button type="button" data-lang="' + l + '" class="' + (l === lang ? "on" : "") + '" aria-pressed="' + (l === lang) + '">' + l.toUpperCase() + "</button>").join("") +
    "</div>";

  /* ---------- translate the page ---------- */
  document.querySelectorAll("[data-lang-switch]").forEach((e) => { e.outerHTML = window.langSwitch(); });
  if (lang === "fr") {
    const F = DICT.fr;
    document.querySelectorAll("[data-i18n]").forEach((e) => { const s = F[e.dataset.i18n]; if (s != null) e.innerHTML = s; });
    document.querySelectorAll("[data-i18n-attr]").forEach((e) => e.dataset.i18nAttr.split(";").forEach((pair) => {
      const [a, k] = pair.split(":").map((x) => x.trim());
      if (F[k] != null) e.setAttribute(a, F[k]);
    }));
  }

  /* ---------- FR / EN buttons ---------- */
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-lang]");
    if (!b || b.dataset.lang === lang) return;
    try { localStorage.setItem("ench_lang", b.dataset.lang); } catch (err) {}
    const u = new URL(location.href); u.searchParams.delete("lang");
    location.href = u.href;
  });
})();
