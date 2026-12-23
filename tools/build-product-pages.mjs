// Ürün sayfalarını üretir: /maternix, /vigronex, /ova-complex
// Veri kaynağı script.js içindeki `products` dizisidir; ürün bilgisi değişirse bunu yeniden çalıştırın:
//   node tools/build-product-pages.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const src = readFileSync(join(root, 'script.js'), 'utf8');
const NOTE = src.match(/const NOTE = '([^']*)'/)[1];
const arr = src.slice(src.indexOf('const products = ['), src.indexOf('const reduceMotion'));
const products = new Function(arr.replace('const products =', 'return'))();

const SITE = 'https://www.apexpharma.com.tr';
const SLUG = { 'Maternix': 'maternix', 'Vigronex': 'vigronex', 'Ova Complex': 'ova-complex' };
const TITCK = {
  'Maternix': 'E-46085174-520.99-318183277',
  'Vigronex': 'E-46085174-520.99-318183876',
  'Ova Complex': 'E-46085174-520.99-318184725'
};
const FORM = { 'Maternix': 'kapsül', 'Vigronex': 'saşe', 'Ova Complex': 'saşe' };

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const cut = (s, n) => s.length <= n ? s : s.slice(0, s.lastIndexOf(' ', n - 1)) + '…';

for (const p of products) {
  const slug = SLUG[p.name];
  const url = `${SITE}/${slug}`;
  const others = products.filter(o => o !== p);
  const title = `${p.name} Takviye Edici Gıda | ${p.who} | APEX Pharma`;
  const desc = cut(`${p.name}: ${p.subtitle}. ${p.pack}, günde 1 ${FORM[p.name]}. Tarım ve Orman Bakanlığı onay no ${p.onay.split('-')[0]}. İçindekiler, besin değerleri ve kullanım bilgisi.`, 158);
  const img = n => `/assets/${p.key}-${n}.jpg`;
  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        // Fiyat bilgisi olmadığı için Google'ın "ürün snippet'i" (Product) yerine WebPage kullanılır
        '@type': 'WebPage',
        '@id': `${url}#webpage`,
        url,
        name: title,
        description: desc,
        inLanguage: 'tr-TR',
        primaryImageOfPage: { '@type': 'ImageObject', url: SITE + img('front') },
        isPartOf: { '@id': `${SITE}/#website` },
        about: { '@type': 'Thing', name: `${p.name} takviye edici gıda`, description: p.subtitle },
        publisher: { '@id': `${SITE}/#organization` }
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'APEX Pharma', item: `${SITE}/` },
          { '@type': 'ListItem', position: 2, name: 'Ürünler', item: `${SITE}/#urunler` },
          { '@type': 'ListItem', position: 3, name: p.name, item: url }
        ]
      }
    ]
  };

  const html = `<!DOCTYPE html>
<html lang="tr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="robots" content="index, follow, max-image-preview:large">
<link rel="canonical" href="${url}">
<meta name="theme-color" content="#16131c">
<link rel="icon" href="/favicon.ico" sizes="48x48">
<link rel="icon" href="/favicon-192.png" type="image/png" sizes="192x192">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
<meta property="og:type" content="product">
<meta property="og:locale" content="tr_TR">
<meta property="og:site_name" content="APEX Pharma">
<meta property="og:title" content="${esc(p.name)} | APEX Pharma">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE}${img('front')}">
<meta name="twitter:card" content="summary_large_image">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Archivo:wght@600;700;800&family=Figtree:wght@400;500;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/style.css?v=1224">
<script type="application/ld+json">
${JSON.stringify(ld, null, 2)}
</script>
</head>
<body class="pp" style="--accent:${p.accent}">
<header class="nav solid-always">
  <div class="wrap nav-in">
    <a href="/" class="logo" aria-label="APEX Pharma ana sayfa"><img src="/assets/logo-nav-navy.png" alt="APEX Pharma" width="196" height="40"></a>
    <nav class="pp-nav">
      <a href="/#urunler">Ürünler</a>
      <a href="/#iletisim" class="btn btn-gold btn-sm">İletişim</a>
    </nav>
  </div>
</header>

<main class="pp-main">
  <div class="wrap">
    <nav class="crumbs" aria-label="Sayfa yolu"><a href="/">Ana sayfa</a> <span>/</span> <a href="/#urunler">Ürünler</a> <span>/</span> <b>${esc(p.name)}</b></nav>

    <section class="pp-hero">
      <div class="pp-gallery">
        <button class="pp-zoom" type="button" aria-label="Görseli büyüt">
          <img class="pp-main-img" src="${img('front')}" alt="${esc(p.name)} kutusu ön yüz" width="700" height="700">
          <span class="pp-zoom-tag" aria-hidden="true"><svg viewBox="0 0 16 16"><circle cx="7" cy="7" r="4.5"/><path d="m10.5 10.5 3.5 3.5M7 5v4M5 7h4"/></svg>Büyüt</span>
        </button>
        <div class="pp-thumbs">
${[['front', 'ön yüz'], ['left', 'içindekiler ve besin değerleri'], ['right', 'uyarılar, üretici bilgisi ve barkod']].map(([s, t], k) => `          <button class="pp-thumb" type="button" data-src="${img(s)}" data-alt="${esc(p.name)} kutusu, ${t}" aria-label="${esc(p.name)} kutusu, ${t}" aria-current="${k === 0}"><img src="${img(s)}" alt=""${k ? ' loading="lazy"' : ''}></button>`).join('\n')}
        </div>
      </div>
      <div class="pp-intro">
        <span class="p-who">${esc(p.who)}</span>
        <h1>${esc(p.name)}</h1>
        <p class="pp-sub">${esc(p.subtitle)}</p>
        <p class="pp-desc">${esc(p.desc)}</p>
        <ul class="p-feat">${p.features.map(f => `<li>${esc(f)}</li>`).join('')}</ul>
        <dl class="pp-facts">
          <div><dt>Ambalaj</dt><dd>${esc(p.pack)}</dd></div>
          <div><dt>T.C. Tarım ve Orman Bakanlığı Onay No</dt><dd>${esc(p.onay)}</dd></div>
          <div><dt>T.C. Sağlık Bakanlığı TİTCK Belge No</dt><dd>${esc(TITCK[p.name])}</dd></div>
          <div><dt>Barkod</dt><dd>${esc(p.barcode)}</dd></div>
        </dl>
        <a class="btn btn-ink" href="/#iletisim">Bilgi ve sipariş için bize ulaşın</a>
      </div>
    </section>

    <section class="pp-section">
      <h2>Kullanım şekli</h2>
      <p>${esc(p.usage)}</p>
    </section>

    <section class="pp-section">
      <h2>İçindekiler</h2>
      <p>${esc(p.ingredients)}</p>
    </section>

    <section class="pp-section">
      <h2>Besin öğesi bilgisi (${esc(p.unit)})</h2>
      <div class="pp-table">
        <table>
          <thead><tr><th>Etken madde</th><th>Miktar</th><th>BRD*</th></tr></thead>
          <tbody>
${p.rows.map(r => `            <tr><td>${esc(r[0])}</td><td>${esc(r[1])}</td><td>${esc(r[2])}</td></tr>`).join('\n')}
          </tbody>
        </table>
      </div>
      <p class="note">${esc(NOTE)}</p>
    </section>

    <section class="pp-section pp-warn">
      <h2>Uyarılar</h2>
      <p><b>İlaç değildir.</b> Hastalıkların önlenmesi veya tedavi edilmesi amacıyla kullanılamaz. Tavsiye edilen günlük porsiyonu aşmayınız. Takviye edici gıdalar normal beslenmenin yerine geçmez. Hamilelik ve emzirme döneminde, hastalık sırasında veya ilaç kullanımı durumlarında doktorunuza danışınız. Serin ve kuru yerde, 25°C altında saklayınız. Çocukların ulaşamayacağı yerde saklayınız.</p>
    </section>

    <section class="pp-section">
      <h2>Diğer ürünlerimiz</h2>
      <ul class="pp-others">
${others.map(o => `        <li style="--c:${o.accent}"><a href="/${SLUG[o.name]}"><img src="/assets/${o.key}-front.jpg" alt="${esc(o.name)} kutusu" loading="lazy"><span><small>${esc(o.who)}</small><b>${esc(o.name)}</b></span></a></li>`).join('\n')}
      </ul>
    </section>
  </div>
</main>

<footer>
  <div class="wrap">
    <div class="foot-row">
      <p>© <span id="yr"></span> APEX Pharma Sağlık Ürünleri San. ve Tic. Ltd. Şti.</p>
      <a href="/kvkk">KVKK Aydınlatma Metni</a>
    </div>
  </div>
</footer>
<script>document.getElementById('yr').textContent = new Date().getFullYear();</script>
<script src="/gallery.js?v=1224" defer></script>
</body>
</html>
`;
  writeFileSync(join(root, `${slug}.html`), html);
  console.log(`${slug}.html  title=${title.length}ch  desc=${desc.length}ch`);
}
