/* ====== DATOS EDITABLES ====== */
const CONFIG = {
  whatsapp: "5490000000000",          // número con código de país, sin + ni espacios
  whatsappVisible: "+54 9 00 0000-0000",
  direccion: "Dirección del local (completar)",
  mapsUrl: "https://www.google.com/maps/place/Burgers+420/@-30.7266699,-64.8063739,18z/data=!4m12!1m2!2m1!1sRestaurantes!3m8!1s0x942dc3003b74c14f:0x7c36a488a8f0c684!8m2!3d-30.7266699!4d-64.8041208!9m1!1b1!15sCgxSZXN0YXVyYW50ZXNaDiIMcmVzdGF1cmFudGVzkgEUaGFtYnVyZ2VyX3Jlc3RhdXJhbnSaAURDaTlEUVVsUlFVTnZaRU5vZEhsalJqbHZUMjVTY0ZKc1FuVmxSWGhhVGxjeFdWUkdiR2hOTURGS1pGaG9iMUV3UlJBQuABAPoBBAgfECQ!16s%2Fg%2F11yk5y5fsm?entry=ttu&g_ep=EgoyMDI2MTEwOC4wIKXMDSoASAFQAw%3D%3D",
  horarios: [["Lunes a jueves", "19:00 – 00:00"], ["Viernes y sábado", "19:00 – 02:00"], ["Domingo", "19:00 – 00:00"]]
};
const MENU = [
  { cat: "Hamburguesas", items: [
    { id: "b1", n: "Clásica 420", d: "Doble carne, cheddar, lechuga, tomate y salsa de la casa en pan de brioche.", p: 9500 },
    { id: "b2", n: "Crispy Chicken", d: "Pollo crujiente, huevo, queso, lechuga y tomate.", p: 10200 },
    { id: "b3", n: "Bacon Lovers", d: "Carne smash, panceta crocante, cheddar y barbacoa.", p: 11000 },
    { id: "b4", n: "Fuego 420", d: "Carne, jalapeños, pepper jack y salsa picante.", p: 10500 },
    { id: "b5", n: "Veggie 420", d: "Medallón de garbanzos, rúcula, tomate y mayo de ajo.", p: 9800 }
  ]},
  { cat: "Papas y extras", items: [
    { id: "p1", n: "Papas rústicas", d: "Bastones dorados con sal y especias.", p: 4500 },
    { id: "p2", n: "Papas con cheddar y panceta", d: "Gratinadas con cheddar y panceta.", p: 6500 },
    { id: "p3", n: "Aros de cebolla", d: "Rebozados y crocantes.", p: 5000 }
  ]},
  { cat: "Bebidas", items: [
    { id: "d1", n: "Gaseosa 500 ml", d: "Línea a elección.", p: 2500 },
    { id: "d2", n: "Cerveza artesanal", d: "Pinta bien fría.", p: 4500 },
    { id: "d3", n: "Copa de espumante", d: "Brut, servida helada.", p: 4000 },
    { id: "d4", n: "Trago de la casa", d: "Consultá el del día.", p: 6000 }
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
carta.innerHTML = MENU.map(c => `
  <h3 class="cat">${c.cat}</h3>
  ${c.items.map(i => `
    <div class="item" data-id="${i.id}">
      <div><h3>${i.n}</h3><p>${i.d}</p></div>
      <div class="price">${money(i.p)}</div>
      <div class="ctl">
        <button class="add" type="button" aria-label="Agregar ${i.n}">Agregar</button>
        <div class="step" hidden>
          <button type="button" data-d="-1" aria-label="Quitar uno">−</button>
          <output aria-live="polite">0</output>
          <button type="button" data-d="1" aria-label="Sumar uno">+</button>
        </div>
      </div>
    </div>`).join("")}
`).join("");

function bump(id, d) {
  qty[id] = Math.max(0, (qty[id] || 0) + d);
  const row = carta.querySelector(`[data-id="${id}"]`);
  row.querySelector(".add").hidden = qty[id] > 0;
  row.querySelector(".step").hidden = qty[id] === 0;
  row.querySelector("output").textContent = qty[id];
  render();
}
carta.addEventListener("click", (e) => {
  const row = e.target.closest(".item"); if (!row) return;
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
  ScrollTrigger.batch(".item", { start: "top 92%", once: true, onEnter: (b) => gsap.from(b, { x: -30, opacity: 0, duration: .6, stagger: .08, ease: "power2.out" }) });
  gsap.from(".order", { y: 50, opacity: 0, duration: .9, ease: "power3.out", scrollTrigger: { trigger: ".order", start: "top 92%", once: true } });
  gsap.from(".gal figure", { y: 70, opacity: 0, duration: .9, stagger: .18, ease: "power3.out", scrollTrigger: { trigger: ".gal", start: "top 85%", once: true } });
  gsap.from(".card", { y: 50, opacity: 0, duration: .8, stagger: .15, ease: "power3.out", scrollTrigger: { trigger: ".cards", start: "top 88%", once: true } });
  gsap.from(".fact", { x: -40, opacity: 0, duration: .7, stagger: .12, ease: "power2.out", scrollTrigger: { trigger: ".facts", start: "top 88%", once: true } });
  gsap.from(".map", { scale: .94, opacity: 0, duration: .9, ease: "power3.out", scrollTrigger: { trigger: ".map", start: "top 90%", once: true } });
}
