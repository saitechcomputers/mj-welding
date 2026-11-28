/* MJ Welding v2 — uses CONFIG, CATEGORIES, PRODUCTS from ../js/data.js */
const PIC = f => "../images/" + f;
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const inr = n => "₹" + n.toLocaleString("en-IN");
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;" }[c]));
const catName = id => CATEGORIES.find(c => c.id === id)?.name || "";
const ref = i => "MJ-" + String(i + 1).padStart(3, "0");
const wa = t => `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(t)}`;

/* contact */
$$(".js-phone").forEach(a => { a.textContent = CONFIG.phone; a.href = "tel:" + CONFIG.phone.replace(/\s/g, ""); });
$$(".js-email").forEach(a => { a.textContent = CONFIG.email; a.href = "mailto:" + CONFIG.email; });
[$("#wa"), $("#heroWa")].forEach(a => { a.href = wa("Hello MJ Welding & Safety Corporation, I have an enquiry."); a.target = "_blank"; a.rel = "noopener"; });
$("#yr").textContent = new Date().getFullYear();
$("#nProducts").textContent = PRODUCTS.length;
$("#nCats").textContent = CATEGORIES.length;

/* hero figures */
const pick = ["TM 1400 G3", "ABB Robot Teach Pendant", "Yaskawa Axis Servo", "CRP Welding Robot"]
  .map(k => PRODUCTS.findIndex(p => p.n.includes(k))).filter(i => i >= 0);
$("#figs").innerHTML = pick.map((i, k) => `
  <div class="fig" data-open="${i}">
    <span class="no">FIG. 0${k + 1}</span>
    <img src="${PIC(PRODUCTS[i].img)}" alt="${esc(PRODUCTS[i].n)}">
    <div class="lbl"><span>${esc(PRODUCTS[i].b)}</span><span>${esc(catName(PRODUCTS[i].c))}</span></div>
  </div>`).join("");

/* marquee */
const words = ["ABB", "Panasonic", "Motoman", "Yaskawa", "KUKA", "Fanuc", "Tokinarc", "CRP"];
$("#marquee").innerHTML = [...words, ...words].map(w => `<span>${w}</span>`).join("");

/* catalogue */
let cat = "all", view = "grid";
const count = id => id === "all" ? PRODUCTS.length : PRODUCTS.filter(p => p.c === id).length;
$("#sideCats").innerHTML = [{ id: "all", name: "All products" }, ...CATEGORIES]
  .map(c => `<li><button data-cat="${c.id}" class="${c.id === "all" ? "on" : ""}">${esc(c.name)}<span>${String(count(c.id)).padStart(2, "0")}</span></button></li>`).join("");

const keySpec = p => Object.entries(p.s).slice(0, 2).map(([a, b]) => `${a}: ${b}`).join(" · ") || "—";
const price = p => p.p ? `${inr(p.p)} <small>/pc</small>` : "On request";

function render() {
  const q = $("#q").value.trim().toLowerCase();
  const list = PRODUCTS.map((p, i) => ({ ...p, i })).filter(p =>
    (cat === "all" || p.c === cat) &&
    (!q || [p.n, p.b, catName(p.c), ...Object.values(p.s)].join(" ").toLowerCase().includes(q)));

  $("#result").textContent = `${String(list.length).padStart(2, "0")} items · ${cat === "all" ? "All categories" : catName(cat)}${q ? ` · “${q}”` : ""}`;
  const box = $("#items");
  box.className = "items " + view;

  if (!list.length) { box.className = "items"; box.innerHTML = `<div class="none">No match. <a href="#contact"><b>Ask us</b></a> — we can usually source it.</div>`; return; }

  box.innerHTML = view === "grid"
    ? list.map(p => `
      <article class="card" data-open="${p.i}">
        <div class="im"><span class="ref">${ref(p.i)}</span><span class="br">${esc(p.b)}</span><img loading="lazy" src="${PIC(p.img)}" alt="${esc(p.n)}"></div>
        <div class="tx"><h3>${esc(p.n)}</h3><div class="pr"><span>${price(p)}</span><span class="go">↗</span></div></div>
      </article>`).join("")
    : `<div class="row head"><span>Ref</span><span>Part</span><span class="c-brand">Brand</span><span class="c-spec">Key spec</span><span>Price</span><span class="c-q"></span></div>` +
      list.map(p => `
      <div class="row" data-open="${p.i}">
        <img loading="lazy" src="${PIC(p.img)}" alt="">
        <div><b>${esc(p.n)}</b><div class="m">${ref(p.i)} · ${esc(catName(p.c))}</div></div>
        <span class="m c-brand">${esc(p.b)}</span>
        <span class="m c-spec">${esc(keySpec(p))}</span>
        <span class="p">${p.p ? inr(p.p) : "On request"}</span>
        <a href="#contact" class="q c-q" data-quote="${p.i}">Quote</a>
      </div>`).join("");
}

function setCat(id) {
  cat = id;
  $$("#sideCats button").forEach(b => b.classList.toggle("on", b.dataset.cat === id));
  render();
}

$("#sideCats").addEventListener("click", e => { const b = e.target.closest("button"); if (b) setCat(b.dataset.cat); });
$("#q").addEventListener("input", render);
$$(".view-toggle button").forEach(b => b.onclick = () => {
  view = b.dataset.view;
  $$(".view-toggle button").forEach(x => x.classList.toggle("on", x === b));
  render();
});
render();

/* drawer */
const drawer = $("#drawer"), bg = $("#drawerBg");
function openDrawer(i) {
  const p = PRODUCTS[i];
  $("#dImg").src = PIC(p.img); $("#dImg").alt = p.n;
  $("#dRef").textContent = `${ref(i)} · ${catName(p.c)}`;
  $("#dName").textContent = p.n;
  $("#dPrice").innerHTML = p.p ? `${inr(p.p)} <small>per piece · indicative</small>` : "Price on request";
  $("#dSpecs").innerHTML = Object.entries({ Brand: p.b, ...p.s }).map(([a, b]) => `<tr><th>${esc(a)}</th><td>${esc(b)}</td></tr>`).join("");
  $("#dQuote").dataset.quote = i;
  drawer.classList.add("open"); drawer.setAttribute("aria-hidden", "false");
  bg.hidden = false; document.body.style.overflow = "hidden";
}
function closeDrawer() {
  drawer.classList.remove("open"); drawer.setAttribute("aria-hidden", "true");
  bg.hidden = true; document.body.style.overflow = "";
}
$("#drawerX").onclick = closeDrawer;
bg.onclick = closeDrawer;
document.addEventListener("keydown", e => { if (e.key === "Escape") closeDrawer(); });

document.addEventListener("click", e => {
  const qt = e.target.closest("[data-quote]");
  if (qt) { $("#fPart").value = PRODUCTS[+qt.dataset.quote].n; closeDrawer(); return; }
  const op = e.target.closest("[data-open]");
  if (op) openDrawer(+op.dataset.open);
});

/* form -> WhatsApp */
$("#form").addEventListener("submit", e => {
  e.preventDefault();
  const f = new FormData(e.target);
  const text = [
    "Hello MJ Welding & Safety Corporation, I have an enquiry.",
    `Name: ${f.get("name")}`, `Phone: ${f.get("phone")}`,
    f.get("company") && `Company: ${f.get("company")}`,
    f.get("product") && `Part: ${f.get("product")}`,
    f.get("msg") && `Message: ${f.get("msg")}`
  ].filter(Boolean).join("\n");
  window.open(wa(text), "_blank", "noopener");
});

/* menu */
const nav = $("#nav");
$("#menuBtn").onclick = () => { nav.classList.toggle("open"); $("#menuBtn").textContent = nav.classList.contains("open") ? "Close" : "Menu"; };
$$("#nav a").forEach(a => a.onclick = () => { nav.classList.remove("open"); $("#menuBtn").textContent = "Menu"; });

/* reveal on scroll */
$$(".big-p, .about-pics, .datasheet, .nums > div, .steps li, .form").forEach(el => el.classList.add("rv"));
const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } }), { threshold: .12 });
$$(".rv").forEach(el => io.observe(el));
