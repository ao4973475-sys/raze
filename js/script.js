/* ============ CONFIG ============ */
const WHATSAPP_NUMBER = "201000000000"; // غيّر الرقم ده برقمك (بكود الدولة بدون +)
const U = (id, w = 800) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

/* ============ PRODUCTS ============ */
const PRODUCTS = [
  { id: 1, cat: "tshirts", en: "Essential Oversized Tee", ar: "تيشيرت أوفر سايز", price: 349, old: 449, img: U("1521572163474-6864f9cf17ab"), colors: ["#ffffff", "#111111", "#c6ff3d"], sizes: ["S", "M", "L", "XL"], badge: "-22%",
    d_en: "Heavyweight 240gsm cotton with a relaxed street fit.", d_ar: "قطن ثقيل 240 جرام بقصة واسعة ستريت." },
  { id: 2, cat: "tshirts", en: "Graphic Black Tee", ar: "تيشيرت أسود مطبوع", price: 399, img: U("1583743814966-8936f5b7be1a"), colors: ["#111111", "#444444"], sizes: ["S", "M", "L", "XL"],
    d_en: "Soft jersey with a bold back print.", d_ar: "قماش ناعم مع طبعة جريئة على الضهر." },
  { id: 3, cat: "tshirts", en: "Classic Crew Tee", ar: "تيشيرت كلاسيك", price: 299, img: U("1576566588028-4147f3842f27"), colors: ["#ffffff", "#8b5cf6", "#111111"], sizes: ["S", "M", "L"], badge: "NEW",
    d_en: "Everyday crew neck, breathable and clean.", d_ar: "تيشيرت يومي مريح ومتنفس." },
  { id: 4, cat: "hoodies", en: "Midnight Hoodie", ar: "هودي ميدنايت", price: 899, old: 1100, img: U("1556905055-8f358a7a47b2"), colors: ["#111111", "#2b2b3a"], sizes: ["M", "L", "XL"], badge: "HOT",
    d_en: "Fleece-lined hoodie with a double-layer hood.", d_ar: "هودي بطانة فليس وكاب دبل." },
  { id: 5, cat: "hoodies", en: "Violet Zip Hoodie", ar: "هودي زيبر بنفسجي", price: 949, img: U("1620799140408-edc6dcb6d633"), colors: ["#8b5cf6", "#111111"], sizes: ["S", "M", "L", "XL"],
    d_en: "Full-zip hoodie with premium metal zipper.", d_ar: "هودي بسوستة كاملة ومعدن فاخر." },
  { id: 6, cat: "hoodies", en: "Cloud Grey Hoodie", ar: "هودي رمادي كلاود", price: 849, img: U("1578932750294-f5075e85f44a"), colors: ["#9ca3af", "#ffffff"], sizes: ["M", "L", "XL"],
    d_en: "Ultra-soft brushed interior for cold days.", d_ar: "داخل مبطن ناعم للأيام الباردة." },
  { id: 7, cat: "pants", en: "Wide Leg Denim", ar: "جينز واسع", price: 799, old: 950, img: U("1542272604-787c3835535d"), colors: ["#1e3a5f", "#111111"], sizes: ["30", "32", "34", "36"], badge: "-16%",
    d_en: "Washed denim with a wide street silhouette.", d_ar: "جينز مغسول بقصة واسعة ستريت." },
  { id: 8, cat: "pants", en: "Cargo Utility Pants", ar: "بنطلون كارجو", price: 749, img: U("1624378439575-d8705ad7ae80"), colors: ["#4b5320", "#111111"], sizes: ["30", "32", "34"],
    d_en: "Multi-pocket cargo with adjustable hem.", d_ar: "كارجو بجيوب كتيرة وأسفل قابل للتعديل." },
  { id: 9, cat: "shoes", en: "Neon Runner Sneakers", ar: "سنيكرز نيون رانر", price: 1499, old: 1799, img: U("1542291026-7eec264c27ff"), colors: ["#ef4444", "#111111"], sizes: ["40", "41", "42", "43", "44"], badge: "HOT",
    d_en: "Lightweight cushioning built for the city.", d_ar: "نعل خفيف ومريح مناسب للمدينة." },
  { id: 10, cat: "shoes", en: "Street Classic Kicks", ar: "كوتشي ستريت كلاسيك", price: 1299, img: U("1552374196-1ab2a1c593e8"), colors: ["#ffffff", "#111111"], sizes: ["39", "40", "41", "42", "43"],
    d_en: "Clean low-top silhouette, goes with everything.", d_ar: "شكل لو-توب نضيف بيمشي مع أي لبس." },
  { id: 11, cat: "acc", en: "Snapback Cap", ar: "كاب سناب باك", price: 249, img: U("1588850561407-ed78c282e89b"), colors: ["#111111", "#c6ff3d"], sizes: ["One"], badge: "NEW",
    d_en: "Adjustable snapback with embroidered logo.", d_ar: "كاب قابل للتعديل بشعار مطرز." },
  { id: 12, cat: "acc", en: "Urban Backpack", ar: "شنطة ضهر أوربان", price: 699, old: 850, img: U("1553062407-98eeb64c6a62"), colors: ["#111111", "#374151"], sizes: ["One"], badge: "-18%",
    d_en: "Water-resistant, laptop sleeve included.", d_ar: "مقاومة للماء وفيها مكان للابتوب." },
];

const CATS = { all: ["الكل", "All"], tshirts: ["تيشيرتات", "T-Shirts"], hoodies: ["هوديز", "Hoodies"], pants: ["بناطيل", "Pants"], shoes: ["أحذية", "Shoes"], acc: ["إكسسوارات", "Accessories"] };
const COLOR_NAMES = {};

/* ============ i18n ============ */
const I18N = {
  ar: { nav_home: "الرئيسية", nav_shop: "المتجر", nav_look: "لوك بوك", nav_contact: "تواصل", hero_eyebrow: "كولكشن شتاء 2026", hero_l1: "اِلبس", hero_l2: "شخصيتك",
    hero_sub: "ستريت وير للشباب بتصميمات جريئة وجودة تستاهل.", hero_cta: "تسوق الآن", hero_cta2: "شوف اللوك بوك",
    st1: "عميل سعيد", st2: "تصميم حصري", st3: "محافظة نوصل لها", st4: "أيام وتوصلك",
    shop_title: "المتجر", shop_sub: "اختار اللي يعجبك وضيفه للسلة.", s_def: "الترتيب الافتراضي", s_low: "السعر: الأقل", s_high: "السعر: الأعلى", empty: "مفيش منتجات مطابقة.",
    look_title: "لوك بوك", look_sub: "الشارع هو المنصة.",
    f1t: "شحن سريع", f1d: "توصيل لحد باب البيت.", f2t: "استبدال سهل", f2d: "استبدال خلال 14 يوم.", f3t: "دفع عند الاستلام", f3d: "ادفع براحتك لما تستلم.", f4t: "جودة مضمونة", f4d: "خامات مختارة بعناية.",
    c_title: "خليك على تواصل", c_sub: "اشترك واحصل على خصم 10% على أول طلب.", c_btn: "اشترك", rights: "جميع الحقوق محفوظة.",
    color: "اللون", size: "المقاس", add: "أضف للسلة", cart_title: "سلة التسوق", total: "الإجمالي", checkout: "إتمام الطلب عبر واتساب",
    cur: "ج.م", quick: "عرض سريع", added: "تمت الإضافة للسلة ✓", removed: "تم الحذف", cart_empty: "السلة فاضية 🛒", subbed: "شكراً لاشتراكك! 🎉",
    pick_size: "اختار المقاس الأول", wl_add: "اتضاف للمفضلة ♥", wl_rm: "اتشال من المفضلة", wl_title: "المفضلة", order: "طلب جديد من متجر RAZE", ph: { c_ph: "بريدك الإلكتروني", search_ph: "ابحث عن منتج..." },
    marq: ["ستريت وير", "كولكشن 2026", "شحن لكل مصر", "خصم 10%", "جودة عالية"] },
  en: { nav_home: "Home", nav_shop: "Shop", nav_look: "Lookbook", nav_contact: "Contact", hero_eyebrow: "Winter Collection 2026", hero_l1: "WEAR YOUR", hero_l2: "ATTITUDE",
    hero_sub: "Bold streetwear for the new generation. Built to be seen.", hero_cta: "Shop Now", hero_cta2: "View Lookbook",
    st1: "Happy customers", st2: "Exclusive designs", st3: "Governorates covered", st4: "Days delivery",
    shop_title: "Shop", shop_sub: "Pick your style and add it to the cart.", s_def: "Default sorting", s_low: "Price: Low to High", s_high: "Price: High to Low", empty: "No matching products.",
    look_title: "Lookbook", look_sub: "The street is the runway.",
    f1t: "Fast Shipping", f1d: "Delivered to your door.", f2t: "Easy Exchange", f2d: "14-day exchange policy.", f3t: "Cash on Delivery", f3d: "Pay when you receive.", f4t: "Premium Quality", f4d: "Carefully selected fabrics.",
    c_title: "Stay in the loop", c_sub: "Subscribe and get 10% off your first order.", c_btn: "Subscribe", rights: "All rights reserved.",
    color: "Color", size: "Size", add: "Add to cart", cart_title: "Shopping Cart", total: "Total", checkout: "Checkout via WhatsApp",
    cur: "EGP", quick: "Quick view", added: "Added to cart ✓", removed: "Removed", cart_empty: "Your cart is empty 🛒", subbed: "Thanks for subscribing! 🎉",
    pick_size: "Please pick a size first", wl_add: "Added to wishlist ♥", wl_rm: "Removed from wishlist", wl_title: "Wishlist", order: "New order from RAZE store", ph: { c_ph: "Your email address", search_ph: "Search products..." },
    marq: ["STREETWEAR", "COLLECTION 2026", "NATIONWIDE SHIPPING", "10% OFF", "PREMIUM QUALITY"] },
};

/* ============ STATE ============ */
const $ = (s, p = document) => p.querySelector(s);
const $$ = (s, p = document) => [...p.querySelectorAll(s)];
const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} },
};
const state = {
  lang: store.get("raze_lang", "ar"),
  theme: store.get("raze_theme", "dark"),
  cart: store.get("raze_cart", []),
  wish: store.get("raze_wish", []),
  cat: "all", sort: "def", q: "", modal: null, mColor: null, mSize: null,
};
const t = (k) => I18N[state.lang][k];
const money = (n) => `${n.toLocaleString(state.lang === "ar" ? "ar-EG" : "en-US")} ${t("cur")}`;
const pName = (p) => (state.lang === "ar" ? p.ar : p.en);

/* ============ IMAGES w/ fallback ============ */
const FALLBACK = "data:image/svg+xml;utf8," + encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 500'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='#1b1b26'/><stop offset='1' stop-color='#3b2a6b'/></linearGradient></defs><rect width='400' height='500' fill='url(#g)'/><polygon points='215,170 160,260 200,260 185,330 245,240 205,240' fill='#c6ff3d'/></svg>`);
function loadImg(img, src) {
  const list = [].concat(src); let i = 0;
  img.onload = () => img.classList.add("loaded");
  img.onerror = () => {
    i++;
    if (i < list.length) img.src = list[i];
    else { img.onerror = null; img.src = FALLBACK; img.classList.add("loaded"); }
  };
  img.src = list[0];
}
/* local photo first (images/product-ID.jpg), then the online one, then a placeholder */
const cand = (id, w) => {
  const p = PRODUCTS.find((x) => x.id === id);
  return [`images/product-${id}.jpg`, w ? U(p.img.split("photo-")[1].split("?")[0], w) : p.img];
};

/* ============ RENDER ============ */
function applyLang() {
  const L = state.lang;
  document.documentElement.lang = L;
  document.documentElement.dir = L === "ar" ? "rtl" : "ltr";
  $("#langBtn").textContent = L === "ar" ? "EN" : "ع";
  $$("[data-i18n]").forEach((el) => { const v = I18N[L][el.dataset.i18n]; if (v) el.textContent = v; });
  $$("[data-i18n-ph]").forEach((el) => (el.placeholder = I18N[L].ph[el.dataset.i18nPh]));
  $("#wishBtn").title = t("wl_title");
  buildMarquee(); buildFilters(); renderGrid(); renderCart();
  if (state.modal) openModal(state.modal, true);
  $("#checkout").textContent = t("checkout");
}
function applyTheme() {
  document.documentElement.dataset.theme = state.theme;
  $("#themeBtn").textContent = state.theme === "dark" ? "🌙" : "☀️";
}
function buildMarquee() {
  const items = I18N[state.lang].marq;
  const html = items.map((x) => `<span>${x}</span>`).join("");
  $("#marquee").innerHTML = html + html + html + html;
}
function buildFilters() {
  const i = state.lang === "ar" ? 0 : 1;
  $("#filters").innerHTML = Object.entries(CATS).map(([k, v]) =>
    `<button class="chip ${state.cat === k ? "active" : ""}" data-cat="${k}">${v[i]}</button>`).join("");
}
function renderGrid() {
  let list = PRODUCTS.filter((p) => (state.cat === "all" || p.cat === state.cat) &&
    (!state.q || (p.en + p.ar).toLowerCase().includes(state.q.toLowerCase())));
  if (state.sort === "low") list.sort((a, b) => a.price - b.price);
  if (state.sort === "high") list.sort((a, b) => b.price - a.price);
  $("#empty").hidden = list.length > 0;
  const ci = state.lang === "ar" ? 0 : 1;
  $("#grid").innerHTML = list.map((p, i) => `
    <article class="card" style="animation-delay:${i * 70}ms" data-id="${p.id}">
      ${p.badge ? `<span class="tagb">${p.badge}</span>` : ""}
      <button class="heart ${state.wish.includes(p.id) ? "on" : ""}" data-wish="${p.id}" aria-label="wishlist">♥</button>
      <div class="card-img" data-open="${p.id}">
        <img alt="${pName(p)}" data-pid="${p.id}">
        <span class="quick">${t("quick")}</span>
      </div>
      <div class="card-info">
        <small>${CATS[p.cat][ci]}</small>
        <h3>${pName(p)}</h3>
        <div class="price"><b>${money(p.price)}</b>${p.old ? `<s>${money(p.old)}</s>` : ""}</div>
        <div class="dots">${p.colors.map((c) => `<i style="background:${c}"></i>`).join("")}</div>
      </div>
    </article>`).join("");
  $$("#grid img").forEach((img) => loadImg(img, cand(+img.dataset.pid)));
  initTilt();
}

/* ============ MODAL ============ */
function openModal(id, keep) {
  const p = PRODUCTS.find((x) => x.id === id); if (!p) return;
  if (!keep) { state.mColor = p.colors[0]; state.mSize = null; }
  state.modal = id;
  const ci = state.lang === "ar" ? 0 : 1;
  loadImg($("#mImg"), cand(p.id, 1000));
  $("#mCat").textContent = CATS[p.cat][ci];
  $("#mName").textContent = pName(p);
  $("#mPrice").textContent = money(p.price);
  $("#mOld").textContent = p.old ? money(p.old) : "";
  $("#mDesc").textContent = state.lang === "ar" ? p.d_ar : p.d_en;
  $("#mColors").innerHTML = p.colors.map((c) => `<button class="${c === state.mColor ? "sel" : ""}" style="background:${c}" data-color="${c}" aria-label="color"></button>`).join("");
  $("#mSizes").innerHTML = p.sizes.map((s) => `<button class="${s === state.mSize ? "sel" : ""}" data-size="${s}">${s}</button>`).join("");
  if (p.sizes.length === 1 && !state.mSize) { state.mSize = p.sizes[0]; $("#mSizes button").classList.add("sel"); }
  $("#modal").classList.add("open"); document.body.classList.add("lock");
}
function closeAll() {
  $$(".modal,.overlay,.drawer,.backdrop").forEach((e) => e.classList.remove("open"));
  document.body.classList.remove("lock"); state.modal = null;
}

/* ============ CART ============ */
function saveCart() { store.set("raze_cart", state.cart); }
function addToCart(id, color, size) {
  const k = state.cart.find((i) => i.id === id && i.color === color && i.size === size);
  k ? k.qty++ : state.cart.push({ id, color, size, qty: 1 });
  saveCart(); renderCart(); bump($("#cartCount")); toast(t("added"));
}
function renderCart() {
  const count = state.cart.reduce((a, i) => a + i.qty, 0);
  $("#cartCount").textContent = count;
  $("#wishCount").textContent = state.wish.length;
  const box = $("#cartItems");
  if (!state.cart.length) { box.innerHTML = `<p class="cart-empty">${t("cart_empty")}</p>`; $("#cartTotal").textContent = money(0); return; }
  let total = 0;
  box.innerHTML = state.cart.map((it, idx) => {
    const p = PRODUCTS.find((x) => x.id === it.id); total += p.price * it.qty;
    return `<div class="citem">
      <img data-pid="${p.id}" alt="">
      <div><h4>${pName(p)}</h4>
        <small>${it.size} • <span style="display:inline-block;width:10px;height:10px;border-radius:50%;background:${it.color};border:1px solid #888"></span></small>
        <div class="qty"><button data-q="-1" data-i="${idx}">−</button><b>${it.qty}</b><button data-q="1" data-i="${idx}">+</button></div>
      </div>
      <div style="text-align:end"><b>${money(p.price * it.qty)}</b><br><button class="rm" data-rm="${idx}">🗑</button></div>
    </div>`;
  }).join("");
  $$("#cartItems img").forEach((img) => loadImg(img, cand(+img.dataset.pid)));
  $("#cartTotal").textContent = money(total);
}
function checkout() {
  if (!state.cart.length) return toast(t("cart_empty"));
  let total = 0;
  const lines = state.cart.map((it) => {
    const p = PRODUCTS.find((x) => x.id === it.id); total += p.price * it.qty;
    return `• ${p.en} | ${it.size} | ${it.color} | x${it.qty} = ${p.price * it.qty} EGP`;
  });
  const msg = `${t("order")}\n\n${lines.join("\n")}\n\nTotal: ${total} EGP`;
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, "_blank");
}

/* ============ UI HELPERS ============ */
let toastTimer;
function toast(msg) { const el = $("#toast"); el.textContent = msg; el.classList.add("show"); clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove("show"), 2200); }
function bump(el) { el.classList.remove("bump"); void el.offsetWidth; el.classList.add("bump"); }
function openDrawer() { $("#drawer").classList.add("open"); $("#backdrop").classList.add("open"); document.body.classList.add("lock"); }

/* ============ EVENTS ============ */
document.addEventListener("click", (e) => {
  const tg = (s) => e.target.closest(s);
  let el;
  if ((el = tg("[data-cat]"))) { state.cat = el.dataset.cat; buildFilters(); renderGrid(); }
  else if ((el = tg("[data-wish]"))) {
    const id = +el.dataset.wish, i = state.wish.indexOf(id);
    i > -1 ? state.wish.splice(i, 1) : state.wish.push(id);
    store.set("raze_wish", state.wish); el.classList.toggle("on", i === -1);
    toast(i === -1 ? t("wl_add") : t("wl_rm")); bump($("#wishCount")); renderCart();
  }
  else if ((el = tg("[data-open]"))) openModal(+el.dataset.open);
  else if ((el = tg("[data-color]"))) { state.mColor = el.dataset.color; $$("#mColors button").forEach((b) => b.classList.toggle("sel", b === el)); }
  else if ((el = tg("[data-size]"))) { state.mSize = el.dataset.size; $$("#mSizes button").forEach((b) => b.classList.toggle("sel", b === el)); }
  else if (tg("#mAdd")) {
    if (!state.mSize) return toast(t("pick_size"));
    addToCart(state.modal, state.mColor, state.mSize); closeAll(); setTimeout(openDrawer, 250);
  }
  else if ((el = tg("[data-q]"))) {
    const it = state.cart[+el.dataset.i]; it.qty += +el.dataset.q;
    if (it.qty < 1) state.cart.splice(+el.dataset.i, 1); saveCart(); renderCart();
  }
  else if ((el = tg("[data-rm]"))) { state.cart.splice(+el.dataset.rm, 1); saveCart(); renderCart(); toast(t("removed")); }
  else if (tg("[data-close]") || e.target.id === "backdrop" || e.target.id === "modal") closeAll();
  else if (tg("#cartBtn")) openDrawer();
  else if (tg("#checkout")) checkout();
  else if (tg("#themeBtn")) { state.theme = state.theme === "dark" ? "light" : "dark"; store.set("raze_theme", state.theme); applyTheme(); }
  else if (tg("#langBtn")) { state.lang = state.lang === "ar" ? "en" : "ar"; store.set("raze_lang", state.lang); applyLang(); }
  else if (tg("#searchBtn")) { $("#searchOverlay").classList.add("open"); setTimeout(() => $("#searchInput").focus(), 300); }
  else if (tg("#wishBtn")) { state.q = ""; state.cat = "all"; const w = PRODUCTS.filter((p) => state.wish.includes(p.id)); if (w.length) { state.q = ""; $("#shop").scrollIntoView(); showWish(); } else toast(t("wl_title") + ": 0"); }
  else if (tg("#burger")) $("#nav").classList.toggle("open");
  else if (tg("#nav a")) $("#nav").classList.remove("open");
});
function showWish() {
  buildFilters();
  renderGrid();
  $$("#grid .card").forEach((c) => { if (!state.wish.includes(+c.dataset.id)) c.remove(); });
}
$("#sort").addEventListener("change", (e) => { state.sort = e.target.value; renderGrid(); });
$("#searchInput").addEventListener("input", (e) => { state.q = e.target.value.trim(); renderGrid(); if (state.q) $("#shop").scrollIntoView(); });
$("#searchInput").addEventListener("keydown", (e) => { if (e.key === "Enter") closeAll(); });
$("#newsletter").addEventListener("submit", (e) => { e.preventDefault(); e.target.reset(); toast(t("subbed")); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeAll(); });

/* ============ SCROLL / EFFECTS ============ */
const header = $("#header"), progress = $("#progress"), heroBg = $("#heroBg");
addEventListener("scroll", () => {
  const y = scrollY, h = document.documentElement.scrollHeight - innerHeight;
  header.classList.toggle("scrolled", y > 40);
  progress.style.width = (y / h) * 100 + "%";
  if (y < innerHeight) heroBg.style.translate = `0 ${y * 0.25}px`;
}, { passive: true });

const io = new IntersectionObserver((es) => es.forEach((en) => {
  if (!en.isIntersecting) return;
  en.target.classList.add("in");
  if (en.target.classList.contains("stat")) countUp($("b", en.target));
  io.unobserve(en.target);
}), { threshold: 0.15 });
$$(".reveal").forEach((el, i) => { el.style.transitionDelay = (i % 4) * 90 + "ms"; io.observe(el); });

function countUp(el) {
  const end = +el.dataset.count, dur = 1800, t0 = performance.now();
  (function step(now) {
    const p = Math.min((now - t0) / dur, 1), e = 1 - Math.pow(1 - p, 4);
    el.textContent = Math.floor(end * e).toLocaleString("en-US");
    if (p < 1) requestAnimationFrame(step);
  })(t0);
}

/* Custom cursor + magnetic buttons */
const cur = $("#cursor");
addEventListener("mousemove", (e) => {
  cur.style.left = e.clientX + "px"; cur.style.top = e.clientY + "px";
  cur.classList.toggle("big", !!e.target.closest("a,button,.card-img,.chip"));
});
$$(".magnetic").forEach((b) => {
  b.addEventListener("mousemove", (e) => { const r = b.getBoundingClientRect(); b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.25}px,${(e.clientY - r.top - r.height / 2) * 0.35}px)`; });
  b.addEventListener("mouseleave", () => (b.style.transform = ""));
});

/* 3D tilt on cards */
function initTilt() {
  if (!matchMedia("(hover:hover)").matches) return;
  $$(".card").forEach((c) => {
    c.addEventListener("mousemove", (e) => { const r = c.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5; c.style.transform = `perspective(900px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) translateY(-6px)`; });
    c.addEventListener("mouseleave", () => (c.style.transform = ""));
  });
}

/* Particles */
(function particles() {
  const cv = $("#particles"), ctx = cv.getContext("2d"); let W, H, dots = [];
  const resize = () => { W = cv.width = cv.offsetWidth; H = cv.height = cv.offsetHeight; dots = Array.from({ length: Math.min(70, W / 18) }, () => ({ x: Math.random() * W, y: Math.random() * H, r: Math.random() * 2 + 0.5, v: Math.random() * 0.6 + 0.2, a: Math.random() })); };
  resize(); addEventListener("resize", resize);
  (function loop() {
    ctx.clearRect(0, 0, W, H);
    dots.forEach((d) => { d.y -= d.v; d.x += Math.sin(d.y / 40) * 0.3; if (d.y < -5) { d.y = H + 5; d.x = Math.random() * W; } ctx.globalAlpha = d.a * 0.8; ctx.fillStyle = "#c6ff3d"; ctx.beginPath(); ctx.arc(d.x, d.y, d.r, 0, 7); ctx.fill(); });
    requestAnimationFrame(loop);
  })();
})();

/* ============ INIT ============ */
heroBg.style.backgroundImage = `url(images/hero.jpg), url(${U("1529374255404-311a2a4f1fd9", 1800)}), linear-gradient(135deg,#14141b,#3b2a6b)`;
$$("[data-img]").forEach((img, i) => loadImg(img, [`images/look-${i + 1}.jpg`, img.dataset.img]));
applyTheme(); applyLang();
addEventListener("load", () => {
  setTimeout(() => { $("#loader").classList.add("done"); document.body.classList.add("ready"); }, 1700);
});
