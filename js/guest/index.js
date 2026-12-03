const FOTO_DEFAULT = "/ukm-taekwondo-polije/assets/images/kegiatan.jpeg";

const prestasi = [
  { judul: "Piagam", event: "Kejuaraan Taekwondo Jawa Timur", tahun: 2025, level: "Regional", medali: "Emas", foto: "../assets/images/Podium5.jpeg" },
  { judul: "Piagam", event: "Kejuaraan Taekwondo Jawa Timur", tahun: 2025, level: "Regional", medali: "Emas", foto: "../assets/images/Podium4.jpeg" },
  { judul: "Piagam", event: "Kejuaraan Taekwondo Jawa Timur", tahun: 2025, level: "Regional", medali: "Emas", foto: "../assets/images/Podium3.jpeg" },
];

const PER_PAGE = 3;
let filter = "Semua";
let shown = PER_PAGE;

const grid = document.getElementById("prestasiGrid");
const moreBtn = document.getElementById("prestasiMore");

// ====== SCROLL REVEAL ======
const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const el = e.target;
      el.style.transitionDelay = (el.dataset.delay || 0) + "ms";
      el.classList.add("in");
      el.addEventListener(
        "transitionend",
        () => {
          el.classList.remove("reveal", "in");
          el.style.transitionDelay = "";
        },
        { once: true },
      );
      io.unobserve(el);
    });
  },
  { threshold: 0.15 },
);
const observe = (root = document) => root.querySelectorAll(".reveal:not(.in)").forEach((el) => io.observe(el));

// ====== RENDER PRESTASI ======
function renderPrestasi() {
  const list = prestasi.filter((p) => filter === "Semua" || p.level.trim() === filter);

  if (list.length === 0) {
    grid.innerHTML = `
      <div class="prestasi-empty">
        <p class="prestasi-empty-title">Belum ada data yang sesuai</p>
        <p class="prestasi-empty-desc">Prestasi kategori ${filter} akan segera ditambahkan.</p>
      </div>`;
    moreBtn.style.display = "none";
    return;
  }

  grid.innerHTML = list
    .slice(0, shown)
    .map(
      (p, i) => `
      <article class="prestasi-card reveal" data-delay="${(i % 3) * 100}">
        <div class="prestasi-photo">
          <img src="${p.foto || FOTO_DEFAULT}" alt="${p.judul}" loading="lazy" />
          <span class="medal medal-${p.medali.toLowerCase()}">${p.medali}</span>
        </div>
        <div class="prestasi-body">
          <h4>${p.judul}</h4>
          <p>${p.event}</p>
          <div class="meta"><span>${p.tahun}</span><span class="tag">${p.level}</span></div>
        </div>
      </article>`,
    )
    .join("");

  moreBtn.style.display = list.length > shown ? "inline-block" : "none";
  observe(grid);
}

document.getElementById("prestasiFilter").addEventListener("click", (e) => {
  const btn = e.target.closest(".chip");
  if (!btn) return;
  document.querySelectorAll(".chip").forEach((c) => c.classList.remove("active"));
  btn.classList.add("active");
  filter = btn.dataset.filter;
  shown = PER_PAGE;
  renderPrestasi();
});

moreBtn.addEventListener("click", () => {
  shown += PER_PAGE;
  renderPrestasi();
});

// ====== COUNTER ANGKA ======
const counterIO = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const el = e.target;
      const target = +el.dataset.count;
      const start = performance.now();
      const dur = 1500;
      const tick = (now) => {
        const t = Math.min((now - start) / dur, 1);
        el.textContent = Math.round(target * (1 - Math.pow(1 - t, 3)));
        if (t < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
      counterIO.unobserve(el);
    });
  },
  { threshold: 0.6 },
);
document.querySelectorAll("[data-count]").forEach((el) => counterIO.observe(el));

// ====== LIGHTBOX GALERI (dengan deskripsi) ======
(() => {
  const lightbox = document.getElementById("lightbox");
  const lbImg = document.getElementById("lightboxImg");
  const lbTitle = document.getElementById("lightboxTitle");
  const lbDesc = document.getElementById("lightboxDesc");
  const lbClose = document.getElementById("lightboxClose");
  let lastFocused = null;

  function openLightbox(item) {
    const img = item.querySelector("img");
    lbImg.src = img.currentSrc || img.src;
    lbImg.alt = img.alt;
    lbTitle.textContent = item.dataset.title || "";
    lbDesc.textContent = item.dataset.desc || "";
    lastFocused = item;
    lightbox.classList.add("open");
    document.body.style.overflow = "hidden";
    lbClose.focus();
  }

  function closeLightbox() {
    lightbox.classList.remove("open");
    document.body.style.overflow = "";
    if (lastFocused) lastFocused.focus();
  }

  document.querySelectorAll(".gallery-item").forEach((item) => {
    item.addEventListener("click", () => openLightbox(item));
  });

  lbClose.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox(); // klik area gelap
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeLightbox();
  });
})();

// ====== TOMBOL KE ATAS ======
const toTop = document.getElementById("toTop");
window.addEventListener("scroll", () => toTop.classList.toggle("show", window.scrollY > 400), { passive: true });
toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

// ====== START ======
renderPrestasi();
observe();
