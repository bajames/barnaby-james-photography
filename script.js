/* ============================================================
   Barnaby James Photography — Scripts
   ============================================================ */

// ── Photo list ───────────────────────────────────────────────
// Matches the filenames on disk: photo-01..09, photo-010..063
const PHOTOS = [
  ...Array.from({ length: 9  }, (_, i) => `photos/photo-0${i + 1}.jpg`),
  ...Array.from({ length: 54 }, (_, i) => `photos/photo-0${i + 10}.jpg`),
];

// ── Build gallery ────────────────────────────────────────────
(function buildGallery() {
  const gallery = document.getElementById('gallery');
  const frag = document.createDocumentFragment();

  PHOTOS.forEach((src, i) => {
    const item = document.createElement('div');
    item.className = 'gallery-item';
    item.dataset.index = i;

    const img = document.createElement('img');
    img.src = src;
    img.alt = `Photograph ${i + 1}`;
    img.loading = i < 12 ? 'eager' : 'lazy';
    img.decoding = 'async';

    const overlay = document.createElement('div');
    overlay.className = 'gallery-overlay';

    item.append(img, overlay);
    item.addEventListener('click', () => openLightbox(i));
    frag.appendChild(item);
  });

  gallery.appendChild(frag);
})();

// ── Featured prints ──────────────────────────────────────────
// Edit this list to choose which photos appear in the Prints shop.
const FEATURED_PRINTS = [
  { file: 'photos/photo-01.jpg',  label: 'No. 1'  },
  { file: 'photos/photo-010.jpg', label: 'No. 10' },
  { file: 'photos/photo-020.jpg', label: 'No. 20' },
  { file: 'photos/photo-030.jpg', label: 'No. 30' },
  { file: 'photos/photo-040.jpg', label: 'No. 40' },
  { file: 'photos/photo-050.jpg', label: 'No. 50' },
];

(function buildPrints() {
  const grid = document.getElementById('printsGrid');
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

  grid.appendChild(frag);
})();

// ── Order modal ──────────────────────────────────────────────
function openOrderModal(photoSrc, photoLabel) {
  document.getElementById('modalPhoto').src        = photoSrc;
  document.getElementById('modalPhoto').alt        = photoLabel;
  document.getElementById('modalPhotoLabel').textContent = photoLabel;
  document.getElementById('orderPhotoInput').value = photoLabel;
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

document.getElementById('orderModal').addEventListener('click', e => {
  if (e.target === e.currentTarget) closeOrderModal();
});

document.getElementById('orderForm').addEventListener('submit', e => {
  const action = e.target.action;
  if (action.includes('YOUR_FORM_ID')) {
    e.preventDefault();
    document.getElementById('orderSuccess').classList.add('visible');
    e.target.reset();
    setTimeout(() => document.getElementById('orderSuccess').classList.remove('visible'), 5000);
  }
  // If a real Formspree ID is set, the form submits normally
});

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

// ── Lightbox ─────────────────────────────────────────────────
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

document.getElementById('lightbox').addEventListener('click', e => {
  if (e.target === e.currentTarget) closeLightbox();
});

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

document.querySelectorAll('.service-card, .stat').forEach(el => {
  el.style.opacity   = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = 'opacity 0.55s ease, transform 0.55s ease';
  observer.observe(el);
});

// ── Contact form ─────────────────────────────────────────────
function handleSubmit(e) {
  e.preventDefault();
  const success = document.getElementById('formSuccess');
  success.classList.add('visible');
  e.target.reset();
  setTimeout(() => success.classList.remove('visible'), 5000);
}
