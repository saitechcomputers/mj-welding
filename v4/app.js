/* MJ Welding v4 — uses CONFIG, CATEGORIES, PRODUCTS from ../js/data.js */
const PIC = f => "../images/" + f;
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const inr = n => "₹" + n.toLocaleString("en-IN");
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;" }[c]));
const catName = id => CATEGORIES.find(c => c.id === id)?.name || "";
const wa = t => `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(t)}`;
const tel = "tel:" + CONFIG.phone.replace(/\s/g, "");

/* ---------- contact wiring ---------- */
$$(".js-phone").forEach(a => { a.textContent = CONFIG.phone; a.href = tel; });
$$(".js-email").forEach(a => { a.textContent = CONFIG.email; a.href = "mailto:" + CONFIG.email; });
$(".js-phone-card").href = tel; $(".js-phone-text").textContent = CONFIG.phone;
$(".js-email-card").href = "mailto:" + CONFIG.email; $(".js-email-text").textContent = CONFIG.email;
const hello = wa("Hello MJ Welding & Safety Corporation, I have an enquiry.");
[$("#ctaWa"), $("#ctWa")].forEach(a => { a.href = hello; a.target = "_blank"; a.rel = "noopener"; });
$("#yr").textContent = new Date().getFullYear();
$("#heroCount").textContent = PRODUCTS.length;

/* ---------- header ---------- */
const hdr = $("#hdr");
const onScroll = () => hdr.classList.toggle("solid", scrollY > 40);
addEventListener("scroll", onScroll, { passive: true }); onScroll();
const nav = $("#nav"), burger = $("#burger");
burger.onclick = () => { nav.classList.toggle("open"); burger.classList.toggle("on"); };
$$("#nav a").forEach(a => a.onclick = () => { nav.classList.remove("open"); burger.classList.remove("on"); });

/* ---------- hero showcase ---------- */
const featured = ["TM 1400 G3", "CRP Welding Robot", "ABB Robot Teach Pendant", "Yaskawa Axis Servo", "Laser Welding Machine"]
  .map(k => PRODUCTS.findIndex(p => p.n.includes(k))).filter(i => i >= 0);
let sc = 0, scTimer;
$("#scBars").innerHTML = featured.map((_, k) => `<button aria-label="Show item ${k + 1}"><i></i></button>`).join("");
function showSlide(k) {
  sc = (k + featured.length) % featured.length;
  const p = PRODUCTS[featured[sc]], img = $("#scImg");
  img.classList.add("out");
  setTimeout(() => {
    img.src = PIC(p.img); img.alt = p.n; img.classList.remove("out");
    $("#scCat").textContent = catName(p.c);
    $("#scName").textContent = p.n;
    $("#scPrice").textContent = p.p ? inr(p.p) + " / piece" : "Price on request";
    $("#scIdx").textContent = `0${sc + 1} / 0${featured.length}`;
  }, 200);
  $$("#scBars button").forEach((b, j) => {
    b.classList.toggle("done", j < sc);
    b.classList.remove("on"); void b.offsetWidth;
    if (j === sc) b.classList.add("on");
  });
  clearTimeout(scTimer);
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) scTimer = setTimeout(() => showSlide(sc + 1), 4500);
}
$("#scBars").addEventListener("click", e => { const b = e.target.closest("button"); if (b) showSlide($$("#scBars button").indexOf(b)); });
$("#scOpen").onclick = () => openModal(featured[sc]);
showSlide(0);

/* ---------- solutions tabs ---------- */
const SOLUTIONS = [
  { t: "Robot spare parts", s: "Keep every axis moving", cats: ["spares", "feeder"],
    d: "Sensors, cables, rollers, gears and feeder assemblies for Motoman, Panasonic and ABB robots — the wear parts that keep a cell running day after day." },
  { t: "Controllers & pendants", s: "The brain of the robot", cats: ["controller", "pendant"],
    d: "Robot controllers, control cards, circuit boards and teach pendants for Panasonic, ABB, KUKA, Yaskawa and Fanuc systems." },
  { t: "Motion & feedback", s: "Servo motors and encoders", cats: ["servo", "encoder"],
    d: "AC servo motors and motor encoders from Yaskawa, Panasonic and Fanuc for precise, repeatable robot motion." },
  { t: "Torches & consumables", s: "Where the arc happens", cats: ["torch", "tip", "gas", "cleaning"],
    d: "Robotic MIG torches, contact tips, gas savers and torch cleaning stations that protect weld quality and reduce running costs." },
  { t: "Systems & machines", s: "Complete welding solutions", cats: ["system", "laser"],
    d: "Welding robots, power sources, arc welding machines and laser welding and mould repair machines for new lines and upgrades." }
];
$("#solTabs").innerHTML = SOLUTIONS.map((s, k) => `
  <button role="tab" data-sol="${k}" class="${k ? "" : "on"}"><span class="si">0${k + 1}</span><span><b>${s.t}</b><small>${s.s}</small></span></button>`).join("");
function showSol(k) {
  const s = SOLUTIONS[k];
  const items = PRODUCTS.map((p, i) => ({ ...p, i })).filter(p => s.cats.includes(p.c));
  const min = Math.min(...items.filter(p => p.p).map(p => p.p));
  const pics = items.slice(0, 5);
  $$("#solTabs button").forEach((b, j) => b.classList.toggle("on", j === k));
  const panel = $("#solPanel");
  panel.style.animation = "none"; void panel.offsetWidth; panel.style.animation = "";
  panel.innerHTML = `
    <div>
      <span class="kicker">${s.cats.map(catName).join(" · ")}</span>
      <h3>${s.t}</h3>
      <p>${s.d}</p>
      <ul>${s.cats.map(c => `<li>${catName(c)} <span style="color:var(--mute);font-weight:500">(${PRODUCTS.filter(p => p.c === c).length})</span></li>`).join("")}</ul>
      ${isFinite(min) ? `<p class="from">Starting from <b>${inr(min)}</b> per piece</p>` : ""}
      <button class="btn btn-forest" data-browse="${s.cats[0]}">View ${items.length} products <span>→</span></button>
    </div>
    <div class="sol-pics">${pics.slice(0, 3).map(p => `<button data-open="${p.i}"><img loading="lazy" src="${PIC(p.img)}" alt="${esc(p.n)}"><span>${esc(p.n)}</span></button>`).join("")}</div>`;
}
$("#solTabs").addEventListener("click", e => { const b = e.target.closest("[data-sol]"); if (b) showSol(+b.dataset.sol); });
showSol(0);

/* ---------- products ---------- */
let cat = "all", showAll = false;
const LIMIT = 8;
const count = id => id === "all" ? PRODUCTS.length : PRODUCTS.filter(p => p.c === id).length;
$("#pills").innerHTML = [{ id: "all", name: "All" }, ...CATEGORIES]
  .map(c => `<button data-cat="${c.id}" class="${c.id === "all" ? "on" : ""}">${esc(c.name)}<i>${count(c.id)}</i></button>`).join("");
$("#footCats").innerHTML = CATEGORIES.slice(0, 5).map(c => `<li><a href="#products" data-browse="${c.id}">${esc(c.name)}</a></li>`).join("");
$("#fCat").innerHTML = `<option value="">Select a category</option>` + CATEGORIES.map(c => `<option>${esc(c.name)}</option>`).join("");

function render() {
  const q = $("#q").value.trim().toLowerCase();
  const list = PRODUCTS.map((p, i) => ({ ...p, i })).filter(p =>
    (cat === "all" || p.c === cat) &&
    (!q || [p.n, p.b, catName(p.c), ...Object.values(p.s)].join(" ").toLowerCase().includes(q)));
  const limited = !showAll && !q && cat === "all";
  const shown = limited ? list.slice(0, LIMIT) : list;
  $("#grid").innerHTML = shown.length ? shown.map((p, k) => `
    <article class="card" data-open="${p.i}" style="animation-delay:${Math.min(k, 8) * 40}ms">
      <div class="im"><span class="br">${esc(p.b)}</span><img loading="lazy" src="${PIC(p.img)}" alt="${esc(p.n)}"></div>
      <div class="bd">
        <span class="ct">${esc(catName(p.c))}</span>
        <h3>${esc(p.n)}</h3>
        <div class="ft"><span class="pr">${p.p ? `${inr(p.p)} <small>/ pc</small>` : "On request"}</span><span class="ar">→</span></div>
      </div>
    </article>`).join("")
    : `<div class="empty">No products found. <a href="#contact">Tell us what you need</a>.</div>`;
  $("#more").parentElement.hidden = !(limited && list.length > LIMIT);
  $("#more").textContent = `Show all ${list.length} products`;
}
function setCat(id) {
  cat = id;
  $$("#pills button").forEach(b => b.classList.toggle("on", b.dataset.cat === id));
  render();
}
$("#pills").addEventListener("click", e => { const b = e.target.closest("button"); if (b) setCat(b.dataset.cat); });
$("#q").addEventListener("input", render);
$("#more").onclick = () => { showAll = true; render(); };
render();

/* ---------- modal ---------- */
const modal = $("#modal");
function openModal(i) {
  const p = PRODUCTS[i];
  $("#mImg").src = PIC(p.img); $("#mImg").alt = p.n;
  $("#mCat").textContent = catName(p.c);
  $("#mName").textContent = p.n;
  $("#mPrice").innerHTML = p.p ? `${inr(p.p)} <small>per piece · indicative price</small>` : "Price on request";
  $("#mSpecs").innerHTML = Object.entries({ Brand: p.b, ...p.s }).map(([a, b]) => `<dt>${esc(a)}</dt><dd>${esc(b)}</dd>`).join("");
  $("#mWa").href = wa(`Hello MJ Welding & Safety Corporation, I'd like a quote for: ${p.n}`);
  $("#mForm").dataset.part = i;
  modal.hidden = false; document.body.style.overflow = "hidden";
}
function closeModal() { modal.hidden = true; document.body.style.overflow = ""; }
$("#mX").onclick = closeModal;
modal.addEventListener("click", e => { if (e.target === modal) closeModal(); });
document.addEventListener("keydown", e => { if (e.key === "Escape") closeModal(); });
$("#mForm").onclick = () => {
  const p = PRODUCTS[+$("#mForm").dataset.part];
  $("#fPart").value = p.n; $("#fCat").value = catName(p.c);
  closeModal();
};

/* global clicks */
document.addEventListener("click", e => {
  const br = e.target.closest("[data-browse]");
  if (br) { e.preventDefault(); setCat(br.dataset.browse); $("#products").scrollIntoView({ behavior: "smooth" }); return; }
  const op = e.target.closest("[data-open]");
  if (op) openModal(+op.dataset.open);
});

/* ---------- form -> WhatsApp ---------- */
$("#form").addEventListener("submit", e => {
  e.preventDefault();
  const f = new FormData(e.target);
  const text = [
    "Hello MJ Welding & Safety Corporation, please send a quotation.",
    `Name: ${f.get("name")}`, `Phone: ${f.get("phone")}`,
    f.get("company") && `Company: ${f.get("company")}`,
    f.get("cat") && `Category: ${f.get("cat")}`,
    f.get("part") && `Part / model: ${f.get("part")}`,
    f.get("msg") && `Message: ${f.get("msg")}`
  ].filter(Boolean).join("\n");
  window.open(wa(text), "_blank", "noopener");
});

/* ---------- counters + reveal ---------- */
const cio = new IntersectionObserver(es => es.forEach(en => {
  if (!en.isIntersecting) return;
  const el = en.target, end = +el.dataset.to, start = el.dataset.plain ? end - 30 : 0, t0 = performance.now();
  const step = t => { const k = Math.min((t - t0) / 1400, 1); el.textContent = Math.round(start + (end - start) * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(step); };
  requestAnimationFrame(step); cio.unobserve(el);
}), { threshold: .6 });
$$("[data-to]").forEach(el => cio.observe(el));

$$(".sec-head, .sol, .steps li, .co-media, .co-copy, .cta, .ct-left, .ct-form").forEach(el => el.classList.add("rv"));
const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } }), { threshold: .1 });
$$(".rv").forEach(el => io.observe(el));
