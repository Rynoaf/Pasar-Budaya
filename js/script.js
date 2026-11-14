/* ============================================
   PASAR BUDAYA NUSANTARA - INTERACTIONS
   ============================================ */

// ===== 1. MOBILE MENU TOGGLE =====
function toggleMenu() {
  document.getElementById("navLinks").classList.toggle("open");
}

// ===== 2. MODAL GALERI =====
function bukaModal(el) {
  const modal = document.getElementById("modal");
  const modalImg = document.getElementById("modalImg");
  const img = el.querySelector("img");
  modal.classList.add("active");
  modalImg.src = img.src;
  modalImg.alt = img.alt;
}
function tutupModal() {
  document.getElementById("modal").classList.remove("active");
}
// Tutup modal dengan klik background atau ESC
document.getElementById("modal").addEventListener("click", function (e) {
  if (e.target === this) tutupModal();
});
document.addEventListener("keydown", function (e) {
  if (e.key === "Escape") tutupModal();
});

// ===== 3. FORM RESERVASI =====
document
  .getElementById("formReservasi")
  .addEventListener("submit", function (e) {
    e.preventDefault();
    const nama = document.getElementById("nama").value.trim();
    const tgl = document.getElementById("tgl").value;
    const dest = document.getElementById("destinasi").value;
    const hasil = document.getElementById("hasilReservasi");

    // Format tanggal Indonesia
    const tglFormatted = new Date(tgl).toLocaleDateString("id-ID", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    });

    hasil.innerHTML = `✅ Terima kasih <b>${nama}</b>!<br>Reservasi ke <b>${dest}</b> pada <b>${tglFormatted}</b> berhasil dikirim.`;
    hasil.classList.add("show");
    this.reset();

    // Auto hide setelah 8 detik
    setTimeout(() => hasil.classList.remove("show"), 8000);
    hasil.scrollIntoView({ behavior: "smooth", block: "center" });
  });

// ===== 4. SMOOTH SCROLL NAVBAR =====
document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", function (e) {
    const href = this.getAttribute("href");
    if (href.startsWith("#")) {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        document.getElementById("navLinks").classList.remove("open");
      }
    }
  });
});

// ===== 5. ANIMASI COUNTER ANGKA =====
function animateCounter(el) {
  const target = parseInt(el.dataset.target);
  const suffix = el.dataset.suffix || "";
  const isDecimal = el.dataset.decimal === "true";
  const duration = 1800;
  const steps = 60;
  const increment = target / steps;
  let current = 0;
  let step = 0;

  const timer = setInterval(() => {
    step++;
    current = Math.min(target, increment * step);
    if (isDecimal) {
      el.textContent = (current / 10).toFixed(1) + "★";
    } else {
      el.textContent = Math.floor(current).toLocaleString("id-ID") + suffix;
    }
    if (step >= steps) {
      clearInterval(timer);
      if (isDecimal) {
        el.textContent = (target / 10).toFixed(1) + "★";
      } else {
        el.textContent = target.toLocaleString("id-ID") + suffix;
      }
    }
  }, duration / steps);
}

// Jalankan counter saat elemen terlihat
const statObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        statObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.5 },
);

document
  .querySelectorAll(".stat-number")
  .forEach((el) => statObserver.observe(el));

// ===== 6. NAVBAR SHRINK SAAT SCROLL =====
let lastScroll = 0;
window.addEventListener("scroll", () => {
  const navbar = document.getElementById("navbar");
  const currentScroll = window.pageYOffset;
  if (currentScroll > 100) {
    navbar.style.padding = "0";
    navbar.style.boxShadow = "0 2px 20px rgba(0,0,0,.4)";
  } else {
    navbar.style.padding = "";
    navbar.style.boxShadow = "";
  }
  lastScroll = currentScroll;
});

// ===== 7. LOG CONSOLE (untuk laporan pengembangan) =====
console.log(
  "%c🌏 Pasar Budaya Nusantara",
  "font-size: 18px; color: #c9a227; font-weight: bold;",
);
console.log(
  "%cWebsite wisata belanja budaya — UTS Web Design TAIE-25",
  "color: #6b3e26;",
);
