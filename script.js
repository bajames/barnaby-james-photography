/* ============================================================
   Barnaby James Photography — Scripts
   ============================================================ */

// ── Photo list (used by gallery on index.html) ───────────────
const PHOTOS = [
  ...Array.from({ length: 9  }, (_, i) => `photos/photo-0${i + 1}.jpg`),
  ...Array.from({ length: 54 }, (_, i) => `photos/photo-0${i + 10}.jpg`),
];

// ── Featured prints (used by prints.html) ────────────────────
// Edit this list to choose which photos appear in the Prints shop.
const FEATURED_PRINTS = [
  { file: 'photos/photo-01.jpg',  label: 'No. 1'  },
  { file: 'photos/photo-010.jpg', label: 'No. 10' },
  { file: 'photos/photo-020.jpg', label: 'No. 20' },
  { file: 'photos/photo-030.jpg', label: 'No. 30' },
  { file: 'photos/photo-040.jpg', label: 'No. 40' },
  { file: 'photos/photo-050.jpg', label: 'No. 50' },
];

// ── Build gallery (index.html only) ─────────────────────────
for (let i = PHOTOS.length - 1; i > 0; i--) {
  const j = Math.floor(Math.random() * (i + 1));
  [PHOTOS[i], PHOTOS[j]] = [PHOTOS[j], PHOTOS[i]];
}

const galleryEl = document.getElementById('gallery');
if (galleryEl) {
  const frag = document.createDocumentFragment();
  PHOTOS.forEach((src, i) => {
    const item = document.createElement('div');
    item.className = 'gallery-item';
    item.dataset.index = i;

    const img = document.createElement('img');
    img.src     = src.replace('photos/', 'photos/thumbs/');
    img.alt     = `Photograph ${i + 1}`;
    img.loading = i < 12 ? 'eager' : 'lazy';
    img.decoding = 'async';

    const overlay = document.createElement('div');
    overlay.className = 'gallery-overlay';

    item.append(img, overlay);
    item.addEventListener('click', () => openLightbox(i));
    frag.appendChild(item);
  });
  galleryEl.appendChild(frag);
}

// ── Build prints grid (prints.html only) ────────────────────
const printsGridEl = document.getElementById('printsGrid');
if (printsGridEl) {
  const frag = document.createDocumentFragment();
  FEATURED_PRINTS.forEach(({ file, label }) => {
    const card = document.createElement('div');
    card.className = 'print-card';

    const img = document.createElement('img');
    img.src     = file;
    img.alt     = label;
    img.loading = 'lazy';

    const overlay = document.createElement('div');
    overlay.className = 'print-card-overlay';
    overlay.innerHTML = `
      <p class="print-card-label">${label}</p>
      <p class="print-card-from">From $45</p>
      <button class="print-card-btn">Order Print</button>
    `;
    overlay.querySelector('button').addEventListener('click', e => {
      e.stopPropagation();
      openOrderModal(file, label);
    });
    card.addEventListener('click', () => openOrderModal(file, label));

    card.append(img, overlay);
    frag.appendChild(card);
  });
  printsGridEl.appendChild(frag);
}

// ── Nav scroll effect ────────────────────────────────────────
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });

// ── Mobile menu ──────────────────────────────────────────────
function toggleMenu() {
  document.getElementById('navLinks').classList.toggle('open');
}
function closeMenu() {
  document.getElementById('navLinks').classList.remove('open');
}

// ── Lightbox (index.html only) ───────────────────────────────
let lbIndex = 0;

function openLightbox(index) {
  lbIndex = index;
  showLbImage(index);
  document.getElementById('lightbox').classList.add('open');
  document.addEventListener('keydown', lbKeyHandler);
}

function closeLightbox() {
  document.getElementById('lightbox').classList.remove('open');
  document.removeEventListener('keydown', lbKeyHandler);
}

function showLbImage(index) {
  const lbImg = document.getElementById('lb-img');
  lbImg.src   = PHOTOS[index];
  lbImg.alt   = `Photograph ${index + 1}`;
  document.getElementById('lb-caption').textContent = `${index + 1} / ${PHOTOS.length}`;
  lbIndex = index;
}

function lbNext() { showLbImage((lbIndex + 1) % PHOTOS.length); }
function lbPrev() { showLbImage((lbIndex - 1 + PHOTOS.length) % PHOTOS.length); }

function lbKeyHandler(e) {
  if (e.key === 'Escape')     closeLightbox();
  if (e.key === 'ArrowRight') lbNext();
  if (e.key === 'ArrowLeft')  lbPrev();
}

const lightboxEl = document.getElementById('lightbox');
if (lightboxEl) {
  lightboxEl.addEventListener('click', e => {
    if (e.target === e.currentTarget) closeLightbox();
  });
}

// ── Order modal (prints.html only) ──────────────────────────
function openOrderModal(photoSrc, photoLabel) {
  document.getElementById('modalPhoto').src              = photoSrc;
  document.getElementById('modalPhoto').alt              = photoLabel;
  document.getElementById('modalPhotoLabel').textContent = photoLabel;
  document.getElementById('orderPhotoInput').value       = photoLabel;
  document.getElementById('orderModal').classList.add('open');
  document.addEventListener('keydown', modalKeyHandler);
}

function closeOrderModal() {
  document.getElementById('orderModal').classList.remove('open');
  document.removeEventListener('keydown', modalKeyHandler);
}

function modalKeyHandler(e) {
  if (e.key === 'Escape') closeOrderModal();
}

const orderModalEl = document.getElementById('orderModal');
if (orderModalEl) {
  orderModalEl.addEventListener('click', e => {
    if (e.target === e.currentTarget) closeOrderModal();
  });
}

const orderFormEl = document.getElementById('orderForm');
if (orderFormEl) {
  orderFormEl.addEventListener('submit', () => {
    setTimeout(() => {
      document.getElementById('orderSuccess').classList.add('visible');
      orderFormEl.reset();
    }, 300);
  });
}

// ── Fade-in on scroll ────────────────────────────────────────
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity   = '1';
      entry.target.style.transform = 'translateY(0)';
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.08 });

document.querySelectorAll('.stat').forEach(el => {
  el.style.opacity   = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = 'opacity 0.55s ease, transform 0.55s ease';
  observer.observe(el);
});

// ── Contact form (index.html only) ──────────────────────────
function handleSubmit(e) {
  e.preventDefault();
  const success = document.getElementById('formSuccess');
  success.classList.add('visible');
  e.target.reset();
  setTimeout(() => success.classList.remove('visible'), 5000);
}
