import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

// Kutu ölçüleri (mm) PDF kesim planlarından: Maternix 52x87x52, Vigronex/Ova 140x92x70.
const CFG = {
  'Maternix': {
    key: 'maternix', size: [52, 87, 52], top: '#702c90', bottom: '#ed4699', accent: '#a02a86', soft: '#f6e8f4',
    who: 'Anne adayları ve anneler için',
    desc: 'Günde 1 kapsülde Omega 3 (DHA ve EPA), Vitamin D3, B6, B12, folik asit, çinko, iyot ve zencefil ekstresini bir araya getiren günlük takviye edici gıda. Hamilelik ve emzirme döneminde kullanmadan önce doktorunuza danışınız.',
    features: [
      'Omega 3 yağ asitleri (DHA 35 mg, EPA 6,7 mg)',
      'Zencefil ekstresi 50 mg',
      'Vitamin D3 25 mcg, Vitamin B6, Vitamin B12',
      'Folik asit 400 mcg, çinko ve iyot'
    ]
  },
  'Vigronex': {
    key: 'vigronex', size: [140, 92, 70], top: '#04245c', bottom: '#164b97', accent: '#1d4fa8', soft: '#e6edf9',
    who: 'Erkekler için',
    desc: 'Günde 1 saşede yüksek konsantrasyonlu astaksantin, L-karnitin, L-arjinin, Koenzim Q10, glutatyon, vitaminler, mineraller ve bitki ekstrelerini sunan, portakal aromalı günlük takviye edici gıda.',
    features: [
      'Astaksantin 8 mg (yüksek konsantrasyon)',
      'L-karnitin 1000 mg, L-arjinin 750 mg',
      'Koenzim Q10 50 mg, glutatyon 5 mg',
      'Vitamin E, Vitamin C, çinko, selenyum ve bitki ekstreleri'
    ]
  },
  'Ova Complex': {
    key: 'ova', size: [140, 92, 70], top: '#6c102b', bottom: '#d6aeb0', accent: '#a3254f', soft: '#f8e9ee',
    who: 'Kadınlar için',
    desc: 'Günde 1 saşede miyo-inositol, Koenzim Q10, L-arjinin, vitaminler, mineraller ve bitki ekstrelerini bir araya getiren, portakal aromalı günlük takviye edici gıda.',
    features: [
      'Miyo-inositol 2000 mg',
      'Koenzim Q10 100 mg, L-arjinin 500 mg',
      'Vitamin C, Vitamin D3, Vitamin E, Vitamin B12, folik asit',
      'Üzüm, turnera ve Kore ginsengi ekstreleri'
    ]
  }
};

const root = document.getElementById('showcase');
const loader = new THREE.TextureLoader();
const stages = [];

function shadowTexture() {
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const g = c.getContext('2d');
  const r = g.createRadialGradient(64, 64, 4, 64, 64, 62);
  r.addColorStop(0, 'rgba(0,0,0,.45)'); r.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = r; g.fillRect(0, 0, 128, 128);
  return new THREE.CanvasTexture(c);
}

function tex(path, renderer) {
  const t = loader.load(path);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = renderer.capabilities.getMaxAnisotropy();
  return t;
}

products.forEach((p, i) => {
  const cfg = CFG[p.name];
  const art = document.createElement('article');
  art.className = 'show';
  art.style.setProperty('--accent', cfg.accent);
  art.style.setProperty('--soft', cfg.soft);
  art.classList.add('reveal');
  art.innerHTML = `
    <div class="stage">
      <canvas></canvas>
      <span class="hint">Sürükleyerek çevirin</span>
    </div>
    <div class="info">
      <span class="aud-tag">${cfg.who}</span>
      <h3>${p.name}</h3>
      <p class="desc">${cfg.desc}</p>
      <ul class="feat">${cfg.features.map(f => `<li>${f}</li>`).join('')}</ul>
      <dl class="meta">
        <div><dt>İçindekiler</dt><dd>${p.ingredients}</dd></div>
        <div><dt>Kullanım</dt><dd>${p.usage}</dd></div>
        <div><dt>Ambalaj</dt><dd>${p.pack}</dd></div>
        <div><dt>Onay No</dt><dd>${p.onay}</dd></div>
      </dl>
      <button class="btn" data-i="${i}">Besin değerleri tablosu</button>
    </div>`;
  root.appendChild(art);
  art.querySelector('.btn').onclick = () => openModal(i);

  const canvas = art.querySelector('canvas');
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  const scene = new THREE.Scene();
  scene.environment = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), 0.04).texture;
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 50);
  camera.position.set(0, 0.25, 7.4);
  camera.lookAt(0, 0, 0);
  const key = new THREE.DirectionalLight(0xffffff, 1.6);
  key.position.set(3, 4, 5); scene.add(key);
  scene.add(new THREE.AmbientLight(0xffffff, 0.35));

  const k = 2.4 / Math.max(...cfg.size);
  const [w, h, d] = cfg.size.map(v => v * k);
  const mat = n => new THREE.MeshStandardMaterial({ map: tex(`assets/${cfg.key}-${n}.jpg`, renderer), roughness: 0.42, metalness: 0.02 });
  const flat = c => new THREE.MeshStandardMaterial({ color: c, roughness: 0.5 });
  // BoxGeometry sırası: +x, -x, +y, -y, +z, -z
  const box = new THREE.Mesh(new THREE.BoxGeometry(w, h, d),
    [mat('right'), mat('left'), flat(cfg.top), flat(cfg.bottom), mat('front'), mat('back')]);
  const group = new THREE.Group(); group.add(box); group.rotation.x = 0.1;
  scene.add(group);

  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(Math.max(w, d) * 1.9, Math.max(w, d) * 1.9),
    new THREE.MeshBasicMaterial({ map: shadowTexture(), transparent: true, depthWrite: false }));
  shadow.rotation.x = -Math.PI / 2; shadow.position.y = -h / 2 - 0.03; scene.add(shadow);

  const s = { canvas, renderer, scene, camera, group, visible: false, cur: 0.55, target: 0.55, auto: true, drag: false, idle: 0, lastX: 0 };
  group.rotation.y = s.cur;
  stages.push(s);

  // Sürüklerken döndürme durur; bırakınca kısa süre sonra kaldığı yerden dönmeye devam eder.
  canvas.addEventListener('pointerdown', e => { s.drag = true; s.auto = false; clearTimeout(s.t); s.lastX = e.clientX; canvas.setPointerCapture(e.pointerId); });
  canvas.addEventListener('pointermove', e => { if (!s.drag) return; s.target += (e.clientX - s.lastX) * 0.012; s.lastX = e.clientX; });
  const up = () => { s.drag = false; clearTimeout(s.t); s.t = setTimeout(() => s.auto = true, 700); };
  canvas.addEventListener('pointerup', up); canvas.addEventListener('pointercancel', up);

  new IntersectionObserver(([e]) => s.visible = e.isIntersecting, { threshold: 0.05 }).observe(canvas);
});

function resize(s) {
  const { clientWidth: w, clientHeight: h } = s.canvas;
  if (s.w !== w || s.h !== h) {
    s.w = w; s.h = h;
    s.renderer.setSize(w, h, false);
    s.camera.aspect = w / h;
    s.camera.updateProjectionMatrix();
  }
}

(function loop() {
  requestAnimationFrame(loop);
  for (const s of stages) {
    if (!s.visible) continue;
    resize(s);
    if (s.auto && !s.drag) s.target += 0.006;
    s.cur += (s.target - s.cur) * 0.12;
    s.group.rotation.y = s.cur;
    s.renderer.render(s.scene, s.camera);
  }
})();
