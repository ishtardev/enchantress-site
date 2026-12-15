/* ============================================================
   ENCHANTRESS — shared code (header, footer, cart, order form)
   You normally don't need to edit this file.
   Texts are in js/i18n.js (French and English).
   ============================================================ */
(function () {
  const S = window.SITE || {};
  const P = window.PRODUCTS || [];
  const C = window.CATEGORIES || {};
  const LANG = window.LANG || "en";
  const t = window.t || ((k) => k);
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = (x) => String(x ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const money = (n) => (n > 0 ? n + " dh" : t("price.ph"));
  const byId = (id) => P.find((p) => p.id === id);
  // a product's text in the current language (French from "fr: {...}" in products.js, else English)
  const tr = (p, k) => (p && LANG === "fr" && p.fr && p.fr[k] != null && p.fr[k] !== "" ? p.fr[k] : p ? p[k] : "");
  const cinfo = (k) => { const c = C[k] || { label: "", plural: "", title: ["", ""] }; return LANG === "fr" && c.fr ? Object.assign({}, c, c.fr) : c; };
  const delivery = () => (LANG === "fr" && S.DELIVERY_TEXT_FR) || S.DELIVERY_TEXT || t("free");
  const img = (p, i = 0) => (p && p.images && p.images[i] ? "images/products/" + p.images[i] : "");
  const photo = (p, label = t("photo.product"), i = 0) =>
    img(p, i) ? `<img src="${esc(img(p, i))}" alt="${esc(tr(p, "name"))}" loading="lazy">` : `<span>${label}</span>`;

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
    const link = (cat) => `<a href="shop.html?cat=${cat}" class="${here === cat ? "active" : ""}">${esc(cinfo(cat).plural)}</a>`;
    el.outerHTML = `
      <div class="promo">${t("promo")}</div>
      <header class="header">
        <div class="header-in">
          <button class="icon-btn menu-btn" aria-label="${t("aria.menu")}" aria-expanded="false" data-menu>${ICON.menu}</button>
          <a href="index.html" class="logo" aria-label="${t("aria.home")}">${ICON.lily}<span>Enchantress</span></a>
          <nav class="nav" aria-label="Main">${link("mist")}${link("care")}${link("pack")}</nav>
          <div class="head-right">
            ${window.langSwitch ? window.langSwitch() : ""}
            <a class="icon-btn search-btn" href="shop.html" aria-label="${t("aria.search")}">${ICON.search}</a>
            <button class="icon-btn" aria-label="${t("aria.bag")}" data-open-cart>${ICON.bag}<span class="badge" data-count></span></button>
          </div>
        </div>
        <nav class="mobile-menu" aria-label="${t("aria.menu")}" data-mobile-menu>
          <a href="shop.html">${t("nav.all")}</a>${link("mist")}${link("care")}${link("pack")}
          <a href="${waLink(t("wa.hello"))}" target="_blank" rel="noopener">${t("nav.wa")}</a>
        </nav>
      </header>`;
    const btn = $("[data-menu]"), menu = $("[data-mobile-menu]");
    btn.addEventListener("click", () => { const o = menu.classList.toggle("open"); btn.setAttribute("aria-expanded", o); });
  }

  function footer() {
    const el = $("#site-footer");
    if (!el) return;
    const yr = new Date().getFullYear();
    const hello = waLink(t("wa.hello"));
    el.outerHTML = `
      <footer class="footer">
        <div class="trust"><div>${ICON.cash}${t("trust.cod")}</div><div>${ICON.truck}${t("trust.delivery")}</div><div>${ICON.heart}${t("trust.care")}</div></div>
        <img class="deco lily" src="images/flower-lily-red.webp" alt="">
        <div class="foot-main">
          <div class="foot-brand">
            <span class="logo-t">Enchantress</span>
            <p class="tagline">${t("foot.tagline")}</p>
            <div class="socials">
              ${S.INSTAGRAM ? `<a href="${esc(S.INSTAGRAM)}" target="_blank" rel="noopener" aria-label="Instagram">${ICON.ig}</a>` : ""}
              ${S.TIKTOK ? `<a href="${esc(S.TIKTOK)}" target="_blank" rel="noopener" aria-label="TikTok">${ICON.tt}</a>` : ""}
              <a href="${hello}" target="_blank" rel="noopener" aria-label="WhatsApp">${ICON.wa}</a>
            </div>
          </div>
          <div class="foot-cols">
            <div><h4>${t("foot.shop")}</h4><a href="shop.html?cat=mist">${esc(cinfo("mist").plural)}</a><a href="shop.html?cat=care">${esc(cinfo("care").plural)}</a><a href="shop.html?cat=pack">${esc(cinfo("pack").plural)}</a></div>
            <div><h4>${t("foot.help")}</h4><a href="info.html#delivery">${t("foot.delivery")}</a><a href="info.html#returns">${t("foot.returns")}</a><a href="info.html#faq">${t("foot.faq")}</a><a href="info.html#contact">${t("foot.contact")}</a></div>
            <div><h4>${t("foot.order")}</h4><a href="${hello}" target="_blank" rel="noopener">WhatsApp</a><a href="mailto:${esc(S.EMAIL)}">${esc(S.EMAIL)}</a><span style="color:#d9b8c3">${t("foot.cash")}</span></div>
          </div>
        </div>
        <div class="foot-bottom"><span>© ${yr} Enchantress. ${t("foot.rights")}</span><span>${t("foot.made")}</span></div>
      </footer>`;
  }

  /* ---------- product cards ---------- */
  function card(p, i = 0) {
    return `<article class="card" style="--i:${i}">
      ${p.bestSeller ? `<span class="tag">${t("card.best")}</span>` : ""}
      <a class="ph" href="product.html?id=${esc(p.id)}" aria-label="${esc(tr(p, "name"))}">${photo(p)}</a>
      <p class="cat">${esc(cinfo(p.cat).label)}</p>
      <h3><a href="product.html?id=${esc(p.id)}">${esc(tr(p, "name"))}</a></h3>
      <p class="scent">${esc(tr(p, "scent") || "")}</p>
      <p class="price">${money(p.price)}${p.oldPrice > 0 ? `<s>${p.oldPrice} dh</s>` : ""}</p>
      <button class="btn" data-add="${esc(p.id)}">${t("card.add")}</button>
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
  const cartLines = () => cart.map((i) => { const p = byId(i.id); return { id: i.id, name: tr(p, "name"), qty: i.qty, price: (p.price || 0) * i.qty, p }; });
  const sum = (lines) => lines.reduce((a, l) => a + (l.price || 0), 0);
  const count = () => cart.reduce((a, i) => a + i.qty, 0);

  function shell() {
    document.body.insertAdjacentHTML("beforeend", `
      <div class="overlay" data-overlay></div>
      <aside class="drawer" aria-label="${t("cart.title")}" data-drawer aria-hidden="true">
        <div class="drawer-head"><h2>${t("cart.title")} <small data-count-text></small></h2><button class="icon-btn" aria-label="${t("aria.closeBag")}" data-close>${ICON.close}</button></div>
        <div class="drawer-note">${t("cart.note")}</div>
        <div class="drawer-items" data-items></div>
        <div class="drawer-foot">
          <div class="row"><span>${t("cart.delivery")}</span><span class="free">${esc(delivery())}</span></div>
          <div class="row total"><span>${t("cart.total")}</span><span data-total></span></div>
          <button class="btn btn-fill btn-lg" data-checkout>${t("cart.checkout")}</button>
          <a class="btn btn-wa" data-wa-cart target="_blank" rel="noopener">${ICON.wa}${t("wa.order")}</a>
          <button class="link-btn" style="align-self:center" data-close>${t("cart.continue")}</button>
        </div>
      </aside>
      <form class="sheet" data-sheet novalidate aria-label="${t("form.title")}">
        <div class="sheet-head"><h2>${t("form.title")}</h2><button type="button" class="icon-btn" aria-label="${t("aria.close")}" data-close>${ICON.close}</button></div>
        <div class="summary" data-summary></div>
        <label class="field" data-f="name">${t("form.name")}<input name="name" autocomplete="name" placeholder="${t("form.namePh")}"><span class="err">${t("form.nameErr")}</span></label>
        <label class="field" data-f="phone">${t("form.phone")}<input name="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="06 XX XX XX XX"><span class="err">${t("form.phoneErr")}</span></label>
        <label class="field" data-f="city">${t("form.city")}<input name="city" autocomplete="address-level2" placeholder="${t("form.cityPh")}"><span class="err">${t("form.cityErr")}</span></label>
        <label class="field" data-f="address">${t("form.address")}<input name="address" autocomplete="street-address" placeholder="${t("form.addressPh")}"><span class="err">${t("form.addressErr")}</span></label>
        <label class="hp" aria-hidden="true">Website<input name="website" tabindex="-1" autocomplete="off"></label>
        <button class="btn btn-fill btn-lg" type="submit" data-submit>${t("form.confirm")}</button>
        <p class="fine">${t("form.fine")}</p>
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
    const ct = $("[data-count-text]"); if (ct) ct.textContent = "(" + n + ")";
    const box = $("[data-items]"); if (!box) return;
    const lines = cartLines();
    box.innerHTML = lines.length ? lines.map((l) => `
      <div class="ci">
        <div class="ciph">${img(l.p) ? `<img src="${esc(img(l.p))}" alt="">` : ""}</div>
        <div class="ci-body">
          <span class="cat">${esc(cinfo(l.p.cat).label)}</span>
          <span class="nm">${esc(l.name)}</span>
          <span class="pr">${money(l.price)}</span>
          <div class="ci-row">
            <div class="qty"><button aria-label="${t("aria.less")}" data-q="${esc(l.id)}" data-d="-1">−</button><span>${l.qty}</span><button aria-label="${t("aria.more")}" data-q="${esc(l.id)}" data-d="1">+</button></div>
            <button class="link-btn" data-rm="${esc(l.id)}">${t("cart.remove")}</button>
          </div>
        </div>
      </div>`).join("") : `<p class="empty">${t("cart.empty")}</p>`;
    $$("[data-q]", box).forEach((b) => b.addEventListener("click", () => setQty(b.dataset.q, +b.dataset.d)));
    $$("[data-rm]", box).forEach((b) => b.addEventListener("click", () => remove(b.dataset.rm)));
    $("[data-total]").textContent = money(sum(lines));
    $("[data-wa-cart]").href = waLink(t("wa.cart") + "\n" + lines.map((l) => `${l.qty} x ${l.name}`).join("\n"));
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
      `<div class="row"><span>${t("cart.delivery")}</span><span class="free">${esc(delivery())}</span></div>
       <div class="row total"><span>${t("cart.total")}</span><span>${money(total)}</span></div>`;
    $("[data-submit]").textContent = t("form.confirm") + " · " + money(total);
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

    const btn = $("[data-submit]"); btn.disabled = true; btn.textContent = t("form.sending");
    const order = {
      orderId: "EN-" + Date.now().toString(36).toUpperCase().slice(-6),
      name: data.name.trim(), phone: data.phone.trim(), city: data.city.trim(), address: data.address.trim(),
      // your Google Sheet always gets the English product name, whatever language the customer uses
      items: pending.lines.map((l) => ({ id: l.id, name: (byId(l.id) || {}).name || l.name, qty: l.qty, price: l.price })),
      total: sum(pending.lines), source: pending.source, page: location.pathname, lang: LANG
    };
    try {
      if (S.ORDER_ENDPOINT) {
        await fetch(S.ORDER_ENDPOINT, { method: "POST", mode: "no-cors", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(order) });
      } else {
        console.warn("ORDER_ENDPOINT is empty in js/config.js: this order was not saved.", order);
      }
      // the thank-you page shows the names in the customer's language
      sessionStorage.setItem("ench_last_order", JSON.stringify(Object.assign({}, order, { items: pending.lines.map((l) => ({ name: l.name, qty: l.qty, price: l.price })) })));
      if (pending.source === "cart") { cart = []; save(cart); }
      location.href = "confirm.html";
    } catch (err) {
      btn.disabled = false; btn.textContent = t("form.try");
      alert(t("form.error"));
    }
  }

  /* ---------- scroll reveal: sections fade up as they come into view ---------- */
  const REVEAL = ".sec-head:not(.shop-head), .arch-photo, .story-copy, .gift-copy, .love .h2, .love-grid, .section .h2.center, .reviews, .eyes, .ritual-band p, .quote-bar p,.info-page section, [data-reveal]";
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
  window.ENCH = { byId, money, img, photo, esc, waLink, add, openCart, C, tr, cinfo, delivery };
  // header & footer are built right away so the page-to-page fade sees them on the first frame
  header(); footer();
  document.addEventListener("DOMContentLoaded", () => { shell(); paint(); reveal(); });
})();
