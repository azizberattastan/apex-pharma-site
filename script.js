const NOTE = '* Beslenme Referans Değeri (BRD) saptanmamıştır. %BRD: Beslenme Referans Değeri.';

const products = [
  {
    name: 'Maternix',
    color: 'linear-gradient(160deg,#e0409a,#5b2a86)',
    subtitle: 'Folik Asit, Vitamin D3, Vitamin B6, Vitamin B12, Çinko, İyot, Balık Yağı İçeren Takviye Edici Gıda',
    tags: ['Omega 3', 'Vitamin D3', 'Zencefil Ekstresi'],
    pack: '30 Kapsül · 15 gr',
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
    color: 'linear-gradient(160deg,#1d4fa8,#0c1f55)',
    subtitle: 'L-arjinin, Astaksantin, L-Karnitin, Vitamin E, Koenzim Q10, Glutatyon ve Bitki Ekstreleri içeren Takviye Edici Gıda',
    tags: ['Astaksantin 8 mg', 'Koenzim Q10', 'L-karnitin 1000 mg', 'L-arjinin 750 mg'],
    pack: '30 Saşe · 165 gr',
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
    color: 'linear-gradient(160deg,#a3254f,#4a0f2a)',
    subtitle: 'Miyo İnositol, L-arjinin, Koenzim Q10, Vitamin B12, Vitamin E, Folik Asit ve Bitki Ekstreleri İçeren Takviye Edici Gıda',
    tags: ['Miyo-İnositol 2000 mg', 'Koenzim Q10', 'L-arjinin', 'Vitamin D3', 'Vitamin C'],
    pack: '30 Saşe · 180 gr',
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

function openModal(i) {
  const p = products[i];
  document.getElementById('modalBox').innerHTML = `
    <div class="m-head" style="background:${p.color}">
      <button class="m-x" onclick="closeModal()" aria-label="Kapat">×</button>
      <h3>${p.name}</h3><p>${p.subtitle}</p>
    </div>
    <div class="m-body">
      <p><b>Ambalaj:</b> ${p.pack}<br><b>Takviye Edici Gıda Onay No:</b> ${p.onay}<br><b>Kullanıcı grubu:</b> 11 yaş ve üzeri yetişkinler</p>
      <h4>Kullanım Şekli</h4><p>${p.usage}</p>
      <h4>İçindekiler</h4><p>${p.ingredients}</p>
      <h4>Besin Öğesi Bilgisi (${p.unit})</h4>
      <table><tr><th>Etken madde</th><th>Miktar</th><th>BRD*</th></tr>
      ${p.rows.map(r => `<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join('')}</table>
      <p class="note">${NOTE}</p>
      <p class="note"><b>İlaç değildir.</b> Tavsiye edilen günlük porsiyonu aşmayınız. Hamilelik ve emzirme döneminde, hastalık sırasında veya ilaç kullanımı durumlarında doktorunuza danışınız. Serin ve kuru yerde, 25°C altında saklayınız. Çocukların ulaşamayacağı yerde saklayınız.</p>
    </div>`;
  document.getElementById('modal').classList.add('open');
}
function closeModal() { document.getElementById('modal').classList.remove('open'); }
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });
document.querySelectorAll('nav a').forEach(a => a.addEventListener('click', () => document.body.classList.remove('menu-open')));
document.getElementById('yr').textContent = new Date().getFullYear();

// Menü: kaydırınca koyulaşır; bölümler görününce belirir
const navEl = document.getElementById('nav');
const onScroll = () => navEl.classList.toggle('solid', scrollY > 40);
addEventListener('scroll', onScroll, { passive: true }); onScroll();
const rv = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); rv.unobserve(e.target); } }), { threshold: 0.12 });
const watchReveal = () => document.querySelectorAll('.reveal:not(.in)').forEach(el => rv.observe(el));
watchReveal(); addEventListener('load', () => setTimeout(watchReveal, 300));
