/* ====== DATOS EDITABLES ====== */
const CONFIG = {
  whatsapp: "5490000000000",          // número con código de país, sin + ni espacios
  whatsappVisible: "+54 9 00 0000-0000",
  direccion: "Dirección del local (completar)",
  mapsUrl: "https://www.google.com/maps/place/Burgers+420/@-30.7266699,-64.8063739,18z/data=!4m12!1m2!2m1!1sRestaurantes!3m8!1s0x942dc3003b74c14f:0x7c36a488a8f0c684!8m2!3d-30.7266699!4d-64.8041208!9m1!1b1!15sCgxSZXN0YXVyYW50ZXNaDiIMcmVzdGF1cmFudGVzkgEUaGFtYnVyZ2VyX3Jlc3RhdXJhbnSaAURDaTlEUVVsUlFVTnZaRU5vZEhsalJqbHZUMjVTY0ZKc1FuVmxSWGhhVGxjeFdWUkdiR2hOTURGS1pGaG9iMUV3UlJBQuABAPoBBAgfECQ!16s%2Fg%2F11yk5y5fsm?entry=ttu&g_ep=EgoyMDI2MTEwOC4wIKXMDSoASAFQAw%3D%3D",
  horarios: [["Lunes a jueves", "19:00 – 00:00"], ["Viernes y sábado", "19:00 – 02:00"], ["Domingo", "19:00 – 00:00"]]
};
/* Cada categoría aparece en el botón desplegable de la carta.
   Para cargar productos en una categoría vacía, agregá objetos a su lista "items"
   con: id (único), n (nombre), d (descripción), p (precio) y, si tiene, img (foto). */
const MENU = [
  { cat: "Hamburguesas", items: [
    { id: "h-bajonera", n: "Bajonera", d: "Salsa de la casa, cebolla caramelizada, medallón, doble cheddar.", p: 14000, img: "img/menu/bajonera.webp" },
    { id: "h-clasica", n: "Clásica", d: "Mayo, tomate, lechuga, medallón, doble cheddar, huevo frito, cebolla morada.", p: 15000, img: "img/menu/clasica.webp" },
    { id: "h-doble-b", n: "Doble B", d: "Ketchup, mostaza, doble medallón, cuádruple cheddar, bacon, cebolla morada.", p: 17500, img: "img/menu/doble-b.webp" },
    { id: "h-boom-chesse", n: "Boom Chesse", d: "Salsa de la casa, doble medallón, doble cheddar, bacon, queso blanco, cebolla crispy, barbacoa.", p: 17500, img: "img/menu/boom-chesse.webp" },
    { id: "h-fitness", n: "Fitness", d: "Salsa golf, doble medallón, cuádruple cheddar, salchichas asadas, mayo, huevo frito.", p: 18000, img: "img/menu/fitness.webp" },
    { id: "h-big-mama", n: "Big Mama", d: "Barbacoa, pepinillos, doble medallón, cuádruple cheddar, jamón, bacon, tomate, lechuga.", p: 18500, img: "img/menu/big-mama.webp" },
    { id: "h-red-hot", n: "Red Hot", d: "Salsa picante, lechuga, doble medallón, cuádruple cheddar, smash de cebolla, bacon.", p: 18000, img: "img/menu/red-hot.webp" },
    { id: "h-tokeroque", n: "Al Tokeroque", d: "Mayo casera, lechuga, tomate, doble medallón, queso blanco, queso roquefort, nueces.", p: 18500, img: "img/menu/toque-roque.webp" },
    { id: "h-napoles", n: "Nápoles", d: "Mayo casera, triple medallón, cuádruple cheddar, queso blanco, jamón, morrones, tomates.", p: 19500, img: "img/menu/napoles.webp" },
    { id: "h-420", n: "420", d: "Salsa de la casa, pepinillos, doble medallón, cuádruple cheddar, doble bacon, carne desmechada, salsa criolla.", p: 21000, img: "img/menu/420.webp", star: true },
    { id: "h-triple-chesse", n: "Triple Chesse", d: "Mayo casera, triple medallón, séxtuple cheddar, triple bacon.", p: 20500, img: "img/menu/triple-chesse.webp" },
    { id: "h-la-patrona", n: "La Patrona", d: "Mayochimi, doble medallón, doble provoleta, bacon.", p: 17500, img: "img/menu/la-patrona.webp" },
    { id: "h-compaalta", n: "Compaalta", d: "Alioli, tomate, lechuga, medallón, doble cheddar, guacamole.", p: 15500, img: "img/menu/compaalta.webp" },
    { id: "h-bbq-onion", n: "BBQ Onion", d: "Barbacoa, medallón, queso blanco, bacon, aros de cebolla.", p: 15500, img: "img/menu/bbq-onion.webp" }
  ]},
  { cat: "Hamburguesas Vegetarianas", items: [
    { id: "v-good-burger", n: "Good Burger", d: "Salsa de la casa, cebolla caramelizada, medallón, doble cheddar.", p: 12000, img: "img/menu/good-burger.webp" },
    { id: "v-clasic-veggie", n: "Clasic Veggie", d: "Mayo, tomate, lechuga, medallón, doble cheddar, huevo frito, cebolla morada.", p: 13000, img: "img/menu/clasic-veggie.webp" },
    { id: "v-crispy-mix", n: "Crispy Mix", d: "Ketchup, mostaza, doble medallón, cuádruple cheddar, chips de remolachas, cebolla morada.", p: 15000, img: "img/menu/crispy-mix.webp" },
    { id: "v-boom-veggie", n: "Boom Veggie", d: "Salsa de la casa, doble medallón, doble cheddar, berenjenas asadas, queso blanco, cebolla crispy, barbacoa.", p: 15000, img: "img/menu/boom-veggie.webp" },
    { id: "v-red-hot-veggie", n: "Red Hot Veggie", d: "Salsa picante, lechuga, doble medallón, cuádruple cheddar, smash de cebolla, chips de remolachas.", p: 15500, img: "img/menu/red-hot-veggie.webp" },
    { id: "v-goddess", n: "Goddess", d: "Mayo, verduras grilladas, doble medallón, queso blanco, tomates confitados, huevo frito.", p: 16000, img: "img/menu/goddess.webp" },
    { id: "v-what-napo", n: "What Napo", d: "Mayo casera, triple medallón, cuádruple cheddar, queso blanco, morrones, tomates, papas fritas.", p: 18000, img: "img/menu/what-napo.webp" },
    { id: "v-blueburger", n: "Blueburger", d: "Mayo casera, lechuga, tomate, doble medallón, queso blanco, roquefort, nueces.", p: 16000, img: "img/menu/blueburguer.webp" }
  ]},
  { cat: "Papas Fritas", items: [
    { id: "p-extra", n: "Papas Extra", d: "Bolsita extra de papas (bolsita individual).", p: 5000, img: "img/menu/papas-extra-bolsita.webp" },
    { id: "p-porcion", n: "Porción Papas", d: "Porción grande de papas (caja). Incluye pote de aderezo a elección.", p: 9000, img: "img/menu/porcion-papas.webp" },
    { id: "p-cheddar", n: "Papas c/Cheddar", d: "Queso cheddar, bacon y verdeo (caja).", p: 12000, img: "img/menu/papas-cheddar.webp" },
    { id: "p-revueltas", n: "Papas Revueltas", d: "Huevos, bacon, verdeo, aderezo a elección (caja).", p: 12500, img: "img/menu/papas-revueltas.webp" },
    { id: "p-tulian", n: "Papas Tulian", d: "Salsa de la casa, bacon, verdeo (caja).", p: 12000, img: "img/menu/papas-tulian.webp" },
    { id: "p-salchipapas", n: "Salchipapas", d: "Cheddar, salchichas asadas, 2 huevos fritos, verdeo (caja).", p: 13000, img: "img/menu/salchipapas.webp" },
    { id: "p-diablas", n: "Papas Diablas", d: "Salsa picante casera, bacon, verdeo (caja).", p: 12000, img: "img/menu/papas-diablas.webp" },
    { id: "p-gramajo", n: "Papas Gramajo", d: "Papas, carne, huevo, salchichas asadas, mayo, provenzal (caja).", p: 14000, img: "img/menu/papas-gramajo.webp" }
  ]},
  { cat: "Sandwiches", pre: "Sándwich", items: [
    { id: "s-criollo", n: "Criollo", d: "Salsa de la casa, tomate, lechuga, carne desmechada, salsa criolla.", p: 17000, img: "img/menu/sandwich-criollo.webp" },
    { id: "s-crunch", n: "Crunch", d: "Mayo casera, tomate, lechuga, carne desmechada, cebolla morada.", p: 17000, img: "img/menu/sandwich-crunch.webp" },
    { id: "s-americano", n: "Americano", d: "Barbacoa, smash de cebolla, carne desmechada, cheddar, bacon.", p: 18000, img: "img/menu/sandwich-americano.webp" },
    { id: "s-fakelomo", n: "Fakelomo", d: "Mayo casera, tomate, lechuga, carne desmechada, jamón, queso, huevo frito.", p: 18000, img: "img/menu/fakelomo.webp" },
    { id: "s-rikifort", n: "Rikifort", d: "Mayo casera, tomate, lechuga, carne desmechada, queso blanco, roquefort, nueces.", p: 19000, img: "img/menu/rikifort.webp" },
    { id: "s-milanesa", n: "Sandwich de Milanesa", d: "Mayo casera, tomate, lechuga, milanesa de carne, jamón, queso, huevo frito.", p: 18000, img: "img/menu/sandwich-milanesa.webp" },
    { id: "s-suprema", n: "Sandwich de Suprema", d: "Mayo casera, tomate, lechuga, milanesa de pollo, jamón, queso, huevo frito.", p: 17000, img: "img/menu/sandwich-suprema.webp" }
  ]},
  { cat: "Lomitos", items: [
    { id: "l-clasico", n: "Lomo Clásico", d: "Mayo casera, tomate, lechuga, bife de lomo, jamón, queso, huevo.", p: 19500, img: "img/menu/lomo-clasico.webp" },
    { id: "l-gringo", n: "Lomo Gringo", d: "Barbacoa, cebolla caramelizada, bife de lomo, cheddar, bacon, 2 huevos fritos.", p: 21000, img: "img/menu/lomo-gringo.webp" },
    { id: "l-cordobes", n: "Lomo Cordobés", d: "Mayo casera, tomate, lechuga, bife de lomo, huevo, queso provoleta, salsa criolla.", p: 21000, img: "img/menu/lomo-cordobes.webp" },
    { id: "l-roquet", n: "Lomo Roquet", d: "Mayo casera, tomate, lechuga, bife de lomo, queso blanco, queso roquefort, nueces, topping de verdeo.", p: 22000, img: "img/menu/lomo-roquet.webp" },
    { id: "l-diablo", n: "Lomo Diablo", d: "Salsa picante, lechuga, tomate, bife de lomo, queso cheddar, cebolla caramelizada, jamón.", p: 21500, img: "img/menu/lomo-diablo.webp" },
    { id: "l-420", n: "Lomo 420", d: "Salsa de la casa, pepinillos, bife de lomo, provoleta, bacon, carne desmechada, salsa criolla.", p: 24000, img: "img/menu/lomo-420.webp", star: true },
    { id: "l-pollo", n: "Lomo de Pollo", d: "Mayo casera, tomate, lechuga, bife de pollo, jamón, queso, huevo.", p: 18000, img: "img/menu/lomo-de-pollo.webp" },
    { id: "l-vegetariano", n: "Lomo Vegetariano", d: "Mayo casera, tomate, lechuga, medallones vegetarianos, huevo, queso, chips de remolachas o berenjenas asadas (especificar topping).", p: 17500, img: "img/menu/lomo-vegetariano.webp" }
  ]},
  { cat: "Rebozados y Picadas", items: [
    { id: "r-nuggets", n: "Nuggets de Pollo", d: "6 nuggets de pollo + 1 aderezo a elección.", p: 6500, img: "img/menu/nuggets.webp" },
    { id: "r-patitas", n: "Patitas de Pollo", d: "6 patitas de pollo + 1 aderezo a elección.", p: 6500, img: "img/menu/patitas-de-pollo.webp" },
    { id: "r-aros", n: "Aros de Cebolla", d: "8 aros de cebolla + 1 aderezo a elección.", p: 7000, img: "img/menu/aros-de-cebolla.webp" },
    { id: "r-crocante", n: "Crocante de Pollo", d: "6 crocantes de pollo + 1 aderezo a elección.", p: 7000, img: "img/menu/crocantes-de-pollo.webp" },
    { id: "r-albondigas", n: "Mini Albóndigas", d: "6 mini albóndigas + 1 aderezo a elección.", p: 6000, img: "img/menu/mini-albondigas.webp" },
    { id: "r-bocaditos", n: "Bocaditos de Queso", d: "6 bocaditos de queso + 1 aderezo a elección.", p: 7000, img: "img/menu/bocaditos-de-queso.webp" },
    { id: "r-picada-jonba", n: "Picada Jonba", d: "4 mini albóndigas + 4 nuggets de pollo + 4 patitas de pollo + 4 crocantes de pollo + papas fritas + 3 aderezos.", p: 20000, img: "img/menu/picada-jomba.webp" },
    { id: "r-picada-420", n: "Picada 420", d: "6 mini albóndigas + 6 nuggets de pollo + 6 patitas de pollo + 6 bocaditos de mozzarella + salchichas asadas + 1 mila picada de pollo o carne + papas fritas + 4 potes de aderezo.", p: 35000, img: "img/menu/picada-420.webp", star: true }
  ]},
  { cat: "Extras", items: [
    { id: "e-medallon", n: "Medallón", d: "Incluye doble cheddar o queso blanco.", p: 4000, img: "img/menu/medallon-extra.webp" },
    { id: "e-medallon-veggie", n: "Medallón Veggie", d: "Soja / lentejas / porotos negros. Incluye doble cheddar o queso blanco.", p: 3000, img: "img/menu/medallon-veggie-extra.webp" },
    { id: "e-cheddar", n: "Cheddar", d: "Extra en el combo o en pote (especificar al pedir).", p: 2500, img: "img/menu/cheddar.webp" },
    { id: "e-bacon-jamon", n: "Bacon/Jamón", d: "Extra en el combo o en pote (especificar al pedir).", p: 2500, img: "img/menu/bacon.webp" },
    { id: "e-sin-culpa", n: "Combo Sin Culpa", d: "Pote de chips de bacon, pote de cheddar y un par de guantes de nitrilo negros (opción veggie).", p: 4000, img: "img/menu/combo-sin-culpa.webp" },
    { id: "e-extra-papas", n: "Extra Papas", d: "Bolsita individual de papas.", p: 5000, img: "img/menu/papas-extra-bolsita.webp" },
    { id: "e-toppings", n: "Toppings", d: "Berenjenas asadas, chips de remolacha, nueces, verduras grilladas.", p: 2500, img: "img/menu/topings.webp" },
    { id: "e-aderezo", n: "Pote Aderezo", d: "Mayo, ketchup, salsa golf, salsa de la casa, salsa picante, barbacoa (especificar al pedir).", p: 1000 }
  ]}
];
const REVIEWS = [
  { t: "Reemplazá este texto por una reseña real copiada de Google Maps.", a: "Nombre del cliente" },
  { t: "Podés pegar hasta seis reseñas. Cada una lleva su texto y el nombre de quien la escribió.", a: "Nombre del cliente" },
  { t: "Mientras tanto, estos textos son de ejemplo y no son opiniones reales.", a: "Nombre del cliente" }
];

/* ====== HELPERS ====== */
const $ = (s) => document.querySelector(s);
const money = (n) => "$" + n.toLocaleString("es-AR");
const WA = "https://wa.me/" + CONFIG.whatsapp;
const MAPS = CONFIG.mapsUrl;
const byId = {}; MENU.forEach(c => c.items.forEach(i => byId[i.id] = i));
const qty = {};

/* ====== CARTA ====== */
const carta = $("#carta");
let curCat = 0;

/* texto alternativo de la foto: "Hamburguesa Bajonera", "Sándwich Criollo", "Papas Gramajo"… */
const plain = (s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
function altFor(i) {
  const c = MENU[curCat];
  const pre = c.pre || (/^Hamburguesas/.test(c.cat) ? "Hamburguesa" : "");
  return pre && !plain(i.n).startsWith(plain(pre)) ? `${pre} ${i.n}` : i.n;
}

function dishHTML(i) {
  const q = qty[i.id] || 0;
  return `
    <article class="dish${q ? " in" : ""}${i.star ? " star" : ""}" data-id="${i.id}">
      ${i.img ? `<div class="dish-pic"><img src="${i.img}" alt="${altFor(i)}" width="1000" height="667" loading="lazy" decoding="async">${i.star ? `<span class="dish-badge">La de la casa</span>` : ""}</div>` : ""}
      <div class="dish-body">
        <div class="dish-top"><h3>${i.n}</h3><div class="price">${money(i.p)}</div></div>
        <p>${i.d}</p>
        <div class="ctl">
          <button class="add" type="button" aria-label="Agregar ${i.n}"${q ? " hidden" : ""}>Agregar</button>
          <div class="step"${q ? "" : " hidden"}>
            <button type="button" data-d="-1" aria-label="Quitar una ${i.n}">−</button>
            <output aria-live="polite">${q}</output>
            <button type="button" data-d="1" aria-label="Sumar una ${i.n}">+</button>
          </div>
        </div>
      </div>
    </article>`;
}

function showCat(idx, animate = true) {
  curCat = idx;
  const c = MENU[idx];
  $("#catpick-cur").textContent = c.cat;
  carta.innerHTML = `
    <h3 class="cat">${c.cat}<small>${c.items.length ? c.items.length + (c.items.length === 1 ? " opción" : " opciones") : ""}</small></h3>
    ${c.items.length
      ? `<div class="dishes">${c.items.map(dishHTML).join("")}</div>`
      : `<div class="cat-empty"><b>Muy pronto</b><span>Estamos cargando esta parte de la carta. Mientras tanto, consultá por WhatsApp.</span></div>`}`;
  catList.querySelectorAll("[role=option]").forEach((o, k) => o.setAttribute("aria-selected", k === idx ? "true" : "false"));
  if (animate && window.gsap && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    gsap.from("#carta .dish, #carta .cat-empty", { y: 24, opacity: 0, duration: .45, stagger: .05, ease: "power2.out", clearProps: "all" });
  }
  /* la carta cambia de alto: las animaciones de las secciones de abajo (reseñas, dónde)
     tienen que recalcular en qué punto del scroll aparecen, si no quedan invisibles */
  if (window.ScrollTrigger) ScrollTrigger.refresh();
}

/* botón desplegable de categorías */
const catBtn = $("#catpick-btn"), catList = $("#catpick-list");
catList.innerHTML = MENU.map((c, k) => `<li role="option" id="cat-opt-${k}" data-k="${k}" aria-selected="false">${c.cat}</li>`).join("");
const opts = [...catList.querySelectorAll("[role=option]")];
let focusIdx = 0;
function focusOpt(k) {
  focusIdx = (k + opts.length) % opts.length;
  opts.forEach((o, n) => o.classList.toggle("focus", n === focusIdx));
  catList.setAttribute("aria-activedescendant", opts[focusIdx].id);
  opts[focusIdx].scrollIntoView({ block: "nearest" });
}
function openCats() {
  catList.hidden = false; catBtn.setAttribute("aria-expanded", "true");
  focusOpt(curCat); catList.focus();
}
function closeCats(refocus) {
  catList.hidden = true; catBtn.setAttribute("aria-expanded", "false");
  if (refocus) catBtn.focus();
}
function pickCat(k) {
  closeCats(true);
  if (k !== curCat) showCat(k);
}
catBtn.addEventListener("click", () => catList.hidden ? openCats() : closeCats(false));
catBtn.addEventListener("keydown", (e) => { if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); openCats(); } });
catList.addEventListener("click", (e) => { const o = e.target.closest("[role=option]"); if (o) pickCat(+o.dataset.k); });
catList.addEventListener("mousemove", (e) => { const o = e.target.closest("[role=option]"); if (o && +o.dataset.k !== focusIdx) focusOpt(+o.dataset.k); });
catList.addEventListener("keydown", (e) => {
  if (e.key === "ArrowDown") { e.preventDefault(); focusOpt(focusIdx + 1); }
  else if (e.key === "ArrowUp") { e.preventDefault(); focusOpt(focusIdx - 1); }
  else if (e.key === "Home") { e.preventDefault(); focusOpt(0); }
  else if (e.key === "End") { e.preventDefault(); focusOpt(opts.length - 1); }
  else if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pickCat(focusIdx); }
  else if (e.key === "Escape" || e.key === "Tab") { closeCats(e.key === "Escape"); }
});
document.addEventListener("click", (e) => { if (!catList.hidden && !e.target.closest("#catpick")) closeCats(false); });

showCat(0, false);

function bump(id, d) {
  qty[id] = Math.max(0, (qty[id] || 0) + d);
  const row = carta.querySelector(`[data-id="${id}"]`);
  if (row) {
    row.classList.toggle("in", qty[id] > 0);
    row.querySelector(".add").hidden = qty[id] > 0;
    row.querySelector(".step").hidden = qty[id] === 0;
    row.querySelector("output").textContent = qty[id];
    if (d > 0 && qty[id] === 1) row.querySelector('[data-d="1"]').focus();
    if (qty[id] === 0) row.querySelector(".add").focus();
  }
  render();
}
carta.addEventListener("click", (e) => {
  const row = e.target.closest(".dish"); if (!row) return;
  if (e.target.closest(".add")) bump(row.dataset.id, 1);
  const s = e.target.closest("[data-d]"); if (s) bump(row.dataset.id, +s.dataset.d);
});

/* ====== PEDIDO → WHATSAPP ====== */
const send = $("#send");
function lines() { return Object.keys(qty).filter(k => qty[k] > 0).map(k => ({ ...byId[k], q: qty[k] })); }
function render() {
  const L = lines();
  const total = L.reduce((a, i) => a + i.p * i.q, 0);
  const count = L.reduce((a, i) => a + i.q, 0);
  $("#lines").innerHTML = L.map(i => `<li><b>${i.q}× ${i.n}</b><span>${money(i.p * i.q)}</span></li>`).join("");
  $("#empty").hidden = L.length > 0;
  $("#total").textContent = money(total);
  const fab = $("#fab-n"); fab.hidden = count === 0; fab.textContent = count;
  send.setAttribute("aria-disabled", L.length ? "false" : "true");
  const modo = document.querySelector('input[name="modo"]:checked').value;
  const dir = $("#dir").value.trim(), nombre = $("#nombre").value.trim(), notas = $("#notas").value.trim();
  let msg = "Hola Burgers 420! Quiero hacer un pedido:\n\n" + L.map(i => `• ${i.q}x ${i.n} — ${money(i.p * i.q)}`).join("\n") + `\n\nTotal: ${money(total)}`;
  if (nombre) msg += `\nNombre: ${nombre}`;
  msg += `\nModalidad: ${modo}`;
  if (modo === "Delivery" && dir) msg += `\nDirección: ${dir}`;
  if (notas) msg += `\nAclaraciones: ${notas}`;
  send.href = L.length ? WA + "?text=" + encodeURIComponent(msg) : "#pedido";
}
send.addEventListener("click", (e) => { if (send.getAttribute("aria-disabled") === "true") e.preventDefault(); });
["nombre", "dir", "notas"].forEach(id => $("#" + id).addEventListener("input", render));
document.querySelectorAll('input[name="modo"]').forEach(r => r.addEventListener("change", () => {
  $("#dirwrap").hidden = document.querySelector('input[name="modo"]:checked').value !== "Delivery";
  render();
}));
render();

/* hero CTA genérico */
document.querySelector('.hero .btn[href="#pedido"]').addEventListener("click", () => {});

/* ====== RESEÑAS, INFO, MAPS ====== */
$("#cards").innerHTML = REVIEWS.map(r => `
  <article class="card">
    <div class="stars" aria-label="5 de 5">★★★★★</div>
    <q>${r.t}</q>
    <footer><span>${r.a}</span><span class="sample">Ejemplo</span></footer>
  </article>`).join("");
$("#i-dir").innerHTML = `${CONFIG.direccion}<small>Mirá cómo llegar en el mapa</small>`;
$("#i-hours").innerHTML = CONFIG.horarios.map(h => `<span>${h[0]}</span><span>${h[1]}</span>`).join("");
$("#i-wa").textContent = CONFIG.whatsappVisible;
$("#maps-open").href = MAPS; $("#maps-rev").href = MAPS;

/* ticker */
const phrase = '<span>¡No tenemos límites!</span><i>•</i><span>Burgers 420</span><i>•</i><span>Pedí por WhatsApp</span><i>•</i><span>Barra de tragos</span><i>•</i>';
$("#tick").innerHTML = phrase.repeat(6);

/* scroll-spy del menú */
const links = [...document.querySelectorAll("#nav a")];
const io = new IntersectionObserver((es) => es.forEach(e => {
  if (e.isIntersecting) links.forEach(a => a.classList.toggle("on", a.getAttribute("href") === "#" + e.target.id));
}), { rootMargin: "-40% 0px -55% 0px" });
["inicio", "menu", "pedido", "lugar", "resenas", "info"].forEach(id => { const el = document.getElementById(id); if (el) io.observe(el); });

/* ====== ANIMACIONES (GSAP + ScrollTrigger) ====== */
const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (window.gsap && !calm) {
  gsap.registerPlugin(ScrollTrigger);
  gsap.from("[data-hero]", { y: 34, opacity: 0, duration: .8, stagger: .12, ease: "power3.out" });
  gsap.from("[data-hero-pic]", { x: 60, opacity: 0, duration: 1, ease: "power3.out", delay: .2 });
  gsap.from(".pnl", { y: 60, opacity: 0, duration: .8, stagger: .12, ease: "power3.out", delay: .5 });
  gsap.to("[data-hero-pic] img", { yPercent: -6, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
  /* parpadeo de neón en el 420 */
  const fl = gsap.timeline({ repeat: -1, repeatDelay: 3.5 });
  fl.to("#n420", { opacity: .35, duration: .05 }).to("#n420", { opacity: 1, duration: .05 })
    .to("#n420", { opacity: .5, duration: .04 }).to("#n420", { opacity: 1, duration: .08 });
  gsap.utils.toArray(".h2, .eyebrow, .lead").forEach(el => gsap.from(el, { y: 30, opacity: 0, duration: .8, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 90%", once: true } }));
  ScrollTrigger.batch("#carta .dish", { start: "top 92%", once: true, onEnter: (b) => gsap.from(b, { y: 40, opacity: 0, duration: .6, stagger: .08, ease: "power2.out", clearProps: "all" }) });
  gsap.from(".order", { y: 50, opacity: 0, duration: .9, ease: "power3.out", scrollTrigger: { trigger: ".order", start: "top 92%", once: true } });
  gsap.from(".gal figure", { y: 70, opacity: 0, duration: .9, stagger: .18, ease: "power3.out", scrollTrigger: { trigger: ".gal", start: "top 85%", once: true } });
  gsap.from(".card", { y: 50, opacity: 0, duration: .8, stagger: .15, ease: "power3.out", scrollTrigger: { trigger: ".cards", start: "top 88%", once: true } });
  gsap.from(".fact", { x: -40, opacity: 0, duration: .7, stagger: .12, ease: "power2.out", scrollTrigger: { trigger: ".facts", start: "top 88%", once: true } });
  gsap.from(".map", { scale: .94, opacity: 0, duration: .9, ease: "power3.out", scrollTrigger: { trigger: ".map", start: "top 90%", once: true } });
}
