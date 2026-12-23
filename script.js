const NOTE = '* Beslenme Referans Değeri (BRD) saptanmamıştır. %BRD: Beslenme Referans Değeri.';

// Ürün verileri. Kutu ölçüleri (mm) PDF kesim planlarından: Maternix 52x87x52, Vigronex/Ova 140x92x70.
const products = [
  {
    name: 'Maternix',
    key: 'maternix', size: [52, 87, 52], top: '#702c90', bottom: '#ed4699',
    accent: '#c2357f', stage: '#e0409a',
    who: 'Anne adayları ve anneler için',
    desc: 'Günde 1 kapsülde Omega 3 (DHA ve EPA), Vitamin D3, B6, B12, folik asit, çinko, iyot ve zencefil ekstresi. Hamilelik ve emzirme döneminde kullanmadan önce doktorunuza danışınız.',
    features: [
      'Omega 3 yağ asitleri (DHA 35 mg, EPA 6,7 mg)',
      'Zencefil ekstresi 50 mg',
      'Vitamin D3 25 mcg, Vitamin B6, Vitamin B12',
      'Folik asit 400 mcg, çinko ve iyot'
    ],
    subtitle: 'Folik Asit, Vitamin D3, Vitamin B6, Vitamin B12, Çinko, İyot, Balık Yağı İçeren Takviye Edici Gıda',
    pack: '30 kapsül, 15 g',
    onay: '027258-15.09.2026',
    barcode: '8 685035 174685',
    usage: '11 yaş ve üzeri yetişkinler için yemeklerden sonra günde 1 kapsülün 200 ml su (1 bardak) ile tüketilmesi tavsiye edilir.',
    ingredients: 'Mikrokristalin Selüloz (E 460 (i)), Balık yağı preparatı, Bitkisel kapsül (kapsül kabuğu: Hidroksipropil metil selüloz, jelleştirici Jellan gam, renklendirici Demir oksitler ve hidroksitler), Çinko sülfat monohidrat, Vitamin D3 preparatı, Piridoksal 5\'-fosfat, Yağ asitlerinin magnezyum tuzları (E 470 b), Silikon dioksit (E 551), Hidroksipropil metil selüloz (E464), Jellan gam (E418), Demir oksitler ve hidroksitler (E172), Kalsiyum-L-metilfolat, Metilkobalamin, Potasyum iyodat.',
    unit: '1 Kapsül',
    rows: [
      ['Omega 3 Yağ Asitleri', '58,1615 mg', '*'],
      ['Docosahexaenoic Acid (DHA)', '35,0 mg', '*'],
      ['Eicosapentaenoic Acid (EPA)', '6,7 mg', '*'],
      ['Zencefil (Zingiber officinale) Ekstresi', '50 mg', '*'],
      ['Çinko', '7,5 mg', '%75'],
      ['Vitamin D3', '25 mcg', '%500'],
      ['Vitamin B6', '5 mg', '%357,1'],
      ['Folik Asit', '400 mcg', '%200'],
      ['Vitamin B12', '500 mcg', '%20000'],
      ['İyot', '150 mcg', '%100']
    ]
  },
  {
    name: 'Vigronex',
    key: 'vigronex', size: [140, 92, 70], top: '#04245c', bottom: '#164b97',
    accent: '#1d4fa8', stage: '#2a64d6',
    who: 'Erkekler için',
    desc: 'Günde 1 saşede yüksek konsantrasyonlu astaksantin, L-karnitin, L-arjinin, Koenzim Q10, glutatyon, vitaminler, mineraller ve bitki ekstreleri. Portakal aromalı.',
    features: [
      'Astaksantin 8 mg (yüksek konsantrasyon)',
      'L-karnitin 1000 mg, L-arjinin 750 mg',
      'Koenzim Q10 50 mg, glutatyon 5 mg',
      'Vitamin E, Vitamin C, çinko, selenyum ve bitki ekstreleri'
    ],
    subtitle: 'L-arjinin, Astaksantin, L-Karnitin, Vitamin E, Koenzim Q10, Glutatyon ve Bitki Ekstreleri içeren Takviye Edici Gıda',
    pack: '30 saşe, 165 g',
    onay: '027261-15.09.2026',
    barcode: '8 685035 174692',
    usage: '11 yaş ve üstü yetişkinlerde günde 1 saşe içeriği 1 bardak suya (yaklaşık 200 ml) boşaltılır ve karıştırılarak içilir.',
    ingredients: 'L-Karnitin tartarat, İzomalt (E 953), Maltodekstrin, L-Arjinin, DL-alfa-tokoferil asetat, L-Askorbik asit, Haematococcus pluvialis, Portakal aroması, Sitrik asit (E330), Lepidyum (Lepidium meyenii) ekstresi, Epimedium sp. ekstresi, Koenzim Q10, Çinko sülfat, Silikon dioksit (E551), Kore Ginsengi (Panax ginseng) ekstresi, Karotenler (E160a), Sukraloz (E955), Glutatyon, Vitamin D3 preparatı, Vitamin A preparatı, Sodyum selenit.',
    unit: '1 Saşe',
    rows: [
      ['L-Karnitin', '1000 mg', '*'],
      ['L-Arjinin', '750 mg', '*'],
      ['Vitamin E', '100 mg', '%833,3'],
      ['Vitamin C', '250 mg', '%312,5'],
      ['Astaksantin', '8 mg', '*'],
      ['Lepidyum (Lepidium meyenii) Ekstresi', '100 mg', '*'],
      ['Epimedium sp. Ekstresi', '50 mg', '*'],
      ['Koenzim Q10', '50 mg', '*'],
      ['Çinko', '15 mg', '%150'],
      ['Kore Ginsengi (Panax ginseng) Ekstresi', '15 mg', '*'],
      ['Glutatyon', '5 mg', '*'],
      ['Vitamin D3', '10 mcg', '%200'],
      ['Vitamin A', '120 mcg', '%15'],
      ['Selenyum', '60 mcg', '%109,1']
    ]
  },
  {
    name: 'Ova Complex',
    key: 'ova', size: [140, 92, 70], top: '#6c102b', bottom: '#d6aeb0',
    accent: '#a3254f', stage: '#d23a68',
    who: 'Kadınlar için',
    desc: 'Günde 1 saşede miyo-inositol, Koenzim Q10, L-arjinin, vitaminler, mineraller ve bitki ekstreleri. Portakal aromalı.',
    features: [
      'Miyo-inositol 2000 mg',
      'Koenzim Q10 100 mg, L-arjinin 500 mg',
      'Vitamin C, Vitamin D3, Vitamin E, Vitamin B12, folik asit',
      'Üzüm, turnera ve Kore ginsengi ekstreleri'
    ],
    subtitle: 'Miyo İnositol, L-arjinin, Koenzim Q10, Vitamin B12, Vitamin E, Folik Asit ve Bitki Ekstreleri İçeren Takviye Edici Gıda',
    pack: '30 saşe, 180 g',
    onay: '027260-15.09.2026',
    barcode: '8 685035 174708',
    usage: '11 yaş ve üstü yetişkinlerde günde 1 saşe içeriği 1 bardak suya (yaklaşık 200 ml) boşaltılır ve karıştırılarak içilir.',
    ingredients: 'Miyo-inositol, İzomalt (E 953), Maltodekstrin, L-Arjinin hidroklorür, Portakal aroması, Sitrik asit (E330), Koenzim Q10, Üzüm (Vitis vinifera) ekstresi, L-Askorbik asit, Vitamin E asetat, Turnera (Turnera diffusa var. aphrodis) ekstresi, Kore Ginsengi (Panax ginseng) ekstresi, Çinko sülfat, Ferrik difosfat, Para aminobenzoik asit, Silikon dioksit (E551), Piridoksin hidroklorür, Vitamin A preparatı, Vitamin D3 preparatı, Bakır sülfat, Kalsiyum-L-metilfolat, Sodyum selenit, Metilkobalamin.',
    unit: '1 Saşe',
    rows: [
      ['Miyo-inositol', '2000 mg', '*'],
      ['L-arjinin', '500 mg', '*'],
      ['Koenzim Q10', '100 mg', '*'],
      ['Üzüm (Vitis vinifera) Ekstresi', '100 mg', '*'],
      ['Vitamin C', '100 mg', '%125'],
      ['Vitamin E', '12 mg α-TE', '%100'],
      ['Turnera (Turnera diffusa var. aphrodis) Ekstresi', '50 mg', '*'],
      ['Kore Ginsengi (Panax ginseng) Ekstresi', '50 mg', '*'],
      ['Çinko', '15 mg', '%150'],
      ['Demir', '7 mg', '%50'],
      ['Para aminobenzoik asit (PABA)', '25 mg', '*'],
      ['Vitamin B6', '10 mg', '%714,3'],
      ['Vitamin A', '750 mcg RE', '%93,75'],
      ['Vitamin D3', '10 mcg & 400 IU', '%200'],
      ['Bakır', '500 mcg', '%50'],
      ['Folik Asit', '400 mcg', '%200'],
      ['Selenyum', '50 mcg', '%90,9'],
      ['Vitamin B12', '100 mcg', '%4000']
    ]
  }
];

const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Ürün sahnesi ---------- */
// Metin panelleri burada çizilir; 3B kutu showcase.js'de. 3B yüklenemezse kutunun fotoğrafı görünür.
const stage = {
  el: document.getElementById('pStage'),
  track: document.getElementById('pTrack'),
  current: -1,
  listeners: [],
  onChange(fn) { this.listeners.push(fn); },
  // i. ürüne kaydırarak gider: kaydırma ile seçim hep aynı kalsın diye
  go(i) {
    i = Math.max(0, Math.min(products.length - 1, i));
    const top = this.track.getBoundingClientRect().top + scrollY;
    const len = this.track.offsetHeight - innerHeight;
    window.scrollTo({ top: top + len * (i + 0.5) / products.length, behavior: reduceMotion ? 'auto' : 'smooth' });
  }
};
// Kutuya (ya da fotoğrafına) tıklayınca ürün bilgileri açılır
stage.open = i => openModal(i);
document.getElementById('pStill').onclick = () => openModal(stage.current);
window.APEX = { products, stage };

const panels = document.getElementById('pPanels');
const dots = document.getElementById('pDots');
products.forEach((p, i) => {
  const art = document.createElement('article');
  art.className = 'p-panel';
  art.setAttribute('aria-hidden', 'true');
  art.innerHTML = `
    <span class="p-who" style="background:${p.accent}">${p.who}</span>
    <h3 class="p-name">${p.name}</h3>
    <p class="p-desc">${p.desc}</p>
    <ul class="p-feat">${p.features.map(f => `<li>${f}</li>`).join('')}</ul>
    <dl class="p-meta">
      <div><dt>Ambalaj</dt><dd>${p.pack}</dd></div>
      <div><dt>Onay No</dt><dd>${p.onay}</dd></div>
    </dl>
    <div class="p-actions"><button class="btn btn-gold" type="button">Ürün bilgilerini açın</button><a class="p-link" href="/${p.key === 'ova' ? 'ova-complex' : p.key}">Ürün sayfası</a></div>`;
  art.querySelector('.btn').onclick = () => openModal(i);
  panels.appendChild(art);

  const d = document.createElement('button');
  d.type = 'button';
  d.className = 'p-dot';
  d.setAttribute('aria-label', p.name);
  d.onclick = () => stage.go(i);
  dots.appendChild(d);
});
// Kısa ekranlarda ürün yazısı alttaki oklara taşmasın: sığana kadar ayrıntı azaltılır (masaüstü)
const wideStage = matchMedia('(min-width:861px)');
function fitPanels() {
  const cl = stage.el.classList;
  cl.remove('fit-1', 'fit-2', 'fit-3');
  if (!wideStage.matches) return;
  for (let level = 0; level <= 3; level++) {
    if (level) cl.add('fit-' + level);
    const tallest = Math.max(...[...panels.children].map(el => el.offsetHeight));
    if (tallest <= panels.clientHeight - 28) break;
  }
}
// Alanın gerçek boyu değişince yeniden ölç (pencere boyutu, adres çubuğu, yakınlaştırma)
if (window.ResizeObserver) new ResizeObserver(fitPanels).observe(panels);
addEventListener('resize', fitPanels);
addEventListener('load', fitPanels);
if (document.fonts) document.fonts.ready.then(fitPanels);
fitPanels();
document.getElementById('pPrev').onclick = () => stage.go(stage.current - 1);
document.getElementById('pNext').onclick = () => stage.go(stage.current + 1);
document.querySelectorAll('[data-go]').forEach(a => a.addEventListener('click', e => {
  e.preventDefault();
  stage.go(+a.dataset.go);
}));

function setProduct(i) {
  if (i === stage.current) return;
  const from = stage.current;
  stage.current = i;
  const p = products[i];
  [...panels.children].forEach((el, k) => {
    el.classList.toggle('on', k === i);
    el.setAttribute('aria-hidden', k === i ? 'false' : 'true');
    el.querySelectorAll('.btn, .p-link').forEach(b => b.tabIndex = k === i ? 0 : -1);
  });
  [...dots.children].forEach((el, k) => el.setAttribute('aria-current', k === i ? 'true' : 'false'));
  document.getElementById('pIdx').textContent = String(i + 1).padStart(2, '0');
  document.getElementById('pPrev').disabled = i === 0;
  document.getElementById('pNext').disabled = i === products.length - 1;
  stage.el.style.setProperty('--accent', p.accent);
  const still = document.getElementById('pStill');
  still.src = `assets/${p.key}-front.jpg`;
  still.alt = `${p.name} kutusu`;
  stage.listeners.forEach(fn => fn(i, from));
}

function stageFromScroll() {
  const r = stage.track.getBoundingClientRect();
  const len = stage.track.offsetHeight - innerHeight;
  const t = Math.max(0, Math.min(0.9999, -r.top / len));
  setProduct(Math.floor(t * products.length));
  if (-r.top > innerHeight * 0.4) document.getElementById('pHint').classList.add('gone');
}

/* ---------- Karşılama videosu ---------- */
const video = document.getElementById('heroVideo');
const vToggle = document.getElementById('videoToggle');
const vText = document.getElementById('videoToggleText');
let userPaused = reduceMotion;
function syncVideoButton() {
  const paused = video.paused;
  vToggle.setAttribute('aria-pressed', paused ? 'true' : 'false');
  vText.textContent = paused ? 'Videoyu oynat' : 'Videoyu durdur';
}
if (reduceMotion) { video.removeAttribute('autoplay'); video.pause(); }
vToggle.addEventListener('click', () => {
  if (video.paused) { userPaused = false; video.play().catch(() => {}); }
  else { userPaused = true; video.pause(); }
});
video.addEventListener('play', syncVideoButton);
video.addEventListener('pause', syncVideoButton);
// Ekrandan çıkınca dur, geri gelince (kullanıcı durdurmadıysa) devam et
new IntersectionObserver(([e]) => {
  if (!e.isIntersecting) video.pause();
  else if (!userPaused) video.play().catch(() => {});
}, { threshold: 0.1 }).observe(video);
syncVideoButton();

/* ---------- İletişim formu (FormSubmit üzerinden e-postaya) ---------- */
const FORM_ENDPOINT = 'https://formsubmit.co/ajax/pharmapeks@gmail.com';
const contactForm = document.getElementById('contactForm');
contactForm.addEventListener('submit', async e => {
  e.preventDefault();
  const btn = contactForm.querySelector('button');
  const status = document.getElementById('formStatus');
  const data = Object.fromEntries(new FormData(contactForm));
  if (data._honey) return; // bot
  btn.disabled = true; btn.textContent = 'Gönderiliyor…';
  status.className = 'form-status'; status.textContent = '';
  try {
    const res = await fetch(FORM_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ ...data, _subject: 'APEX Pharma web sitesi: yeni mesaj', _template: 'table' })
    });
    const out = await res.json().catch(() => ({}));
    if (!res.ok || out.success === false || out.success === 'false') throw new Error(out.message || res.status);
    contactForm.reset();
    status.classList.add('ok');
    status.textContent = 'Teşekkürler, mesajınız bize ulaştı. En kısa sürede dönüş yapacağız.';
  } catch (err) {
    status.classList.add('err');
    status.innerHTML = 'Mesaj gönderilemedi. Lütfen <a href="tel:+905435059189">0543 505 91 89</a> numarasından veya <a href="mailto:pharmapeks@gmail.com">pharmapeks@gmail.com</a> adresinden bize ulaşın.';
  } finally {
    btn.disabled = false; btn.textContent = 'Mesajı gönder';
  }
});

/* ---------- Ürün bilgileri penceresi ---------- */
const modal = document.getElementById('modal');
// Kutunun arka yüzü ön yüzle aynı baskı olduğu için galeride yer almaz
const SHOTS = [['front', 'ön yüz'], ['left', 'içindekiler ve besin değerleri'], ['right', 'uyarılar, üretici bilgisi ve barkod']];
let lastFocus = null;
function openModal(i) {
  const p = products[i];
  lastFocus = document.activeElement;
  document.getElementById('modalBox').innerHTML = `
    <div class="m-head" style="background:${p.accent}">
      <button class="m-x" type="button" onclick="closeModal()" aria-label="Kapat">×</button>
      <h3>${p.name}</h3><p>${p.subtitle}</p>
    </div>
    <div class="m-body">
      <div class="m-shots">${SHOTS.map(([s, t]) => `<button class="m-shot" type="button" data-zoom="assets/${p.key}-${s}.jpg" data-alt="${p.name} kutusu, ${t}" aria-label="${p.name} kutusu, ${t}: büyüt"><img src="assets/${p.key}-${s}.jpg" alt="" loading="lazy"></button>`).join('')}</div>
      <p><b>Ambalaj:</b> ${p.pack}<br><b>Takviye Edici Gıda Onay No:</b> ${p.onay}<br><b>Kullanıcı grubu:</b> 11 yaş ve üzeri yetişkinler</p>
      <h4>Kullanım şekli</h4><p>${p.usage}</p>
      <h4>İçindekiler</h4><p>${p.ingredients}</p>
      <h4>Besin öğesi bilgisi (${p.unit})</h4>
      <table><tr><th>Etken madde</th><th>Miktar</th><th>BRD*</th></tr>
      ${p.rows.map(r => `<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join('')}</table>
      <p class="note">${NOTE}</p>
      <p class="note"><b>İlaç değildir.</b> Tavsiye edilen günlük porsiyonu aşmayınız. Hamilelik ve emzirme döneminde, hastalık sırasında veya ilaç kullanımı durumlarında doktorunuza danışınız. Serin ve kuru yerde, 25°C altında saklayınız. Çocukların ulaşamayacağı yerde saklayınız.</p>
    </div>`;
  document.getElementById('modalBox').scrollTop = 0;
  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
  modal.querySelector('.m-x').focus();
}
function closeModal() {
  if (!modal.classList.contains('open')) return;
  modal.classList.remove('open');
  document.body.style.overflow = '';
  if (lastFocus) lastFocus.focus({ preventScroll: true });
}
modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

/* ---------- Menü ---------- */
const burger = document.getElementById('burger');
burger.addEventListener('click', () => {
  const open = document.body.classList.toggle('menu-open');
  burger.setAttribute('aria-expanded', open ? 'true' : 'false');
  burger.setAttribute('aria-label', open ? 'Menüyü kapat' : 'Menüyü aç');
});
document.querySelectorAll('nav a').forEach(a => a.addEventListener('click', () => {
  document.body.classList.remove('menu-open');
  burger.setAttribute('aria-expanded', 'false');
}));
document.getElementById('yr').textContent = new Date().getFullYear();

const navEl = document.getElementById('nav');
function onScroll() {
  navEl.classList.toggle('solid', scrollY > 40);
  stageFromScroll();
}
addEventListener('scroll', onScroll, { passive: true });
addEventListener('resize', onScroll);
onScroll();
