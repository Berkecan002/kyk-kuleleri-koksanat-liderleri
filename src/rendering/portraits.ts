import * as THREE from 'three';
import { CARDS } from '../data/cards';
import { CardDefinition } from '../types/game';
import { buildCardModel } from './models';

const portraitCache = new Map<string, string>();

/**
 * Her kartın kendi 3D karakter / bina / büyü dioramasını 3 noktalı stüdyo ışıklandırması
 * ve 3/4 kahraman kamera açısıyla render ederek net, tam kadraj kart portresi üretir.
 */
export function generateAllCardPortraits(): Map<string, string> {
  if (portraitCache.size >= CARDS.length) {
    return portraitCache;
  }

  const width = 240;
  const height = 240;

  const offscreen3D = document.createElement('canvas');
  offscreen3D.width = width;
  offscreen3D.height = height;

  let renderer: THREE.WebGLRenderer | null = null;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas: offscreen3D,
      alpha: true,
      antialias: true,
      preserveDrawingBuffer: true,
    });
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.28;
  } catch {
    renderer = null;
  }

  const composite = document.createElement('canvas');
  composite.width = width;
  composite.height = height;
  const ctx = composite.getContext('2d')!;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 40);

  const keyLight = new THREE.DirectionalLight(0xfffbeb, 2.5);
  keyLight.position.set(4, 6, 5);
  const fillLight = new THREE.DirectionalLight(0x93c5fd, 1.35);
  fillLight.position.set(-4, 3, 3);
  const rimLight = new THREE.PointLight(0xffffff, 2.8, 15);
  rimLight.position.set(-1, 4, -4);
  const ambient = new THREE.AmbientLight(0xffffff, 1.0);
  scene.add(keyLight, fillLight, rimLight, ambient);

  for (const card of CARDS) {
    drawPortraitBackdrop(ctx, card, width, height);

    if (renderer) {
      const modelGroup = new THREE.Group();
      scene.add(modelGroup);
      rimLight.color.set(card.visualTheme.glow);

      const rig = buildCardModel(card.id, 'player', false);
      rig.body.position.y = 0;

      // Karakter tipine göre en karakteristik 3/4 kahraman duruş açısı
      const heroYaw =
        card.isFlying || card.id === 'aether_lancer'
          ? 0.72
          : card.type === 'building'
          ? 0.62
          : 0.48;

      if (card.spawnCount >= 2 && card.spawnCount <= 4) {
        rig.root.position.set(-0.24, 0, 0.22);
        rig.root.rotation.y = heroYaw;
        modelGroup.add(rig.root);

        const second = buildCardModel(card.id, 'player', false);
        second.body.position.y = 0;
        second.root.position.set(0.32, 0.04, -0.26);
        second.root.rotation.y = heroYaw - 0.35;
        second.root.scale.setScalar(0.86);
        modelGroup.add(second.root);
      } else if (card.spawnCount >= 8) {
        // Kalabalık sürü kartında üçlü mini formasyon göster
        for (const [ox, oz, sc] of [
          [0, 0.24, 1.0],
          [-0.36, -0.18, 0.88],
          [0.36, -0.18, 0.88],
        ]) {
          const unit = buildCardModel(card.id, 'player', false);
          unit.body.position.y = 0;
          unit.root.position.set(ox, 0, oz);
          unit.root.rotation.y = heroYaw;
          unit.root.scale.setScalar(sc);
          modelGroup.add(unit.root);
        }
      } else {
        rig.root.rotation.y = heroYaw;
        modelGroup.add(rig.root);
      }

      // Sınır kutusunu ölç ve üstteki maliyet/seviye rozetlerine çarpmayacak güvenli marj bırak!
      const box = new THREE.Box3().setFromObject(modelGroup);
      const center = new THREE.Vector3();
      const size = new THREE.Vector3();
      box.getCenter(center);
      box.getSize(size);
      const maxDim = Math.max(size.x * 0.95, size.y * 1.15, size.z * 0.95, 0.95);
      const dist = maxDim * 2.05;

      camera.position.set(
        center.x + dist * 0.46,
        center.y + maxDim * 0.36,
        center.z + dist * 0.92
      );
      camera.lookAt(center.x, center.y + maxDim * 0.05, center.z);

      renderer.clear();
      renderer.render(scene, camera);
      ctx.drawImage(offscreen3D, 0, 0);

      scene.remove(modelGroup);
    }

    drawPortraitForegroundVignette(ctx, card, width, height);
    portraitCache.set(card.id, composite.toDataURL('image/png'));
  }

  if (renderer) {
    renderer.dispose();
  }

  return portraitCache;
}

function drawPortraitBackdrop(
  ctx: CanvasRenderingContext2D,
  card: CardDefinition,
  w: number,
  h: number
): void {
  ctx.clearRect(0, 0, w, h);

  const grad = ctx.createRadialGradient(w * 0.5, h * 0.46, 14, w * 0.5, h * 0.5, w * 0.78);
  grad.addColorStop(0, card.visualTheme.glow);
  grad.addColorStop(0.52, card.visualTheme.primary);
  grad.addColorStop(1, '#090f1d');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  // Arka plan mistik rün çemberi
  ctx.save();
  ctx.translate(w * 0.5, h * 0.48);
  ctx.strokeStyle = `${card.visualTheme.accent}55`;
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.arc(0, 0, w * 0.35, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = `${card.visualTheme.secondary}33`;
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.arc(0, 0, w * 0.27, 0, Math.PI * 2);
  ctx.stroke();

  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * w * 0.27, Math.sin(a) * w * 0.27);
    ctx.lineTo(Math.cos(a) * w * 0.41, Math.sin(a) * w * 0.41);
    ctx.stroke();
  }
  ctx.restore();
}

function drawPortraitForegroundVignette(
  ctx: CanvasRenderingContext2D,
  card: CardDefinition,
  w: number,
  h: number
): void {
  const bottomGrad = ctx.createLinearGradient(0, h * 0.74, 0, h);
  bottomGrad.addColorStop(0, 'rgba(9, 13, 22, 0)');
  bottomGrad.addColorStop(1, 'rgba(9, 13, 22, 0.72)');
  ctx.fillStyle = bottomGrad;
  ctx.fillRect(0, h * 0.74, w, h * 0.26);

  ctx.fillStyle = `${card.visualTheme.secondary}99`;
  for (let i = 0; i < 6; i++) {
    const px = 26 + ((i * 39) % (w - 52));
    const py = 24 + ((i * 49) % (h - 76));
    ctx.beginPath();
    ctx.arc(px, py, 1.8, 0, Math.PI * 2);
    ctx.fill();
  }
}

export function getCardPortrait(cardId: string): string {
  if (portraitCache.size === 0) {
    generateAllCardPortraits();
  }
  return portraitCache.get(cardId) || '';
}
