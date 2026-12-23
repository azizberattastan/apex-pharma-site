// 3B ürün sahnesi. Fikir: Codrops "Model Texture Transition and Procedural Radial Noise" (MIT).
// - Arka plan: ürün değişince ürün renginde gürültülü bir halka dışarı yayılır.
// - Kutu: yeni ürünün ambalajı, gürültülü bir sınırla alttan yukarı kutunun üzerine "boyanır";
//   bu sırada kutu bir tur döner ve yeni ürünün ölçülerine dönüşür.
// WebGL ya da bu modül yüklenemezse sahne, script.js'in gösterdiği kutu fotoğrafıyla çalışmaya devam eder.
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { noise } from './noise.js';

const { products, stage } = window.APEX;
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const canvas = document.getElementById('pCanvas');

let renderer;
try {
  renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
} catch (err) {
  console.warn('WebGL yok, fotoğraf gösteriliyor.');
}

if (renderer) init();

function init() {
  // Çözünürlük cihaz yavaş kalırsa kendiliğinden düşer (aşağıdaki döngüde)
  let ratio = Math.min(devicePixelRatio, innerWidth < 861 ? 1.5 : 1.75);
  renderer.setPixelRatio(ratio);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.autoClear = false;

  /* ---------- Arka plan: radyal gürültü halkası ---------- */
  const bgScene = new THREE.Scene();
  const bgCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const bgU = {
    u_time: { value: 0 },
    u_progress: { value: 0 },
    u_aspect: { value: 1 },
    u_color: { value: new THREE.Color(products[0].stage) },
    u_prev: { value: new THREE.Color(products[0].stage) }
  };
  const bgMat = new THREE.ShaderMaterial({
    uniforms: bgU,
    depthWrite: false,
    vertexShader: /* glsl */`
      varying vec2 vUv;
      void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,
    fragmentShader: /* glsl */`
      uniform float u_time;
      uniform float u_progress;
      uniform float u_aspect;
      uniform vec3 u_color;
      uniform vec3 u_prev;
      varying vec2 vUv;
      ${noise}
      void main(){
        // Halkanın merkezi kutunun durduğu yere yakın: masaüstünde sağda, telefonda üstte
        vec2 center = u_aspect > 1.0 ? vec2(0.66, 0.5) : vec2(0.5, 0.64);
        vec2 p = (vUv - center) * vec2(u_aspect, 1.0);
        float dist = length(p);
        float density = 1.8 - dist;
        float n = cnoise(vec4(p * 34.0 * density, u_time * 0.6, 1.0));
        float grain = fract(sin(dot(vUv, vec2(12.9898, 78.233) * 2000.0)) * 43758.5453);
        float facets = n * 2.0;
        float dots = smoothstep(0.1, 0.15, n);
        float pattern = 1.0 - step(0.2, facets) * dots;

        float radius = 1.6;
        float outerP = clamp(1.1 * u_progress, 0.0, 1.0);
        float innerP = clamp(1.1 * u_progress - 0.05, 0.0, 1.0);
        float innerCircle = 1.0 - smoothstep((innerP - 0.4) * radius, innerP * radius, dist);
        float outerCircle = 1.0 - smoothstep((outerP - 0.1) * radius, innerP * radius, dist);
        float ring = max(outerCircle - innerCircle - (pattern + n) * 0.55, 0.0);

        // Halka yeni ürünün renginde; zemindeki hafif ışık eskiden yeniye döner
        vec3 col = u_color;
        vec3 glowCol = mix(u_prev, u_color, smoothstep(0.0, 0.6, u_progress));
        // Metnin durduğu tarafta (masaüstünde sol, telefonda alt) halkayı bastır
        float textSide = u_aspect > 1.0 ? smoothstep(0.18, 0.55, vUv.x) : smoothstep(0.25, 0.6, vUv.y);
        ring *= mix(0.18, 1.0, textSide);
        vec3 ink = vec3(0.0080, 0.0066, 0.0116); // #16131c, lineer uzayda
        vec3 base = ink + glowCol * 0.07 * (1.0 - smoothstep(0.0, 1.0, dist));
        vec3 final = max(base + ring * col * 0.42 - vec3(grain * 0.004), 0.0);
        gl_FragColor = vec4(final, 1.0);
        #include <colorspace_fragment>
      }`
  });
  bgScene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), bgMat));

  /* ---------- Kutu ---------- */
  const scene = new THREE.Scene();
  scene.environment = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), 0.04).texture;
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 50);
  camera.position.set(0, 0.2, 7.4);
  camera.lookAt(0, 0, 0);
  const key = new THREE.DirectionalLight(0xffffff, 1.5);
  key.position.set(3, 4, 5);
  scene.add(key, new THREE.AmbientLight(0xffffff, 0.35));

  const loader = new THREE.TextureLoader();
  const maxAniso = renderer.capabilities.getMaxAnisotropy();
  const img = path => {
    const t = loader.load(path);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = maxAniso;
    return t;
  };
  const solid = hex => {
    const c = document.createElement('canvas'); c.width = c.height = 4;
    const g = c.getContext('2d'); g.fillStyle = hex; g.fillRect(0, 0, 4, 4);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
    return t;
  };
  // BoxGeometry yüz sırası: +x, -x, +y, -y, +z, -z
  const faces = products.map(p => [
    img(`assets/${p.key}-right.jpg`), img(`assets/${p.key}-left.jpg`),
    solid(p.top), solid(p.bottom),
    img(`assets/${p.key}-front.jpg`), img(`assets/${p.key}-back.jpg`)
  ]);
  const dims = products.map(p => { const k = 2.4 / Math.max(...p.size); return new THREE.Vector3(...p.size.map(v => v * k)); });

  const shared = {
    u_time: { value: 0 },
    u_progress: { value: 0 },
    u_edge: { value: new THREE.Color(products[0].stage) }
  };
  const first = Math.max(0, stage.current);
  const mats = faces[first].map((tex, f) => {
    const m = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.42, metalness: 0.02 });
    m.userData.mapB = { value: tex };
    m.onBeforeCompile = shader => {
      shader.uniforms.u_time = shared.u_time;
      shader.uniforms.u_progress = shared.u_progress;
      shader.uniforms.u_edge = shared.u_edge;
      shader.uniforms.u_mapB = m.userData.mapB;
      shader.vertexShader = shader.vertexShader
        .replace('#include <common>', '#include <common>\nvarying float vPosY;')
        .replace('#include <begin_vertex>', '#include <begin_vertex>\nvPosY = position.y + 0.5;');
      shader.fragmentShader = shader.fragmentShader
        .replace('#include <common>', `#include <common>
          uniform float u_time;
          uniform float u_progress;
          uniform vec3 u_edge;
          uniform sampler2D u_mapB;
          varying float vPosY;
          ${noise}`)
        .replace('#include <map_fragment>', `
          #ifdef USE_MAP
            vec4 tA = texture2D(map, vMapUv);
            vec4 tB = texture2D(u_mapB, vMapUv);
            // Geçiş sınırı alttan yukarı ilerler; sınır gürültüyle yırtılır
            float w = 0.32;
            float front = mix(-w, 1.0 + w, u_progress);
            float nz = 0.5 * (cnoise(vec4(vMapUv * 9.0, u_time * 0.35, 0.0)) + 1.0);
            float d = (front - vPosY) / w + (nz - 0.5) * 1.3;
            float mask = smoothstep(0.47, 0.53, d);
            float edge = smoothstep(0.25, 0.5, d) * (1.0 - smoothstep(0.5, 0.75, d));
            diffuseColor *= mix(tA, tB, mask);
            diffuseColor.rgb += u_edge * edge * 1.1 * step(0.001, u_progress) * step(u_progress, 0.999);
          #endif`);
    };
    return m;
  });
  const box = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), mats);
  box.scale.copy(dims[first]);
  const group = new THREE.Group();
  group.add(box);
  scene.add(group);

  // Yumuşak gölge
  const sh = document.createElement('canvas'); sh.width = sh.height = 128;
  const sg = sh.getContext('2d');
  const rg = sg.createRadialGradient(64, 64, 4, 64, 64, 62);
  rg.addColorStop(0, 'rgba(0,0,0,.55)'); rg.addColorStop(1, 'rgba(0,0,0,0)');
  sg.fillStyle = rg; sg.fillRect(0, 0, 128, 128);
  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(1, 1),
    new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(sh), transparent: true, depthWrite: false }));
  shadow.rotation.x = -Math.PI / 2;
  scene.add(shadow);

  stage.el.classList.add('has3d');

  /* ---------- Yerleşim ---------- */
  const anchor = new THREE.Vector3();
  let fit = 1, W = 0, H = 0;
  function layout() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (w === W && h === H) return;
    W = w; H = h;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    bgU.u_aspect.value = w / h;
    const visH = 2 * camera.position.z * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    const visW = visH * camera.aspect;
    if (camera.aspect > 1) { // masaüstü: kutu sağda, metin solda
      anchor.set(visW * 0.2, -0.05, 0);
      fit = Math.min(1, (visW * 0.34) / 2.4, (visH * 0.62) / 2.4);
    } else { // telefon: kutu üstte, metin altta
      anchor.set(0, visH * 0.2, 0);
      fit = Math.min(0.8, (visW * 0.62) / 2.4, (visH * 0.38) / 2.4);
    }
  }

  /* ---------- Sürükleyerek çevirme (bırakınca yerine yaylanır) ---------- */
  const drag = { on: false, x: 0, y: 0, sx: 0, sy: 0, t: 0, rx: 0, ry: 0, vx: 0, vy: 0 };
  canvas.addEventListener('pointerdown', e => {
    drag.on = true; drag.x = drag.sx = e.clientX; drag.y = drag.sy = e.clientY; drag.t = performance.now();
    try { canvas.setPointerCapture(e.pointerId); } catch (err) { /* yakalanamayan işaretçi: sürükleme yine çalışır */ }
  });
  canvas.addEventListener('pointermove', e => {
    if (!drag.on) return;
    drag.ry += (e.clientX - drag.x) * 0.012;
    drag.rx = THREE.MathUtils.clamp(drag.rx + (e.clientY - drag.y) * 0.006, -0.5, 0.5);
    drag.x = e.clientX; drag.y = e.clientY;
  });
  // Kutunun üstünde mi? (tıklama ve imleç için)
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
  const overBox = e => {
    const r = canvas.getBoundingClientRect();
    ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ndc, camera);
    return ray.intersectObject(box).length > 0;
  };
  let hover = false, hov = 0;
  canvas.addEventListener('pointermove', e => {
    if (drag.on || e.pointerType === 'touch') return;
    hover = overBox(e);
    canvas.classList.toggle('over', hover);
  });
  canvas.addEventListener('pointerleave', () => { hover = false; canvas.classList.remove('over'); });
  canvas.addEventListener('pointerup', e => {
    if (!drag.on) return;
    drag.on = false;
    const moved = Math.hypot(e.clientX - drag.sx, e.clientY - drag.sy);
    // Kutuya kısa tıklama (ya da dokunma) ürün bilgilerini açar; sürükleme yalnızca çevirir
    if (moved < 8 && performance.now() - drag.t < 500 && overBox(e)) stage.open(stage.current);
  });
  canvas.addEventListener('pointercancel', () => { drag.on = false; });

  /* ---------- Geçişler ---------- */
  const easeInOut = t => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  const easeOut = t => 1 - (1 - t) * (1 - t);
  let shown = first, anim = null, bgAnim = null, spin = 0;
  const DUR = reduceMotion ? 0.6 : 1.2;

  function startBg(color, prev) {
    bgU.u_prev.value.set(prev);
    bgU.u_color.value.set(color);
    bgAnim = { t0: performance.now(), dur: reduceMotion ? 0.8 : 2.2 };
  }

  function startTransition(to) {
    const from = shown;
    mats.forEach((m, f) => { m.userData.mapB.value = faces[to][f]; });
    shared.u_edge.value.set(products[to].stage);
    startBg(products[to].stage, products[from].stage);
    anim = { from, to, t0: performance.now(), spin0: spin };
  }

  function finishTransition() {
    const { to } = anim;
    mats.forEach((m, f) => { m.map = faces[to][f]; });
    shared.u_progress.value = 0;
    box.scale.copy(dims[to]);
    shown = to;
    anim = null;
    if (stage.current !== shown) startTransition(stage.current);
  }

  stage.onChange(i => { if (!anim && i !== shown) startTransition(i); });

  /* ---------- Döngü ---------- */
  let visible = false, introDone = false;
  new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    if (visible && !introDone) { introDone = true; startBg(products[shown].stage, products[shown].stage); }
  }, { threshold: 0.01 }).observe(stage.el);

  const clock = new THREE.Clock();
  let fSum = 0, fN = 0;
  (function loop() {
    requestAnimationFrame(loop);
    const raw = clock.getDelta();
    const dt = Math.min(raw, 0.05);
    if (!visible) return;
    // Kareler 24 ms'yi aşıyorsa (yaklaşık 40 kare/sn altı) çözünürlüğü bir kademe düşür
    if (ratio > 1 && raw < 0.1) {
      fSum += raw;
      if (++fN === 45) {
        if (fSum / fN > 0.024) { ratio = Math.max(1, ratio - 0.25); renderer.setPixelRatio(ratio); W = 0; }
        fSum = fN = 0;
      }
    }
    const t = clock.elapsedTime;
    layout();
    shared.u_time.value = t;
    bgU.u_time.value = t;

    if (bgAnim) {
      const k = Math.min(1, (performance.now() - bgAnim.t0) / 1000 / bgAnim.dur);
      bgU.u_progress.value = easeOut(k);
      if (k >= 1) bgAnim = null;
    }

    if (anim) {
      const k = Math.min(1, (performance.now() - anim.t0) / 1000 / DUR);
      const e = easeInOut(k);
      shared.u_progress.value = e;
      box.scale.lerpVectors(dims[anim.from], dims[anim.to], e);
      if (!reduceMotion) spin = anim.spin0 + e * Math.PI * 2;
      if (k >= 1) finishTransition();
    }

    // Bırakınca yaylanarak öne dön
    if (!drag.on) {
      drag.vy += (-drag.ry * 60 - drag.vy * 9) * dt;
      drag.vx += (-drag.rx * 60 - drag.vx * 9) * dt;
      drag.ry += drag.vy * dt;
      drag.rx += drag.vx * dt;
    } else { drag.vx = drag.vy = 0; }

    const sway = reduceMotion ? 0 : Math.sin(t * 0.45) * 0.35;
    const bob = reduceMotion ? 0 : Math.sin(t * 1.1) * 0.07;
    group.position.set(anchor.x, anchor.y + bob, 0);
    hov += ((hover && !drag.on ? 1 : 0) - hov) * Math.min(1, dt * 10);
    group.scale.setScalar(fit * (1 + 0.045 * hov));
    group.rotation.set(0.12 + drag.rx, 0.55 + sway + spin + drag.ry, 0);

    const s = box.scale;
    shadow.position.set(anchor.x, anchor.y - (s.y / 2) * fit - 0.12, 0);
    const span = Math.max(s.x, s.z) * fit * 1.9;
    shadow.scale.set(span, span, 1);
    shadow.material.opacity = 1 - bob * 2;

    renderer.clear();
    renderer.render(bgScene, bgCam);
    renderer.render(scene, camera);
  })();
}
