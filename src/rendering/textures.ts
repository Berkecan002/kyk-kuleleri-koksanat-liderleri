import * as THREE from 'three';

const textureCache = new Map<string, THREE.CanvasTexture>();

function makeCanvas(w: number, h: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d')!;
  return [c, ctx];
}

export function getGrassArenaTexture(arenaType: 'emerald' | 'obsidian' | 'glacial'): THREE.CanvasTexture {
  const key = `arena_ground_${arenaType}`;
  if (textureCache.has(key)) return textureCache.get(key)!;

  const [c, ctx] = makeCanvas(512, 512);
  const tiles = 8;
  const tileSize = 512 / tiles;

  const palettes = {
    emerald: { a: '#4f8f46', b: '#437d3b', detail: '#65ab58', dark: '#2f5e29', fleck: '#a7f3d0' },
    obsidian: { a: '#524756', b: '#453b49', detail: '#6b5b6e', dark: '#2d2430', fleck: '#fb923c' },
    glacial: { a: '#b8d8ed', b: '#a5c8e0', detail: '#d6ecfa', dark: '#7ea6c4', fleck: '#ffffff' },
  };
  const pal = palettes[arenaType];

  for (let y = 0; y < tiles; y++) {
    for (let x = 0; x < tiles; x++) {
      ctx.fillStyle = (x + y) % 2 === 0 ? pal.a : pal.b;
      ctx.fillRect(x * tileSize, y * tileSize, tileSize, tileSize);

      // İnce karo çerçevesi
      ctx.strokeStyle = 'rgba(0,0,0,0.08)';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(x * tileSize + 1, y * tileSize + 1, tileSize - 2, tileSize - 2);
    }
  }

  // Yüzey detayları (çimen tutamları / bazalt çatlakları / buz kristalleri)
  for (let i = 0; i < 420; i++) {
    const px = Math.random() * 512;
    const py = Math.random() * 512;
    ctx.fillStyle = i % 5 === 0 ? pal.fleck : i % 2 === 0 ? pal.detail : pal.dark;
    ctx.globalAlpha = i % 5 === 0 ? 0.35 : 0.25;

    if (arenaType === 'emerald') {
      ctx.beginPath();
      ctx.moveTo(px, py);
      ctx.lineTo(px - 2, py - 7);
      ctx.lineTo(px + 2, py - 2);
      ctx.fill();
    } else if (arenaType === 'obsidian') {
      ctx.fillRect(px, py, 5 + Math.random() * 8, 1.5);
    } else {
      ctx.beginPath();
      ctx.arc(px, py, 1.5 + Math.random() * 2.5, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.globalAlpha = 1;

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 5);
  tex.colorSpace = THREE.SRGBColorSpace;
  textureCache.set(key, tex);
  return tex;
}

/**
 * Savaş arenası dışındaki geniş çayır ve vadi zemini için dikişsiz (seamless) doğal yeşil çim dokusu
 */
export function getOuterMeadowGrassTexture(): THREE.CanvasTexture {
  const key = 'outer_meadow_grass_v1';
  if (textureCache.has(key)) return textureCache.get(key)!;

  const [c, ctx] = makeCanvas(512, 512);

  // Doğal zengin yeşil çayır tabanı
  ctx.fillStyle = '#3f7e38';
  ctx.fillRect(0, 0, 512, 512);

  // Yumuşak organik çim ve yosun ton geçişleri (dikişsiz görünüm için kenarlardan taşmayan yumuşak kümeler)
  for (let i = 0; i < 140; i++) {
    const px = Math.random() * 512;
    const py = Math.random() * 512;
    const r = 18 + Math.random() * 44;
    const grad = ctx.createRadialGradient(px, py, 2, px, py, r);
    const shade = i % 3 === 0 ? 'rgba(82, 154, 71, 0.28)' : i % 3 === 1 ? 'rgba(46, 98, 41, 0.26)' : 'rgba(69, 136, 59, 0.22)';
    grad.addColorStop(0, shade);
    grad.addColorStop(1, 'rgba(63, 126, 56, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(px, py, r, 0, Math.PI * 2);
    ctx.fill();
  }

  // Yoğun çimen yaprakları, yonca tutamları ve minik kır çiçekleri
  for (let i = 0; i < 1100; i++) {
    const px = Math.random() * 512;
    const py = Math.random() * 512;

    if (i % 38 === 0) {
      // Minik sarı/beyaz çayır çiçekleri
      ctx.fillStyle = i % 76 === 0 ? 'rgba(254, 240, 138, 0.65)' : 'rgba(217, 249, 157, 0.55)';
      ctx.beginPath();
      ctx.arc(px, py, 1.8, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.fillStyle = i % 3 === 0 ? '#58a84d' : i % 3 === 1 ? '#2e6128' : '#4a9140';
      ctx.globalAlpha = 0.42;
      const h = 5 + Math.random() * 6;
      const tilt = (Math.random() - 0.5) * 4;
      ctx.beginPath();
      ctx.moveTo(px, py);
      ctx.lineTo(px + tilt - 1.4, py - h);
      ctx.lineTo(px + 1.5, py - 1);
      ctx.fill();
    }
  }
  ctx.globalAlpha = 1;

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(18, 18);
  tex.colorSpace = THREE.SRGBColorSpace;
  textureCache.set(key, tex);
  return tex;
}

export function getStonePathTexture(tintHex: string): THREE.CanvasTexture {
  const key = `stone_path_${tintHex}`;
  if (textureCache.has(key)) return textureCache.get(key)!;

  const [c, ctx] = makeCanvas(256, 256);
  ctx.fillStyle = tintHex;
  ctx.fillRect(0, 0, 256, 256);

  // Arnavut kaldırımı / kesme taş bloklar
  const rows = 8;
  const rowH = 256 / rows;
  for (let r = 0; r < rows; r++) {
    const offset = (r % 2) * 20;
    let x = -offset;
    while (x < 256) {
      const w = 34 + ((r * 17 + x) % 18);
      ctx.fillStyle = (x + r) % 3 === 0 ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.07)';
      ctx.fillRect(x + 2, r * rowH + 2, w - 4, rowH - 4);
      ctx.strokeStyle = 'rgba(0,0,0,0.22)';
      ctx.lineWidth = 2;
      ctx.strokeRect(x + 1, r * rowH + 1, w - 2, rowH - 2);
      x += w;
    }
  }

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(1.5, 6);
  tex.colorSpace = THREE.SRGBColorSpace;
  textureCache.set(key, tex);
  return tex;
}

export function getRiverTexture(type: 'aether_water' | 'molten_lava' | 'aurora_ice'): THREE.CanvasTexture {
  const key = `river_${type}`;
  if (textureCache.has(key)) return textureCache.get(key)!;

  const [c, ctx] = makeCanvas(512, 256);
  const grad = ctx.createLinearGradient(0, 0, 0, 256);

  if (type === 'aether_water') {
    grad.addColorStop(0, '#0d9488');
    grad.addColorStop(0.5, '#06b6d4');
    grad.addColorStop(1, '#0284c7');
  } else if (type === 'molten_lava') {
    grad.addColorStop(0, '#7c2d12');
    grad.addColorStop(0.5, '#ea580c');
    grad.addColorStop(1, '#9a3412');
  } else {
    grad.addColorStop(0, '#1e3a8a');
    grad.addColorStop(0.5, '#38bdf8');
    grad.addColorStop(1, '#312e81');
  }
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 256);

  // Akıntı dalgaları / kor damarları / aurora çizgileri
  for (let i = 0; i < 65; i++) {
    const y = Math.random() * 256;
    const x = Math.random() * 512;
    const len = 35 + Math.random() * 90;
    ctx.strokeStyle =
      type === 'aether_water'
        ? 'rgba(167, 243, 208, 0.35)'
        : type === 'molten_lava'
        ? 'rgba(254, 240, 138, 0.55)'
        : 'rgba(196, 181, 253, 0.42)';
    ctx.lineWidth = 2 + Math.random() * 3;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + len * 0.5, y + (Math.random() - 0.5) * 16, x + len, y);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 1);
  tex.colorSpace = THREE.SRGBColorSpace;
  textureCache.set(key, tex);
  return tex;
}

export function getRuneCircleTexture(colorHex: string): THREE.CanvasTexture {
  const key = `rune_circle_${colorHex}`;
  if (textureCache.has(key)) return textureCache.get(key)!;

  const [c, ctx] = makeCanvas(256, 256);
  ctx.clearRect(0, 0, 256, 256);
  const cx = 128;
  const cy = 128;

  ctx.strokeStyle = colorHex;
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(cx, cy, 114, 0, Math.PI * 2);
  ctx.stroke();

  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.arc(cx, cy, 94, 0, Math.PI * 2);
  ctx.stroke();

  // Rün sembolleri ve yıldız geometrisi
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    const x1 = cx + Math.cos(a) * 94;
    const y1 = cy + Math.sin(a) * 94;
    const x2 = cx + Math.cos(a) * 114;
    const y2 = cy + Math.sin(a) * 114;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();

    const rx = cx + Math.cos(a + 0.26) * 104;
    const ry = cy + Math.sin(a + 0.26) * 104;
    ctx.fillStyle = colorHex;
    ctx.beginPath();
    ctx.arc(rx, ry, 3, 0, Math.PI * 2);
    ctx.fill();
  }

  // İç yumuşak ışıma
  const rad = ctx.createRadialGradient(cx, cy, 10, cx, cy, 116);
  rad.addColorStop(0, 'rgba(255,255,255,0.05)');
  rad.addColorStop(0.75, `${colorHex}33`);
  rad.addColorStop(1, `${colorHex}88`);
  ctx.fillStyle = rad;
  ctx.beginPath();
  ctx.arc(cx, cy, 114, 0, Math.PI * 2);
  ctx.fill();

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  textureCache.set(key, tex);
  return tex;
}

export function getMasonryTexture(baseColor: string, mortarColor: string): THREE.CanvasTexture {
  const key = `masonry_${baseColor}_${mortarColor}`;
  if (textureCache.has(key)) return textureCache.get(key)!;

  const [c, ctx] = makeCanvas(256, 256);
  ctx.fillStyle = baseColor;
  ctx.fillRect(0, 0, 256, 256);

  const rows = 8;
  const h = 256 / rows;
  for (let r = 0; r < rows; r++) {
    const off = (r % 2) * 32;
    for (let x = -off; x < 256; x += 64) {
      ctx.fillStyle = (r + x) % 3 === 0 ? 'rgba(255,255,255,0.07)' : 'rgba(0,0,0,0.06)';
      ctx.fillRect(x + 2, r * h + 2, 60, h - 4);
      ctx.strokeStyle = mortarColor;
      ctx.lineWidth = 2.5;
      ctx.strokeRect(x, r * h, 64, h);
    }
  }

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  textureCache.set(key, tex);
  return tex;
}
