/* ==========================================================
   IMAGE BASE — every image below is stored as a path relative to
   this folder. Point it at your own uploads folder (or CDN).
   ========================================================== */
const IMG_BASE = "https://kubrick.com.tw/upload/";
const img = p => IMG_BASE + p;

/* ==========================================================
   PRODUCT DATA — in Laravel this becomes a @foreach over your
   Product model; each card maps 1:1 to a Blade partial.
   ========================================================== */
const BELO_COLORS = ["products2_color/2604201545540000001.jpg", "products2_color/2604201545210000001.jpg", "products2_color/2604201546200000001.jpg", "products2_color/2604201546470000001.jpg", "products2_color/2604201547150000001.jpg"];
const SOLIS_COLORS = ["products_color/2208031830090000001.jpg", "products_color/2607311311570000001.jpg", "products_color/2607311309340000001.jpg"];

const PRODUCTS = {
    lights: [
        { href: "#", name: "BELO", price: "USD 300", code: "KB02-A", ratio: "16n20", front: "products2en/c_2604151108040000001.jpg", back: "products2en/c_2605151135370000002.jpg", colors: BELO_COLORS },
        { href: "#", name: "BELO", price: "USD 300", code: "KB02-A", ratio: "16n20", front: "products2en/c_2604151103160000001.jpg", back: "products2en/c_2605151130140000002.jpg", colors: BELO_COLORS },
        { href: "#", name: "BELO", price: "USD 300", code: "KB02-A", ratio: "16n20", front: "products2en/c_2604151119420000001.jpg", back: "products2en/c_2605151140020000002.jpg", colors: BELO_COLORS }
    ],
    fans: [
        { href: "#", name: "SOLIS 40", price: "USD 850", code: "40HSEF-D", ratio: "16n20", front: "productsen/c_2607211410320000001.jpg", back: "productsen/c_2607311439320000002.jpg", colors: SOLIS_COLORS },
        { href: "#", name: "SOLIS 40", price: "USD 850", code: "40HSEF-D", ratio: "16n20", front: "productsen/c_2607211610430000001.jpg", back: "productsen/c_2607311342220000002.jpg", colors: SOLIS_COLORS },
        { href: "#", name: "SOLIS 40", price: "USD 850", code: "40HSEF-D", ratio: "16n20", front: "productsen/c_2607232108560000001.jpg", back: "productsen/c_2607311325130000002.jpg", colors: SOLIS_COLORS },
        { href: "#", name: "SOLIS 40", price: "USD 850", code: "40HSE-D", ratio: "16n10", half: true, front: "productsen/d_26072013425700000015.jpg", back: "productsen/d_26073120271300000016.jpg", colors: SOLIS_COLORS },
        { href: "#", name: "SOLIS 40", price: "USD 850", code: "40HSE-D", ratio: "16n10", half: true, front: "productsen/d_26072016461400000015.jpg", back: "productsen/d_26072210442400000016.jpg", colors: SOLIS_COLORS }
    ],
    belo: [
        { href: "#", name: "BELO", price: "USD 300", code: "KB02-A", ratio: "16n16", half: true, front: "products2en/c_2604151117310000001.jpg", back: "products2en/c_2605151137360000002.jpg", colors: BELO_COLORS },
        { href: "#", name: "BELO", price: "USD 300", code: "KB02-A", ratio: "16n16", half: true, front: "products2en/c_2604151101160000001.jpg", back: "products2en/c_2605151129190000002.jpg", colors: BELO_COLORS }
    ],
    texture: [
        { href: "#", name: "WOODIE 50", price: "USD 850", code: "50HSDF", ratio: "16n16", half: true, front: "productsen/c_2603231713010000001.jpg", back: "productsen/c_2604061849480000002.jpg", colors: ["products_color/2207011325360000001.png", "products_color/2208111618120000001.png", "products_color/2604101815200000001.jpg"] },
        { href: "#", name: "PADERA 60", price: "USD 900", code: "60LP31-L", ratio: "16n16", half: true, front: "productsen/c_2603231740400000001.jpg", back: "productsen/c_2603291946050000002.jpg", colors: ["products_color/2208121315190000001.png", "products_color/2604101815010000001.jpg", "products_color/2208121315190000001.png"] }
    ]
};

function face(p, src, cls) {
    const dots = p.colors.map(c => `<img src="${img(c)}" alt="">`).join("");
    return `
      <div class="ab ab-${p.ratio} face ${cls}">
        <img src="${img(src)}" alt="${p.name}">
        <div class="text"><h6>${p.name}</h6><h6>${p.price}</h6></div>
        <dl class="detail"><dt>${p.code}</dt><dd>${dots}</dd></dl>
      </div>`;
}

function cardHTML(p) {
    return `
    <div class="cell${p.half ? " c6" : ""}">
      <a href="${p.href}">
        ${face(p, p.front, "front")}
        <div class="face back" style="position:absolute;inset:0">${face(p, p.back, "")}</div>
      </a>
    </div>`;
}

document.querySelectorAll("[data-products]").forEach(el => {
    el.innerHTML = (PRODUCTS[el.dataset.products] || []).map(cardHTML).join("");
});

/* ---------- Plain images + banner backgrounds ---------- */
document.querySelectorAll("img[data-img]").forEach(i => { i.src = img(i.dataset.img); });

const mqMobile = window.matchMedia("(max-width: 1023px)");
function setBanners() {
    document.querySelectorAll("[data-banner]").forEach(b => {
        const [pc, mb] = b.dataset.banner.split("|");
        b.style.backgroundImage = `url('${img(mqMobile.matches ? mb : pc)}')`;
    });
}
setBanners();
mqMobile.addEventListener("change", setBanners);

/* ---------- Header: transparent over hero, solid after scroll ---------- */
const header = document.getElementById("header");
const topBtn = document.getElementById("top");
function onScroll() {
    const y = window.scrollY;
    header.classList.toggle("is-solid", y > 30);
    topBtn.style.display = y > window.innerHeight / 1.5 ? "grid" : "none";
}
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

/* ---------- Mobile menu ---------- */
const toggle = document.getElementById("menuToggle");
function setMenu(open) {
    document.body.classList.toggle("menu-open", open);
    document.body.classList.toggle("no-scroll", open);
    toggle.setAttribute("aria-expanded", open);
}
toggle.addEventListener("click", () => setMenu(!document.body.classList.contains("menu-open")));
document.querySelectorAll("#mainNav a").forEach(a => a.addEventListener("click", () => setMenu(false)));

/* ---------- Full-screen submenus ---------- */
const megas = document.querySelectorAll(".mega");
function closeMegas() {
    megas.forEach(m => m.classList.remove("is-open"));
    if (!document.body.classList.contains("menu-open")) document.body.classList.remove("no-scroll");
}
function openMega(name) {
    setMenu(false);
    megas.forEach(m => m.classList.remove("is-open"));
    document.getElementById("mega-" + name).classList.add("is-open");
    document.body.classList.add("no-scroll");
}
document.querySelectorAll("[data-mega]").forEach(btn => btn.addEventListener("click", () => openMega(btn.dataset.mega)));
document.querySelectorAll("[data-close]").forEach(b => b.addEventListener("click", closeMegas));

/* ---------- Change country ---------- */
const langFrame = document.getElementById("langFrame");
function setLang(open) {
    langFrame.classList.toggle("is-open", open);
    if (open) document.body.classList.add("no-scroll");
    else if (!document.querySelector(".mega.is-open") && !document.body.classList.contains("menu-open")) document.body.classList.remove("no-scroll");
}
document.querySelectorAll("[data-open-lang]").forEach(b => b.addEventListener("click", () => setLang(true)));
document.querySelector("[data-close-lang]").addEventListener("click", () => setLang(false));

document.addEventListener("keydown", e => {
    if (e.key === "Escape") { setLang(false); closeMegas(); setMenu(false); }
});

/* ---------- Back to top ---------- */
topBtn.addEventListener("click", e => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); });