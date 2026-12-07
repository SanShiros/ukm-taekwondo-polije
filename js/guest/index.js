/* ╔══════════════════════════════════════════════════════════════╗
   ║  PETA KODE SS (cocok dengan index.html dan index.css)        ║
   ║                                                              ║
   ║  [SS-01] Navbar (hamburger + menu aktif) → bagian paling    ║
   ║                                            bawah file       ║
   ║  [SS-10] Counter angka 20+ / 100+        → bagian 4         ║
   ║  [SS-11] Data, render, filter prestasi   → bagian 1, 3      ║
   ║  [SS-13] Lightbox (dibuka dari SS-12)    → bagian 5         ║
   ║  [SS-13] Tombol ke atas                  → bagian 6         ║
   ║  Global: scroll reveal                   → bagian 2         ║
   ║          (dipakai SS-03, 04, 06, 07, 08, 09, 11, 12)        ║
   ╚══════════════════════════════════════════════════════════════╝ */

/* ╔══════════════════════════════════════════════════════════╗
   ║  [SS-11] PRESTASI: DATA & PENGATURAN                     ║
   ║  Ubah di sini: daftar kartu piagam (array "prestasi"),   ║
   ║  jumlah kartu per halaman (PER_PAGE)                     ║
   ║  Menambah prestasi = tambah 1 baris { ... } di array     ║
   ╚══════════════════════════════════════════════════════════╝ */
const FOTO_DEFAULT = "/ukm-taekwondo-polije/assets/images/kegiatan.jpeg";

const prestasi = [
  { judul: "Piagam", event: "Kejuaraan Taekwondo Jawa Timur", tahun: 2025, level: "Regional", medali: "Emas", foto: "../assets/images/Podium5.jpeg" },
  { judul: "Piagam", event: "Kejuaraan Taekwondo Jawa Timur", tahun: 2025, level: "Regional", medali: "Emas", foto: "../assets/images/Podium4.jpeg" },
  { judul: "Piagam", event: "Kejuaraan Taekwondo Jawa Timur", tahun: 2025, level: "Regional", medali: "Emas", foto: "../assets/images/Podium3.jpeg" },
];

const PER_PAGE = 4;
let filter = "Semua";
let shown = PER_PAGE;

const grid = document.getElementById("prestasiGrid");
const moreBtn = document.getElementById("prestasiMore");
/* ══════════════════ /SS-11 DATA & PENGATURAN ══════════════════ */

/* ╔══════════════════════════════════════════════════════════╗
   ║  [GLOBAL] SCROLL REVEAL                                  ║
   ║  Elemen ber-class "reveal" muncul pelan saat di-scroll   ║
   ║  Dipakai di: SS-03, 04, 06, 07, 08, 09, 10, 11, 12       ║
   ╚══════════════════════════════════════════════════════════╝ */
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
/* ══════════════════ /GLOBAL SCROLL REVEAL ══════════════════ */

/* ╔══════════════════════════════════════════════════════════╗
   ║  [SS-11] PRESTASI: RENDER KARTU, FILTER, LIHAT LEBIH     ║
   ║  Ubah di sini: isi kartu piagam, pesan saat data kosong  ║
   ║  ("Belum ada data yang sesuai"), logika tombol filter    ║
   ╚══════════════════════════════════════════════════════════╝ */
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

// klik tombol filter (Semua / Nasional / Regional / Kampus)
document.getElementById("prestasiFilter").addEventListener("click", (e) => {
  const btn = e.target.closest(".chip");
  if (!btn) return;
  document.querySelectorAll(".chip").forEach((c) => c.classList.remove("active"));
  btn.classList.add("active");
  filter = btn.dataset.filter;
  shown = PER_PAGE;
  renderPrestasi();
});

// klik tombol "Lihat lebih banyak"
moreBtn.addEventListener("click", () => {
  shown += PER_PAGE;
  renderPrestasi();
});
/* ══════════════════ /SS-11 RENDER, FILTER, LIHAT LEBIH ══════════════════ */

/* ╔══════════════════════════════════════════════════════════╗
   ║  [SS-10] COUNTER ANGKA (20+ Medali, 100+ Anggota)        ║
   ║  Angka target diatur di HTML lewat data-count="..."      ║
   ║  Durasi hitung ada di variabel "dur" (ms)                ║
   ╚══════════════════════════════════════════════════════════╝ */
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
/* ══════════════════ /SS-10 COUNTER ANGKA ══════════════════ */

/* ╔══════════════════════════════════════════════════════════╗
   ║  [SS-13] LIGHTBOX GALERI (POPUP FOTO + KETERANGAN)       ║
   ║  Dibuka dengan klik foto di SS-12 (galeri)               ║
   ║  Judul & keterangan diambil dari data-title / data-desc  ║
   ║  di HTML. Ditutup: tombol X, klik area gelap, atau Esc   ║
   ╚══════════════════════════════════════════════════════════╝ */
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
/* ══════════════════ /SS-13 LIGHTBOX ══════════════════ */

/* ╔══════════════════════════════════════════════════════════╗
   ║  [SS-13] TOMBOL KE ATAS (panah ↑ pojok kanan bawah)      ║
   ║  Muncul setelah scroll lebih dari 400px                  ║
   ╚══════════════════════════════════════════════════════════╝ */
// ====== TOMBOL KE ATAS ======
const toTop = document.getElementById("toTop");
window.addEventListener("scroll", () => toTop.classList.toggle("show", window.scrollY > 400), { passive: true });
toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
/* ══════════════════ /SS-13 TOMBOL KE ATAS ══════════════════ */

/* ╔══════════════════════════════════════════════════════════╗
   ║  [GLOBAL] START                                          ║
   ║  Jalankan render prestasi + aktifkan scroll reveal       ║
   ╚══════════════════════════════════════════════════════════╝ */
// ====== START ======
renderPrestasi();
observe();
/* ══════════════════ /GLOBAL START ══════════════════ */

/* ╔══════════════════════════════════════════════════════════╗
   ║  [SS-01] NAVBAR: HAMBURGER & PENANDA MENU AKTIF          ║
   ║  Hamburger = buka/tutup menu di HP                       ║
   ║  Garis merah di bawah menu mengikuti bagian yang dilihat ║
   ╚══════════════════════════════════════════════════════════╝ */
document.addEventListener("DOMContentLoaded", () => {
  const hamburger = document.getElementById("hamburger");
  const navContent = document.getElementById("nav-content");
  const links = document.querySelectorAll('.navbar-menu a[href^="#"]');
  const indicator = document.querySelector(".nav-indicator");

  hamburger.addEventListener("click", () => navContent.classList.toggle("active"));
  links.forEach((a) => a.addEventListener("click", () => navContent.classList.remove("active")));

  function moveIndicator() {
    const active = document.querySelector(".navbar-menu a.active");
    if (!active) return;
    indicator.style.width = active.offsetWidth + "px";
    indicator.style.transform = `translateX(${active.offsetLeft}px)`;
  }

  function setActive(id) {
    links.forEach((l) => l.classList.toggle("active", l.getAttribute("href") === "#" + id));
    moveIndicator();
  }

  const spy = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) setActive(e.target.id);
      });
    },
    {
      rootMargin: "-45% 0px -50% 0px",
    },
  );

  links.forEach((a) => {
    const target = document.querySelector(a.getAttribute("href"));
    if (target) spy.observe(target);
  });

  moveIndicator();
  window.addEventListener("load", moveIndicator); // setelah font selesai dimuat
  window.addEventListener("resize", moveIndicator);
});
/* ══════════════════ /SS-01 NAVBAR ══════════════════ */
