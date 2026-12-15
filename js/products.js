/* ============================================================
   ENCHANTRESS — YOUR PRODUCTS
   Edit names, prices and photos here. Every page reads this file.

   - price / oldPrice: numbers in dh (0 = shows a placeholder)
   - images: put photo files in /images/products/ and write their
     names here, e.g. ["mist-1.jpg", "mist-1-b.jpg"]. The first
     one is the main photo.
   - bundles: the 1 / 2 / 3 offers on the product page.
   - scent: one short line shown under the name on the product cards,
     e.g. "Vanilla & White Musk" (leave it out for no line).
   - fr: the French texts (name, scent, short, size, notes, howTo).
     Anything you leave out of "fr" is shown in English.
   - To remove a product, delete its { ... } block.
   - To add one, copy a block and give it a new unique id.
   ============================================================ */
window.PRODUCTS = [
  {
    id: "mist-1",
    cat: "mist",
    name: "[Mist name 1]",
    scent: "[Scent, e.g. Vanilla & White Musk]",
    price: 0,
    oldPrice: 0,
    size: "[Size] ml",
    images: [],
    bestSeller: true,
    short: "[One or two lines about the scent: what it smells like and how it makes her feel.]",
    notes: { top: "[Notes]", heart: "[Notes]", base: "[Notes]" },
    bundles: [
      { qty: 1, price: 0 },
      { qty: 2, price: 0, tag: "Most loved" },
      { qty: 3, price: 0, tag: "Best deal" }
    ],
    fr: {
      name: "[Nom de la brume 1]", scent: "[Parfum, ex. Vanille & Musc blanc]",
      short: "[Une ou deux lignes sur le parfum : son odeur et ce qu'elle lui fait ressentir.]",
      notes: { top: "[Notes]", heart: "[Notes]", base: "[Notes]" }
    }
  },
  {
    id: "mist-2",
    cat: "mist",
    name: "[Mist name 2]",
    scent: "[Scent, e.g. Vanilla & White Musk]",
    price: 0, oldPrice: 0, size: "[Size] ml", images: [],
    short: "[Short description.]",
    notes: { top: "[Notes]", heart: "[Notes]", base: "[Notes]" },
    bundles: [{ qty: 1, price: 0 }, { qty: 2, price: 0, tag: "Most loved" }, { qty: 3, price: 0, tag: "Best deal" }],
    fr: { name: "[Nom de la brume 2]", scent: "[Parfum, ex. Vanille & Musc blanc]", short: "[Description courte.]", notes: { top: "[Notes]", heart: "[Notes]", base: "[Notes]" } }
  },
  {
    id: "mist-3",
    cat: "mist",
    name: "[Mist name 3]",
    scent: "[Scent, e.g. Vanilla & White Musk]",
    price: 0, oldPrice: 0, size: "[Size] ml", images: [],
    short: "[Short description.]",
    notes: { top: "[Notes]", heart: "[Notes]", base: "[Notes]" },
    bundles: [{ qty: 1, price: 0 }, { qty: 2, price: 0, tag: "Most loved" }, { qty: 3, price: 0, tag: "Best deal" }],
    fr: { name: "[Nom de la brume 3]", scent: "[Parfum, ex. Vanille & Musc blanc]", short: "[Description courte.]", notes: { top: "[Notes]", heart: "[Notes]", base: "[Notes]" } }
  },
  {
    id: "care-1",
    cat: "care",
    name: "[Scrub name 1]",
    scent: "[Scent, e.g. Vanilla & White Musk]",
    price: 0, oldPrice: 0, size: "[Size] g", images: [],
    bestSeller: true,
    short: "[Short description.]",
    bundles: [{ qty: 1, price: 0 }, { qty: 2, price: 0, tag: "Most loved" }, { qty: 3, price: 0, tag: "Best deal" }],
    fr: { name: "[Nom du gommage 1]", scent: "[Parfum, ex. Vanille & Musc blanc]", short: "[Description courte.]" }
  },
  {
    id: "care-2",
    cat: "care",
    name: "[Body care 2]",
    scent: "[Scent, e.g. Vanilla & White Musk]",
    price: 0, oldPrice: 0, size: "[Size] g", images: [],
    short: "[Short description.]",
    bundles: [{ qty: 1, price: 0 }, { qty: 2, price: 0, tag: "Most loved" }],
    fr: { name: "[Soin du corps 2]", scent: "[Parfum, ex. Vanille & Musc blanc]", short: "[Description courte.]" }
  },
  {
    id: "care-3",
    cat: "care",
    name: "[Body care 3]",
    scent: "[Scent, e.g. Vanilla & White Musk]",
    price: 0, oldPrice: 0, size: "[Size] g", images: [],
    short: "[Short description.]",
    bundles: [{ qty: 1, price: 0 }, { qty: 2, price: 0, tag: "Most loved" }],
    fr: { name: "[Soin du corps 3]", scent: "[Parfum, ex. Vanille & Musc blanc]", short: "[Description courte.]" }
  },
  {
    id: "pack-1",
    cat: "pack",
    name: "[Pack name 1]",
    price: 0, oldPrice: 0, size: "[What's inside]", images: [],
    short: "[What's in the pack and who it's for.]",
    bundles: [{ qty: 1, price: 0 }],
    fr: { name: "[Nom du coffret 1]", size: "[Contenu]", short: "[Ce que contient le coffret et pour qui il est.]" }
  },
  {
    id: "pack-2",
    cat: "pack",
    name: "[Pack name 2]",
    price: 0, oldPrice: 0, size: "[What's inside]", images: [],
    short: "[What's in the pack and who it's for.]",
    bundles: [{ qty: 1, price: 0 }],
    fr: { name: "[Nom du coffret 2]", size: "[Contenu]", short: "[Ce que contient le coffret et pour qui il est.]" }
  }
];

window.CATEGORIES = {
  mist: {
    label: "Body & Hair Mist", plural: "Body & Hair Mists", title: ["Body &", "hair mists"],
    fr: { label: "Brume corps & cheveux", plural: "Brumes corps & cheveux", title: ["Brumes", "corps &amp; cheveux"] }
  },
  care: {
    label: "Body Care", plural: "Body Care", title: ["Body", "care"],
    fr: { label: "Soin du corps", plural: "Soins du corps", title: ["Soins", "du corps"] }
  },
  pack: {
    label: "Pack", plural: "Packs", title: ["Gift", "packs"],
    fr: { label: "Coffret", plural: "Coffrets", title: ["Coffrets", "cadeaux"] }
  }
};
