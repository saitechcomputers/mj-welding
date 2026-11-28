/* ---------- helpers ---------- */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const inr = n => "₹" + n.toLocaleString("en-IN");
const catName = id => CATEGORIES.find(c => c.id === id)?.name || "";
const waLink = text => `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}`;
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;" }[c]));

/* ---------- contact wiring ---------- */
$$(".js-phone").forEach(a => { a.textContent = CONFIG.phone; a.href = "tel:" + CONFIG.phone.replace(/\s/g, ""); });
$$(".js-email").forEach(a => { a.textContent = CONFIG.email; a.href = "mailto:" + CONFIG.email; });
const waGeneric = waLink("Hello MJ Welding & Safety Corp, I have an enquiry.");
[$("#waFloat"), $("#ctaWhats")].forEach(a => { a.href = waGeneric; a.target = "_blank"; a.rel = "noopener"; });
$("#yr").textContent = new Date().getFullYear();

/* ---------- categories ---------- */
const countIn = id => PRODUCTS.filter(p => p.c === id).length;
$("#catGrid").innerHTML = CATEGORIES.map(c => `
  <div class="cat reveal" data-cat="${c.id}">
    <div class="im"><img loading="lazy" src="${IMG + c.img}" alt="${esc(c.name)}"></div>
    <div class="tx"><div><h3>${esc(c.name)}</h3><small>${countIn(c.id)} product${countIn(c.id) > 1 ? "s" : ""}</small></div><span class="arr">→</span></div>
  </div>`).join("");
$("#footCats").innerHTML = CATEGORIES.slice(0, 6).map(c => `<li><a href="#products" data-cat="${c.id}">${esc(c.name)}</a></li>`).join("");

/* ---------- products ---------- */
let activeCat = "all";
const filtersEl = $("#filters");
filtersEl.innerHTML = [`<button class="on" data-f="all">All (${PRODUCTS.length})</button>`]
  .concat(CATEGORIES.map(c => `<button data-f="${c.id}">${esc(c.name)}</button>`)).join("");

function render() {
  const q = $("#search").value.trim().toLowerCase();
  const list = PRODUCTS.map((p, i) => ({ ...p, i })).filter(p =>
    (activeCat === "all" || p.c === activeCat) &&
    (!q || (p.n + " " + p.b + " " + catName(p.c) + " " + Object.values(p.s).join(" ")).toLowerCase().includes(q)));
  $("#prodGrid").innerHTML = list.map((p, k) => {
    const sp = Object.entries(p.s).slice(0, 3).map(([a, b]) => `${a}: ${b}`).join(" · ") || "Contact us for full specifications.";
    return `<article class="prod" style="animation-delay:${Math.min(k, 12) * 40}ms">
      <div class="im" data-open="${p.i}"><span class="brand">${esc(p.b)}</span><img loading="lazy" src="${IMG + p.img}" alt="${esc(p.n)}"></div>
      <div class="bd">
        <span class="cn">${esc(catName(p.c))}</span>
        <h3 data-open="${p.i}">${esc(p.n)}</h3>
        <p class="sp">${esc(sp)}</p>
        <div class="ft">
          ${p.p ? `<div class="price">${inr(p.p)} <small>/ piece</small></div>` : `<div class="price ask">Price on request</div>`}
          <a href="#contact" class="q" data-quote="${p.i}">Get Quote</a>
        </div>
      </div></article>`;
  }).join("");
  $("#empty").hidden = list.length > 0;
}

function setCat(id) {
  activeCat = id;
  $$("#filters button").forEach(b => b.classList.toggle("on", b.dataset.f === id));
  render();
}

filtersEl.addEventListener("click", e => { const b = e.target.closest("button"); if (b) setCat(b.dataset.f); });
$("#search").addEventListener("input", render);
document.addEventListener("click", e => {
  const cat = e.target.closest("[data-cat]");
  if (cat) { setCat(cat.dataset.cat); $("#products").scrollIntoView(); }
  const op = e.target.closest("[data-open]");
  if (op) openModal(+op.dataset.open);
  const qt = e.target.closest("[data-quote]");
  if (qt) { $("#fProduct").value = PRODUCTS[+qt.dataset.quote].n; closeModal(); }
});
render();

/* ---------- modal ---------- */
const modal = $("#modal");
function openModal(i) {
  const p = PRODUCTS[i];
  $("#mImg").src = IMG + p.img; $("#mImg").alt = p.n;
  $("#mCat").textContent = catName(p.c);
  $("#mName").textContent = p.n;
  $("#mPrice").innerHTML = p.p ? `${inr(p.p)} <small>/ piece</small>` : "Price on request";
  $("#mPrice").className = "price" + (p.p ? "" : " ask");
  const rows = Object.entries({ Brand: p.b, ...p.s });
  $("#mSpecs").innerHTML = rows.map(([a, b]) => `<li><span>${esc(a)}</span><b>${esc(b)}</b></li>`).join("");
  $("#mQuote").dataset.quote = i;
  modal.hidden = false; document.body.style.overflow = "hidden";
}
function closeModal() { modal.hidden = true; document.body.style.overflow = ""; }
$("#modalX").onclick = closeModal;
modal.addEventListener("click", e => { if (e.target === modal) closeModal(); });
document.addEventListener("keydown", e => { if (e.key === "Escape") closeModal(); });

/* ---------- enquiry form -> WhatsApp ---------- */
$("#enquiry").addEventListener("submit", e => {
  e.preventDefault();
  const f = new FormData(e.target);
  const text = [
    "Hello MJ Welding & Safety Corp, I have an enquiry.",
    `Name: ${f.get("name")}`,
    `Phone: ${f.get("phone")}`,
    f.get("company") && `Company: ${f.get("company")}`,
    f.get("product") && `Product: ${f.get("product")}`,
    f.get("msg") && `Message: ${f.get("msg")}`
  ].filter(Boolean).join("\n");
  window.open(waLink(text), "_blank", "noopener");
});

/* ---------- header / menu ---------- */
const header = $("#header"), menu = $("#menu");
const onScroll = () => header.classList.toggle("scrolled", scrollY > 30);
addEventListener("scroll", onScroll, { passive: true }); onScroll();
$("#burger").onclick = () => menu.classList.toggle("open");
$$("#menu a").forEach(a => a.onclick = () => menu.classList.remove("open"));

/* ---------- reveal + counters ---------- */
const io = new IntersectionObserver(es => es.forEach(en => {
  if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
}), { threshold: .12 });
$$(".reveal").forEach(el => io.observe(el));

const cio = new IntersectionObserver(es => es.forEach(en => {
  if (!en.isIntersecting) return;
  const el = en.target, end = +el.dataset.count, t0 = performance.now();
  const step = t => { const k = Math.min((t - t0) / 1400, 1); el.textContent = Math.round(end * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(step); };
  requestAnimationFrame(step); cio.unobserve(el);
}), { threshold: .5 });
$$("[data-count]").forEach(el => cio.observe(el));

/* ---------- welding sparks canvas ---------- */
(() => {
  const cv = $("#sparks"), ctx = cv.getContext("2d");
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  let W, H, parts = [];
  const size = () => { W = cv.width = cv.offsetWidth * devicePixelRatio; H = cv.height = cv.offsetHeight * devicePixelRatio; };
  size(); addEventListener("resize", size);
  const emit = () => {
    const ox = W * (0.6 + Math.random() * 0.3), oy = H * (0.3 + Math.random() * 0.3);
    for (let i = 0; i < 18; i++) {
      const a = Math.random() * Math.PI * 2, v = (1 + Math.random() * 4) * devicePixelRatio;
      parts.push({ x: ox, y: oy, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 2, life: 1 });
    }
  };
  setInterval(emit, 900);
  (function loop() {
    ctx.clearRect(0, 0, W, H);
    parts = parts.filter(p => p.life > 0);
    for (const p of parts) {
      p.vy += 0.12 * devicePixelRatio; p.x += p.vx; p.y += p.vy; p.life -= 0.018;
      ctx.strokeStyle = `rgba(255,${150 + p.life * 100 | 0},60,${p.life})`;
      ctx.lineWidth = 1.6 * devicePixelRatio;
      ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(p.x - p.vx * 2, p.y - p.vy * 2); ctx.stroke();
    }
    requestAnimationFrame(loop);
  })();
})();
