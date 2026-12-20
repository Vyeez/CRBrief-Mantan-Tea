document.addEventListener('DOMContentLoaded', () => {
  // 1. Print / Export PDF Button
  const printBtn = document.getElementById('btnPrintPdf');
  if (printBtn) {
    printBtn.addEventListener('click', () => window.print());
  }

  // 2. Copy HEX Color Swatches
  document.querySelectorAll('.swatch-card[data-hex]').forEach((card) => {
    card.addEventListener('click', async () => {
      const hex = card.getAttribute('data-hex');
      if (!hex) return;
      try {
        await navigator.clipboard.writeText(hex);
        const roleEl = card.querySelector('.swatch-role');
        if (roleEl) {
          const prev = roleEl.textContent;
          roleEl.textContent = `Tersalin: ${hex}`;
          setTimeout(() => {
            roleEl.textContent = prev;
          }, 1400);
        }
      } catch {
        // Fallback ignored when clipboard is unavailable
      }
    });
  });

  // 3. Filter 15 Supporting Media
  const filterBtns = document.querySelectorAll('#mediaFilterBar .filter-btn');
  const mediaCards = document.querySelectorAll('#mediaGrid .media-card');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-filter');
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      mediaCards.forEach((card) => {
        const cat = card.getAttribute('data-cat');
        if (filter === 'all' || cat === filter) {
          card.style.display = 'flex';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  // 4. Lightbox for Uncompressed Canva PNGs
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxClose = document.getElementById('lightboxClose');

  document.querySelectorAll('.media-thumb').forEach((thumb) => {
    thumb.addEventListener('click', () => {
      const img = thumb.querySelector('img');
      const title = thumb.getAttribute('data-title') || '';
      if (!img || !lightbox || !lightboxImg || !lightboxCaption) return;
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
      lightboxCaption.textContent = title;
      lightbox.classList.add('open');
    });
  });

  const closeLightbox = () => {
    if (lightbox) lightbox.classList.remove('open');
  };

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLightbox();
  });
});
