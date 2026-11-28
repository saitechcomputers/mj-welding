/* MJ Welding v3 — uses CONFIG, CATEGORIES, PRODUCTS from ../js/data.js */
const PIC = f => "../images/" + f;
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const inr = n => "₹" + n.toLocaleString("en-IN");
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;" }[c]));
const catName = id => CATEGORIES.find(c => c.id === id)?.name || "";
const wa = t => `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(t)}`;

/* contact */
$$(".js-phone").forEach(a => { a.textContent = CONFIG.phone; a.href = "tel:" + CONFIG.phone.replace(/\s/g, ""); });
$$(".js-email").forEach(a => { a.textContent = CONFIG.email; a.href = "mailto:" + CONFIG.email; });
$("#yr").textContent = new Date().getFullYear();

/* toast */
let tt;
function toast(msg) { const t = $("#toast"); t.textContent = msg; t.classList.add("show"); clearTimeout(tt); tt = setTimeout(() => t.classList.remove("show"), 1800); }

/* ---------- quote list (kept in this browser only) ---------- */
let quote = {};
try { quote = JSON.parse(localStorage.getItem("mj-quote") || "{}") || {}; } catch { quote = {}; }
const saveQuote = () => { try { localStorage.setItem("mj-quote", JSON.stringify(quote)); } catch {} };

function addToQuote(i) {
  quote[i] = (quote[i] || 0) + 1;
  saveQuote(); syncQuote();
  toast("Added to quote list");
  const b = $("#quoteBtn"); b.classList.add("bump"); setTimeout(() => b.classList.remove("bump"), 250);
}
function syncQuote() {
  const ids = Object.keys(quote).filter(k => PRODUCTS[k]);
  $("#quoteCount").textContent = ids.reduce((s, k) => s + quote[k], 0);
  $$(".add").forEach(b => { const on = !!quote[b.dataset.add]; b.classList.toggle("in", on); b.textContent = on ? "✓" : "+"; });
  const list = $("#panelList");
  if (!ids.length) {
    list.innerHTML = `<div class="panel-empty">Your quote list is empty.<br>Tap <b>+</b> on any product to add it.</div>`;
  } else {
    list.innerHTML = ids.map(k => { const p = PRODUCTS[k]; return `
      <div class="qi">
        <img src="${PIC(p.img)}" alt="">
        <div><b>${esc(p.n)}</b><small>${p.p ? inr(p.p) + " / pc" : "Price on request"}</small></div>
        <div class="qty"><button data-dec="${k}" aria-label="Less">−</button><span>${quote[k]}</span><button data-inc="${k}" aria-label="More">+</button></div>
      </div>`; }).join("");
  }
  $("#est").textContent = inr(ids.reduce((s, k) => s + (PRODUCTS[k].p || 0) * quote[k], 0));
}
const panel = $("#panel"), panelBg = $("#panelBg");
const openPanel = () => { panel.classList.add("open"); panelBg.hidden = false; };
const closePanel = () => { panel.classList.remove("open"); panelBg.hidden = true; };
$("#quoteBtn").onclick = openPanel;
$("#panelX").onclick = closePanel;
panelBg.onclick = closePanel;
$("#panelList").addEventListener("click", e => {
  const inc = e.target.closest("[data-inc]"), dec = e.target.closest("[data-dec]");
  if (inc) quote[inc.dataset.inc]++;
  if (dec) { const k = dec.dataset.dec; if (--quote[k] <= 0) delete quote[k]; }
  if (inc || dec) { saveQuote(); syncQuote(); }
});
$("#clearQuote").onclick = () => { quote = {}; saveQuote(); syncQuote(); };
$("#sendQuote").onclick = () => {
  const ids = Object.keys(quote).filter(k => PRODUCTS[k]);
  if (!ids.length) { toast("Add a product first"); return; }
  const lines = ids.map((k, n) => `${n + 1}. ${PRODUCTS[k].n} × ${quote[k]}`);
  window.open(wa(["Hello MJ Welding & Safety Corporation, please quote for:", ...lines].join("\n")), "_blank", "noopener");
};

/* ---------- category rail ---------- */
const count = id => PRODUCTS.filter(p => p.c === id).length;
$("#rail").innerHTML = CATEGORIES.map(c => `
  <button class="rail-c" data-cat="${c.id}">
    <div class="im"><img loading="lazy" src="${PIC(c.img)}" alt=""></div>
    <b>${esc(c.name)}</b><small>${count(c.id)} product${count(c.id) > 1 ? "s" : ""}</small>
  </button>`).join("");
$("#prev").onclick = () => $("#rail").scrollBy({ left: -480, behavior: "smooth" });
$("#next").onclick = () => $("#rail").scrollBy({ left: 480, behavior: "smooth" });

/* ---------- shop ---------- */
const state = { cat: "", brand: "", sort: "" };
$("#catSel").innerHTML = `<option value="">All categories</option>` + CATEGORIES.map(c => `<option value="${c.id}">${esc(c.name)}</option>`).join("");
const brands = [...new Set(PRODUCTS.map(p => p.b))].filter(b => !["Robotics", "Laser", "New", "Gas Saver"].includes(b));
$("#brandChips").innerHTML = `<button class="on" data-brand="">All brands</button>` + brands.map(b => `<button data-brand="${esc(b)}">${esc(b)}</button>`).join("");

function render() {
  const q = $("#q").value.trim().toLowerCase();
  let list = PRODUCTS.map((p, i) => ({ ...p, i })).filter(p =>
    (!state.cat || p.c === state.cat) &&
    (!state.brand || p.b === state.brand) &&
    (!q || [p.n, p.b, catName(p.c), ...Object.values(p.s)].join(" ").toLowerCase().includes(q)));
  if (state.sort === "asc") list.sort((a, b) => (a.p ?? Infinity) - (b.p ?? Infinity));
  if (state.sort === "desc") list.sort((a, b) => (b.p ?? -1) - (a.p ?? -1));
  if (state.sort === "az") list.sort((a, b) => a.n.localeCompare(b.n));

  $("#count").textContent = `Showing ${list.length} of ${PRODUCTS.length} products`;
  $("#grid").innerHTML = list.length ? list.map((p, k) => `
    <article class="pc" style="animation-delay:${Math.min(k, 10) * 30}ms">
      <div class="im" data-open="${p.i}"><span class="bd">${esc(p.b)}</span><img loading="lazy" src="${PIC(p.img)}" alt="${esc(p.n)}"></div>
      <div class="info">
        <span class="ct">${esc(catName(p.c))}</span>
        <h3 data-open="${p.i}">${esc(p.n)}</h3>
        <div class="row">
          <span class="pr">${p.p ? `${inr(p.p)} <small>/pc</small>` : "On request"}</span>
          <button class="add" data-add="${p.i}" aria-label="Add to quote">+</button>
        </div>
      </div>
    </article>`).join("")
    : `<div class="empty">No products match. <a class="link" href="#contact">Ask us about this part</a>.</div>`;
  syncQuote();
}

$("#q").addEventListener("input", render);
$("#catSel").onchange = e => { state.cat = e.target.value; render(); };
$("#sort").onchange = e => { state.sort = e.target.value; render(); };
$("#brandChips").addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return;
  state.brand = b.dataset.brand;
  $$("#brandChips button").forEach(x => x.classList.toggle("on", x === b));
  render();
});
function goCat(id) { state.cat = id; $("#catSel").value = id; render(); $("#shop").scrollIntoView({ behavior: "smooth" }); }
render();

/* ---------- product sheet ---------- */
const sheetBg = $("#sheetBg");
let current = null;
function openSheet(i) {
  const p = PRODUCTS[i]; current = i;
  $("#sImg").src = PIC(p.img); $("#sImg").alt = p.n;
  $("#sCat").textContent = catName(p.c);
  $("#sName").textContent = p.n;
  $("#sPrice").innerHTML = p.p ? `${inr(p.p)} <small>per piece · indicative</small>` : "Price on request";
  $("#sSpecs").innerHTML = Object.entries({ Brand: p.b, ...p.s }).map(([a, b]) => `<dt>${esc(a)}</dt><dd>${esc(b)}</dd>`).join("");
  sheetBg.hidden = false; document.body.style.overflow = "hidden";
}
const closeSheet = () => { sheetBg.hidden = true; document.body.style.overflow = ""; };
$("#sheetX").onclick = closeSheet;
sheetBg.addEventListener("click", e => { if (e.target === sheetBg) closeSheet(); });
$("#sAdd").onclick = () => { addToQuote(current); closeSheet(); };
document.addEventListener("keydown", e => { if (e.key === "Escape") { closeSheet(); closePanel(); } });

/* global clicks */
document.addEventListener("click", e => {
  const add = e.target.closest("[data-add]");
  if (add) { addToQuote(+add.dataset.add); return; }
  const op = e.target.closest("[data-open]");
  if (op) { openSheet(+op.dataset.open); return; }
  const c = e.target.closest("[data-cat]");
  if (c) { e.preventDefault(); goCat(c.dataset.cat); }
});

/* form -> WhatsApp */
$("#form").addEventListener("submit", e => {
  e.preventDefault();
  const f = new FormData(e.target);
  const text = [
    "Hello MJ Welding & Safety Corporation, I have an enquiry.",
    `Name: ${f.get("name")}`, `Phone: ${f.get("phone")}`,
    f.get("company") && `Company: ${f.get("company")}`,
    f.get("msg") && `Requirement: ${f.get("msg")}`
  ].filter(Boolean).join("\n");
  window.open(wa(text), "_blank", "noopener");
});

/* mobile menu */
const links = $("#links"), burger = $("#burger");
burger.onclick = () => { links.classList.toggle("open"); burger.classList.toggle("on"); };
$$("#links a").forEach(a => a.onclick = () => { links.classList.remove("open"); burger.classList.remove("on"); });

/* reveal */
$$(".block-head, .tile, .why-c, .faq details, .contact-card").forEach(el => el.classList.add("rv"));
const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } }), { threshold: .1 });
$$(".rv").forEach(el => io.observe(el));
