/* ============================================================
   ENCHANTRESS — shared code (header, footer, cart, order form)
   You normally don't need to edit this file.
   ============================================================ */
(function () {
  const S = window.SITE || {};
  const P = window.PRODUCTS || [];
  const C = window.CATEGORIES || {};
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = (t) => String(t ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const money = (n) => (n > 0 ? n + " dh" : "[Price] dh");
  const byId = (id) => P.find((p) => p.id === id);
  const img = (p, i = 0) => (p && p.images && p.images[i] ? "images/products/" + p.images[i] : "");
  const photo = (p, label = "Product photo", i = 0) =>
    img(p, i) ? `<img src="${esc(img(p, i))}" alt="${esc(p.name)}" loading="lazy">` : `<span>${label}</span>`;

  const ICON = {
    bag: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M5 8h14l-1 12H6z"/><path d="M9 8a3 3 0 0 1 6 0"/></svg>',
    search: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>',
    menu: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
    close: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    lily: '<svg width="28" height="28" viewBox="0 0 40 40" fill="none" stroke="#b0476f" stroke-width="1.5" aria-hidden="true"><path d="M20 34c0-8 0-14 0-20"/><path d="M20 14c-3-6-9-8-13-6 2 5 7 8 13 6z"/><path d="M20 14c3-6 9-8 13-6-2 5-7 8-13 6z"/><path d="M20 14c-2-5 0-10 0-10s2 5 0 10z"/></svg>',
    wa: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M4 20l1.4-4.2A8 8 0 1 1 8.4 18.7z"/><path d="M9 9.5c.3 2.5 2.5 4.8 5.2 5.3l1.3-1.3-2-1-1 .8a4 4 0 0 1-2-2l.8-1-1-2z"/></svg>',
    ig: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/></svg>',
    tt: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5"/><path d="M14 3c.5 2.8 2.3 4.5 5 4.8"/></svg>',
    cash: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#e8b4c4" stroke-width="1.5" aria-hidden="true"><rect x="3" y="6" width="18" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/></svg>',
    truck: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#e8b4c4" stroke-width="1.5" aria-hidden="true"><path d="M3 7h11v9H3zM14 10h4l3 3v3h-7"/><circle cx="7" cy="17.5" r="1.5"/><circle cx="17" cy="17.5" r="1.5"/></svg>',
    heart: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#e8b4c4" stroke-width="1.5" aria-hidden="true"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg>'
  };
  window.ICON = ICON;

  const waLink = (text) => "https://wa.me/" + (S.WHATSAPP || "") + "?text=" + encodeURIComponent(text);

  /* ---------- header & footer ---------- */
  function header() {
    const el = $("#site-header");
    if (!el) return;
    const here = (new URLSearchParams(location.search).get("cat")) || "";
    const link = (cat, label) => `<a href="shop.html?cat=${cat}" class="${here === cat ? "active" : ""}">${label}</a>`;
    el.outerHTML = `
      <div class="promo">Cash on delivery · All over Morocco</div>
      <header class="header">
        <div class="header-in">
          <button class="icon-btn menu-btn" aria-label="Menu" aria-expanded="false" data-menu>${ICON.menu}</button>
          <a href="index.html" class="logo" aria-label="Enchantress home">${ICON.lily}<span>Enchantress</span></a>
          <nav class="nav" aria-label="Main">${link("mist", "Body &amp; Hair Mists")}${link("care", "Body Care")}${link("pack", "Packs")}</nav>
          <div style="display:flex;gap:6px">
            <a class="icon-btn search-btn" href="shop.html" aria-label="Shop all">${ICON.search}</a>
            <button class="icon-btn" aria-label="Bag" data-open-cart>${ICON.bag}<span class="badge" data-count></span></button>
          </div>
        </div>
        <nav class="mobile-menu" aria-label="Menu" data-mobile-menu>
          <a href="shop.html">Shop all</a>${link("mist", "Body &amp; Hair Mists")}${link("care", "Body Care")}${link("pack", "Packs")}
          <a href="${waLink("Hello Enchantress!")}" target="_blank" rel="noopener">WhatsApp us</a>
        </nav>
      </header>`;
    const btn = $("[data-menu]"), menu = $("[data-mobile-menu]");
    btn.addEventListener("click", () => { const o = menu.classList.toggle("open"); btn.setAttribute("aria-expanded", o); });
  }

  function footer() {
    const el = $("#site-footer");
    if (!el) return;
    const yr = new Date().getFullYear();
    el.outerHTML = `
      <footer class="footer">
        <div class="trust"><div>${ICON.cash}Pay on delivery</div><div>${ICON.truck}Delivery all over Morocco</div><div>${ICON.heart}Crafted with care</div></div>
        <img class="deco lily" src="images/flower-lily-red.webp" alt="">
        <div class="foot-main">
          <div class="foot-brand">
            <span class="logo-t">Enchantress</span>
            <p class="tagline">The art of seduction.</p>
            <div class="socials">
              ${S.INSTAGRAM ? `<a href="${esc(S.INSTAGRAM)}" target="_blank" rel="noopener" aria-label="Instagram">${ICON.ig}</a>` : ""}
              ${S.TIKTOK ? `<a href="${esc(S.TIKTOK)}" target="_blank" rel="noopener" aria-label="TikTok">${ICON.tt}</a>` : ""}
              <a href="${waLink("Hello Enchantress!")}" target="_blank" rel="noopener" aria-label="WhatsApp">${ICON.wa}</a>
            </div>
          </div>
          <div class="foot-cols">
            <div><h4>Shop</h4><a href="shop.html?cat=mist">Body &amp; Hair Mists</a><a href="shop.html?cat=care">Body Care</a><a href="shop.html?cat=pack">Packs</a></div>
            <div><h4>Help</h4><a href="info.html#delivery">Delivery</a><a href="info.html#returns">Returns</a><a href="info.html#faq">FAQ</a><a href="info.html#contact">Contact us</a></div>
            <div><h4>Order</h4><a href="${waLink("Hello Enchantress!")}" target="_blank" rel="noopener">WhatsApp</a><a href="mailto:${esc(S.EMAIL)}">${esc(S.EMAIL)}</a><span style="color:#d9b8c3">Pay cash on delivery</span></div>
          </div>
        </div>
        <div class="foot-bottom"><span>© ${yr} Enchantress. All rights reserved.</span><span>Made in Morocco</span></div>
      </footer>`;
  }

  /* ---------- product cards ---------- */
  function card(p, i = 0) {
    const cat = C[p.cat] ? C[p.cat].label : "";
    return `<article class="card" style="--i:${i}">
      ${p.bestSeller ? '<span class="tag">Best seller</span>' : ""}
      <a class="ph" href="product.html?id=${esc(p.id)}" aria-label="${esc(p.name)}">${photo(p)}</a>
      <p class="cat">${esc(cat)}</p>
      <h3><a href="product.html?id=${esc(p.id)}">${esc(p.name)}</a></h3>
      <p class="price">${money(p.price)}${p.oldPrice > 0 ? `<s>${p.oldPrice} dh</s>` : ""}</p>
      <button class="btn" data-add="${esc(p.id)}">Add to bag</button>
    </article>`;
  }
  window.renderGrid = function (el, list) { el.innerHTML = list.map((p, i) => card(p, i)).join(""); };

  /* ---------- cart (saved in the browser) ---------- */
  const KEY = "ench_cart";
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return []; } };
  const save = (c) => { try { localStorage.setItem(KEY, JSON.stringify(c)); } catch (e) {} };
  let cart = load().filter((i) => byId(i.id));

  function add(id, qty = 1) {
    const it = cart.find((i) => i.id === id);
    if (it) it.qty += qty; else cart.push({ id, qty });
    save(cart); paint(); openCart();
  }
  function setQty(id, d) {
    const it = cart.find((i) => i.id === id);
    if (!it) return;
    it.qty = Math.max(1, it.qty + d); save(cart); paint();
  }
  function remove(id) { cart = cart.filter((i) => i.id !== id); save(cart); paint(); }
  const cartLines = () => cart.map((i) => { const p = byId(i.id); return { id: i.id, name: p.name, qty: i.qty, price: (p.price || 0) * i.qty, p }; });
  const sum = (lines) => lines.reduce((a, l) => a + (l.price || 0), 0);
  const count = () => cart.reduce((a, i) => a + i.qty, 0);

  function shell() {
    document.body.insertAdjacentHTML("beforeend", `
      <div class="overlay" data-overlay></div>
      <aside class="drawer" aria-label="Your bag" data-drawer aria-hidden="true">
        <div class="drawer-head"><h2>Your bag <small data-count-text></small></h2><button class="icon-btn" aria-label="Close bag" data-close>${ICON.close}</button></div>
        <div class="drawer-note">You get <b style="color:var(--wine);font-weight:500">free delivery</b> and pay cash when it arrives</div>
        <div class="drawer-items" data-items></div>
        <div class="drawer-foot">
          <div class="row"><span>Delivery</span><span class="free">${esc(S.DELIVERY_TEXT || "Free")}</span></div>
          <div class="row total"><span>Total</span><span data-total></span></div>
          <button class="btn btn-fill btn-lg" data-checkout>Checkout · pay on delivery</button>
          <a class="btn btn-wa" data-wa-cart target="_blank" rel="noopener">${ICON.wa}Order on WhatsApp</a>
          <button class="link-btn" style="align-self:center" data-close>Continue shopping</button>
        </div>
      </aside>
      <form class="sheet" data-sheet novalidate aria-label="Complete your order">
        <div class="sheet-head"><h2>Complete your order</h2><button type="button" class="icon-btn" aria-label="Close" data-close>${ICON.close}</button></div>
        <div class="summary" data-summary></div>
        <label class="field" data-f="name">Full name<input name="name" autocomplete="name" placeholder="Your name"><span class="err">Please write your name</span></label>
        <label class="field" data-f="phone">Phone number<input name="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="06 XX XX XX XX"><span class="err">Please write a valid Moroccan number</span></label>
        <label class="field" data-f="city">City<input name="city" autocomplete="address-level2" placeholder="Your city"><span class="err">Please write your city</span></label>
        <label class="field" data-f="address">Address<input name="address" autocomplete="street-address" placeholder="Street, building, neighbourhood"><span class="err">Please write your address</span></label>
        <label class="hp" aria-hidden="true">Website<input name="website" tabindex="-1" autocomplete="off"></label>
        <button class="btn btn-fill btn-lg" type="submit" data-submit>Confirm order</button>
        <p class="fine">You pay cash when you receive it. No account needed.</p>
      </form>`);
    $("[data-overlay]").addEventListener("click", closeAll);
    $$("[data-close]").forEach((b) => b.addEventListener("click", closeAll));
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeAll(); });
    $("[data-checkout]").addEventListener("click", () => { if (cart.length) openOrder(cartLines(), "cart"); });
    $("[data-sheet]").addEventListener("submit", submit);
    document.addEventListener("click", (e) => {
      const a = e.target.closest("[data-add]");
      if (a) { e.preventDefault(); add(a.dataset.add, 1); }
      const o = e.target.closest("[data-open-cart]");
      if (o) { e.preventDefault(); openCart(); }
    });
  }

  function paint() {
    const n = count();
    $$("[data-count]").forEach((b) => { b.textContent = n; b.classList.toggle("on", n > 0); });
    const t = $("[data-count-text]"); if (t) t.textContent = "(" + n + ")";
    const box = $("[data-items]"); if (!box) return;
    const lines = cartLines();
    box.innerHTML = lines.length ? lines.map((l) => `
      <div class="ci">
        <div class="ciph">${img(l.p) ? `<img src="${esc(img(l.p))}" alt="">` : ""}</div>
        <div class="ci-body">
          <span class="cat">${esc(C[l.p.cat] ? C[l.p.cat].label : "")}</span>
          <span class="nm">${esc(l.name)}</span>
          <span class="pr">${money(l.price)}</span>
          <div class="ci-row">
            <div class="qty"><button aria-label="Less" data-q="${esc(l.id)}" data-d="-1">−</button><span>${l.qty}</span><button aria-label="More" data-q="${esc(l.id)}" data-d="1">+</button></div>
            <button class="link-btn" data-rm="${esc(l.id)}">Remove</button>
          </div>
        </div>
      </div>`).join("") : '<p class="empty">Your bag is empty.</p>';
    $$("[data-q]", box).forEach((b) => b.addEventListener("click", () => setQty(b.dataset.q, +b.dataset.d)));
    $$("[data-rm]", box).forEach((b) => b.addEventListener("click", () => remove(b.dataset.rm)));
    $("[data-total]").textContent = money(sum(lines));
    $("[data-wa-cart]").href = waLink("Hello! I'd like to order:\n" + lines.map((l) => `${l.qty} x ${l.name}`).join("\n"));
    $("[data-checkout]").disabled = !lines.length;
  }

  function openCart() { closeAll(); $("[data-overlay]").classList.add("on"); const d = $("[data-drawer]"); d.classList.add("on"); d.setAttribute("aria-hidden", "false"); }
  function closeAll() {
    $$("[data-overlay],[data-drawer],[data-sheet]").forEach((x) => x.classList.remove("on"));
    const d = $("[data-drawer]"); if (d) d.setAttribute("aria-hidden", "true");
  }

  /* ---------- order form ---------- */
  let pending = null;
  function openOrder(lines, source) {
    pending = { lines, source: source || document.body.dataset.source || "website" };
    const total = sum(lines);
    $("[data-summary]").innerHTML =
      lines.map((l) => `<div class="row"><span>${l.qty} × ${esc(l.name)}</span><span>${money(l.price)}</span></div>`).join("") +
      `<div class="row"><span>Delivery</span><span class="free">${esc(S.DELIVERY_TEXT || "Free")}</span></div>
       <div class="row total"><span>Total</span><span>${money(total)}</span></div>`;
    $("[data-submit]").textContent = "Confirm order · " + money(total);
    closeAll();
    $("[data-overlay]").classList.add("on");
    $("[data-sheet]").classList.add("on");
    setTimeout(() => { const i = $("[data-sheet] input[name=name]"); if (i) i.focus(); }, 250);
  }
  window.openOrder = openOrder;

  const phoneOk = (v) => /^(?:\+?212|0)[5-7]\d{8}$/.test(v.replace(/[\s.-]/g, ""));

  async function submit(e) {
    e.preventDefault();
    const f = e.target, data = Object.fromEntries(new FormData(f));
    let ok = true;
    ["name", "city", "address"].forEach((k) => { const bad = !String(data[k] || "").trim(); $(`[data-f=${k}]`).classList.toggle("bad", bad); if (bad) ok = false; });
    const pb = !phoneOk(String(data.phone || "")); $("[data-f=phone]").classList.toggle("bad", pb); if (pb) ok = false;
    if (!ok || !pending) return;
    if (data.website) return; // spam bot

    const btn = $("[data-submit]"); btn.disabled = true; btn.textContent = "Sending…";
    const order = {
      orderId: "EN-" + Date.now().toString(36).toUpperCase().slice(-6),
      name: data.name.trim(), phone: data.phone.trim(), city: data.city.trim(), address: data.address.trim(),
      items: pending.lines.map((l) => ({ id: l.id, name: l.name, qty: l.qty, price: l.price })),
      total: sum(pending.lines), source: pending.source, page: location.pathname
    };
    try {
      if (S.ORDER_ENDPOINT) {
        await fetch(S.ORDER_ENDPOINT, { method: "POST", mode: "no-cors", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(order) });
      } else {
        console.warn("ORDER_ENDPOINT is empty in js/config.js: this order was not saved.", order);
      }
      sessionStorage.setItem("ench_last_order", JSON.stringify(order));
      if (pending.source === "cart") { cart = []; save(cart); }
      location.href = "confirm.html";
    } catch (err) {
      btn.disabled = false; btn.textContent = "Try again";
      alert("Sorry, the order could not be sent. Please try again or order on WhatsApp.");
    }
  }

  /* ---------- scroll reveal: sections fade up as they come into view ---------- */
  const REVEAL = ".sec-head:not(.shop-head), .arch-photo, .story-copy, .gift-copy, .love .h2, .love-grid, .section .h2.center, .reviews, .eyes, .ritual-band p, .info-page section, [data-reveal]";
  function reveal() {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const els = $$(REVEAL), grids = $$(".grid");
    els.forEach((e) => e.classList.add("reveal"));
    grids.forEach((g) => g.classList.add("reveal-grid"));
    $$(".story-copy, .love-grid").forEach((e) => e.style.setProperty("--d", ".15s"));
    const all = els.concat(grids);
    if (!("IntersectionObserver" in window)) { all.forEach((e) => e.classList.add("in")); return; }
    const io = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
    }), { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    all.forEach((e) => io.observe(e));
  }

  /* ---------- start ---------- */
  window.ENCH = { byId, money, img, photo, esc, waLink, add, openCart, C };
  // header & footer are built right away so the page-to-page fade sees them on the first frame
  header(); footer();
  document.addEventListener("DOMContentLoaded", () => { shell(); paint(); reveal(); });
})();
