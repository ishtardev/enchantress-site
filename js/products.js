/* ============================================================
   ENCHANTRESS — YOUR PRODUCTS
   Edit names, prices and photos here. Every page reads this file.

   - price / oldPrice: numbers in dh (0 = shows a placeholder)
   - images: put photo files in /images/products/ and write their
     names here, e.g. ["mist-1.jpg", "mist-1-b.jpg"]. The first
     one is the main photo.
   - bundles: the 1 / 2 / 3 offers on the product page.
   - To remove a product, delete its { ... } block.
   - To add one, copy a block and give it a new unique id.
   ============================================================ */
window.PRODUCTS = [
  {
    id: "mist-1",
    cat: "mist",
    name: "[Mist name 1]",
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
    ]
  },
  {
    id: "mist-2",
    cat: "mist",
    name: "[Mist name 2]",
    price: 0, oldPrice: 0, size: "[Size] ml", images: [],
    short: "[Short description.]",
    notes: { top: "[Notes]", heart: "[Notes]", base: "[Notes]" },
    bundles: [{ qty: 1, price: 0 }, { qty: 2, price: 0, tag: "Most loved" }, { qty: 3, price: 0, tag: "Best deal" }]
  },
  {
    id: "mist-3",
    cat: "mist",
    name: "[Mist name 3]",
    price: 0, oldPrice: 0, size: "[Size] ml", images: [],
    short: "[Short description.]",
    notes: { top: "[Notes]", heart: "[Notes]", base: "[Notes]" },
    bundles: [{ qty: 1, price: 0 }, { qty: 2, price: 0, tag: "Most loved" }, { qty: 3, price: 0, tag: "Best deal" }]
  },
  {
    id: "care-1",
    cat: "care",
    name: "[Scrub name 1]",
    price: 0, oldPrice: 0, size: "[Size] g", images: [],
    bestSeller: true,
    short: "[Short description.]",
    bundles: [{ qty: 1, price: 0 }, { qty: 2, price: 0, tag: "Most loved" }, { qty: 3, price: 0, tag: "Best deal" }]
  },
  {
    id: "care-2",
    cat: "care",
    name: "[Body care 2]",
    price: 0, oldPrice: 0, size: "[Size] g", images: [],
    short: "[Short description.]",
    bundles: [{ qty: 1, price: 0 }, { qty: 2, price: 0, tag: "Most loved" }]
  },
  {
    id: "care-3",
    cat: "care",
    name: "[Body care 3]",
    price: 0, oldPrice: 0, size: "[Size] g", images: [],
    short: "[Short description.]",
    bundles: [{ qty: 1, price: 0 }, { qty: 2, price: 0, tag: "Most loved" }]
  },
  {
    id: "pack-1",
    cat: "pack",
    name: "[Pack name 1]",
    price: 0, oldPrice: 0, size: "[What's inside]", images: [],
    short: "[What's in the pack and who it's for.]",
    bundles: [{ qty: 1, price: 0 }]
  },
  {
    id: "pack-2",
    cat: "pack",
    name: "[Pack name 2]",
    price: 0, oldPrice: 0, size: "[What's inside]", images: [],
    short: "[What's in the pack and who it's for.]",
    bundles: [{ qty: 1, price: 0 }]
  }
];

window.CATEGORIES = {
  mist: { label: "Body & Hair Mist", plural: "Body & Hair Mists", title: ["Body &", "hair mists"] },
  care: { label: "Body Care", plural: "Body Care", title: ["Body", "care"] },
  pack: { label: "Pack", plural: "Packs", title: ["Gift", "packs"] }
};
