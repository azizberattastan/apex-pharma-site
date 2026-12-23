// Ürün görselleri: tıklayınca büyük açılır. Ok tuşları, parmakla kaydırma ve Esc çalışır.
// Ana sayfada ürün penceresindeki görseller ([data-zoom]), ürün sayfalarında galeri (.pp-gallery) kullanır.
(() => {
  let lb, imgEl, capEl, cntEl, prevBtn, nextBtn;
  let items = [], idx = 0, lastFocus = null, prevOverflow = '';

  function build() {
    lb = document.createElement('div');
    lb.className = 'lb';
    lb.setAttribute('role', 'dialog');
    lb.setAttribute('aria-modal', 'true');
    lb.setAttribute('aria-label', 'Ürün görseli');
    lb.innerHTML = `
      <button class="lb-x" type="button" aria-label="Kapat">×</button>
      <button class="lb-arrow lb-prev" type="button" aria-label="Önceki görsel"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10 3 5 8l5 5"/></svg></button>
      <figure class="lb-fig"><img class="lb-img" alt=""><figcaption><span class="lb-cap"></span><span class="lb-cnt"></span></figcaption></figure>
      <button class="lb-arrow lb-next" type="button" aria-label="Sonraki görsel"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="m6 3 5 5-5 5"/></svg></button>`;
    document.body.appendChild(lb);
    imgEl = lb.querySelector('.lb-img');
    capEl = lb.querySelector('.lb-cap');
    cntEl = lb.querySelector('.lb-cnt');
    prevBtn = lb.querySelector('.lb-prev');
    nextBtn = lb.querySelector('.lb-next');
    lb.querySelector('.lb-x').onclick = close;
    prevBtn.onclick = () => show(idx - 1);
    nextBtn.onclick = () => show(idx + 1);
    // Boşluğa tıklayınca kapanır
    lb.addEventListener('click', e => { if (e.target === lb || e.target.classList.contains('lb-fig')) close(); });
    // Parmakla sağa sola kaydırma
    let sx = null;
    lb.addEventListener('pointerdown', e => { sx = e.clientX; });
    lb.addEventListener('pointerup', e => {
      if (sx === null) return;
      const dx = e.clientX - sx; sx = null;
      if (Math.abs(dx) > 45) show(idx + (dx < 0 ? 1 : -1));
    });
    lb.addEventListener('pointercancel', () => { sx = null; });
  }

  function show(i) {
    idx = (i + items.length) % items.length;
    const it = items[idx];
    imgEl.src = it.src;
    imgEl.alt = it.alt || '';
    capEl.textContent = it.alt || '';
    cntEl.textContent = items.length > 1 ? `${idx + 1} / ${items.length}` : '';
    const many = items.length > 1;
    prevBtn.hidden = nextBtn.hidden = !many;
  }

  function open(list, i) {
    if (!list.length) return;
    if (!lb) build();
    items = list;
    lastFocus = document.activeElement;
    prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    show(i);
    lb.classList.add('open');
    lb.querySelector('.lb-x').focus();
  }

  function close() {
    if (!lb || !lb.classList.contains('open')) return;
    lb.classList.remove('open');
    document.body.style.overflow = prevOverflow;
    if (lastFocus) lastFocus.focus({ preventScroll: true });
  }

  const isOpen = () => lb && lb.classList.contains('open');

  // Yakalama aşamasında dinler: görsel açıkken Esc yalnızca görseli kapatır, alttaki pencere kalır
  document.addEventListener('keydown', e => {
    if (!isOpen()) return;
    if (e.key === 'Escape') { e.stopPropagation(); close(); }
    else if (e.key === 'ArrowLeft') show(idx - 1);
    else if (e.key === 'ArrowRight') show(idx + 1);
    else if (e.key === 'Tab') {
      const f = [...lb.querySelectorAll('button:not([hidden])')];
      const k = f.indexOf(document.activeElement);
      e.preventDefault();
      f[(k + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
    }
  }, true);

  document.addEventListener('click', e => {
    // Ürün sayfası: küçük görsel büyük görseli değiştirir
    const thumb = e.target.closest('.pp-thumb');
    if (thumb) {
      const g = thumb.closest('.pp-gallery');
      const main = g.querySelector('.pp-main-img');
      main.src = thumb.dataset.src;
      main.alt = thumb.dataset.alt;
      g.querySelectorAll('.pp-thumb').forEach(t => t.setAttribute('aria-current', t === thumb ? 'true' : 'false'));
      return;
    }
    // Ürün sayfası: büyük görsel tam ekran açılır
    const zoom = e.target.closest('.pp-zoom');
    if (zoom) {
      const thumbs = [...zoom.closest('.pp-gallery').querySelectorAll('.pp-thumb')];
      const at = Math.max(0, thumbs.findIndex(t => t.getAttribute('aria-current') === 'true'));
      open(thumbs.map(t => ({ src: t.dataset.src, alt: t.dataset.alt })), at);
      return;
    }
    // Ana sayfa: ürün penceresindeki görseller
    const z = e.target.closest('[data-zoom]');
    if (z) {
      const set = [...z.parentElement.querySelectorAll('[data-zoom]')];
      open(set.map(t => ({ src: t.dataset.zoom, alt: t.dataset.alt })), set.indexOf(z));
    }
  });
})();
