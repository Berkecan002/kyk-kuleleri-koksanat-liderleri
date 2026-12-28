import { Team } from '../types/game';

/**
 * Savaş Alanı Koordinat Sistemi (Metre cinsinden):
 * X ekseni: Sol (-9.0) -> Sağ (+9.0), Toplam genişlik = 18m
 * Z ekseni: Rakip Kuzey (-15.0) -> Nehir (0.0) -> Oyuncu Güney (+15.0), Toplam uzunluk = 30m
 * Nehir şeridi: Z in [-1.35, +1.35]
 * Sol Köprü Merkezi: X = -4.8, genişlik = 2.8m (X in [-6.2, -3.4])
 * Sağ Köprü Merkezi: X = +4.8, genişlik = 2.8m (X in [+3.4, +6.2])
 */
export const ARENA_HALF_WIDTH = 9.0;
export const ARENA_HALF_LENGTH = 15.0;
export const RIVER_HALF_WIDTH = 1.35;
export const LEFT_BRIDGE_X = -4.8;
export const RIGHT_BRIDGE_X = 4.8;
export const BRIDGE_HALF_WIDTH = 1.45;

export const TOWER_POSITIONS = {
  player: {
    left: { x: -4.8, z: 9.2 },
    right: { x: 4.8, z: 9.2 },
    king: { x: 0.0, z: 12.6 },
  },
  enemy: {
    left: { x: -4.8, z: -9.2 },
    right: { x: 4.8, z: -9.2 },
    king: { x: 0.0, z: -12.6 },
  },
} as const;

export function clamp(val: number, min: number, max: number): number {
  return val < min ? min : val > max ? max : val;
}

export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

export function dist2D(x1: number, z1: number, x2: number, z2: number): number {
  const dx = x2 - x1;
  const dz = z2 - z1;
  return Math.hypot(dx, dz);
}

export function distSq2D(x1: number, z1: number, x2: number, z2: number): number {
  const dx = x2 - x1;
  const dz = z2 - z1;
  return dx * dx + dz * dz;
}

export function lerpAngle(current: number, target: number, t: number): number {
  let diff = ((target - current + Math.PI) % (Math.PI * 2)) - Math.PI;
  if (diff < -Math.PI) diff += Math.PI * 2;
  return current + diff * clamp(t, 0, 1);
}

export function isOnBridge(x: number): boolean {
  return (
    Math.abs(x - LEFT_BRIDGE_X) <= BRIDGE_HALF_WIDTH ||
    Math.abs(x - RIGHT_BRIDGE_X) <= BRIDGE_HALF_WIDTH
  );
}

export function isInRiverHazard(x: number, z: number): boolean {
  if (Math.abs(z) > RIVER_HALF_WIDTH) return false;
  return !isOnBridge(x);
}

/**
 * Kart yerleştirme geçerliliğini kontrol eder.
 * Büyüler haritanın her yerine atılabilir.
 * Birlikler ve binalar kendi yarı sahamıza yerleştirilebilir;
 * rakibin sol veya sağ muhafız kulesi yıkıldıysa o koridorda ileri cep (pocket) açılır!
 */
export function isDeploymentValid(
  team: Team,
  isSpell: boolean,
  x: number,
  z: number,
  enemyLeftTowerDown: boolean,
  enemyRightTowerDown: boolean,
  existingBuildings: Array<{ x: number; z: number; radius: number }>
): boolean {
  const margin = 0.75;
  if (Math.abs(x) > ARENA_HALF_WIDTH - margin || Math.abs(z) > ARENA_HALF_LENGTH - margin) {
    return false;
  }

  if (isSpell) {
    return true;
  }

  // Nehir üstüne birlik/bina koyulamaz
  if (Math.abs(z) <= RIVER_HALF_WIDTH + 0.45) {
    return false;
  }

  // Kule/bina üstüne çakışacak şekilde koyulamaz
  for (const b of existingBuildings) {
    if (dist2D(x, z, b.x, b.z) < b.radius + 0.85) {
      return false;
    }
  }

  if (team === 'player') {
    // Normal kendi yarı sahamız: z >= 1.85
    if (z >= RIVER_HALF_WIDTH + 0.5) return true;
    // Sol cep açıldıysa: z in [-5.4, -1.85] ve x <= 0.2
    if (enemyLeftTowerDown && x <= 0.2 && z >= -5.4 && z <= -(RIVER_HALF_WIDTH + 0.5)) {
      return true;
    }
    // Sağ cep açıldıysa: z in [-5.4, -1.85] ve x >= -0.2
    if (enemyRightTowerDown && x >= -0.2 && z >= -5.4 && z <= -(RIVER_HALF_WIDTH + 0.5)) {
      return true;
    }
    return false;
  } else {
    // Rakip kendi yarı sahası: z <= -1.85
    if (z <= -(RIVER_HALF_WIDTH + 0.5)) return true;
    if (enemyLeftTowerDown && x <= 0.2 && z <= 5.4 && z >= RIVER_HALF_WIDTH + 0.5) {
      return true;
    }
    if (enemyRightTowerDown && x >= -0.2 && z <= 5.4 && z >= RIVER_HALF_WIDTH + 0.5) {
      return true;
    }
    return false;
  }
}

/**
 * Bir noktanın en yakın geçerli yerleştirme koordinatına sıkıştırılmasını sağlar
 */
export function clampToArena(x: number, z: number, margin = 0.8): { x: number; z: number } {
  return {
    x: clamp(x, -ARENA_HALF_WIDTH + margin, ARENA_HALF_WIDTH + margin),
    z: clamp(z, -ARENA_HALF_LENGTH + margin, ARENA_HALF_LENGTH + margin),
  };
}

/**
 * Kara birlikleri için nehir ve köprü yol bulma ara hedefi (Waypoint) hesaplar.
 * Hava birlikleri doğrudan hedefe uçabilir; kara birlikleri karşı yakadaki hedefe giderken
 * en uygun köprü girişinden -> köprü çıkışına yürür.
 */
export function computeNavigationTarget(
  isFlying: boolean,
  fromX: number,
  fromZ: number,
  toX: number,
  toZ: number
): { x: number; z: number } {
  if (isFlying) {
    return { x: toX, z: toZ };
  }

  const riverGateZ = RIVER_HALF_WIDTH + 0.45;
  const fromSouth = fromZ > 0.25;
  const fromNorth = fromZ < -0.25;
  const toSouth = toZ > 0.25;
  const toNorth = toZ < -0.25;

  // Eğer nehrin karşı yakasına geçmesi gerekiyorsa
  if ((fromSouth && toNorth) || (fromNorth && toSouth)) {
    // Hangi köprü toplam yol açısından daha yakın?
    const leftCost = Math.abs(fromX - LEFT_BRIDGE_X) + Math.abs(toX - LEFT_BRIDGE_X) * 0.65;
    const rightCost = Math.abs(fromX - RIGHT_BRIDGE_X) + Math.abs(toX - RIGHT_BRIDGE_X) * 0.65;
    const bridgeX = leftCost <= rightCost ? LEFT_BRIDGE_X : RIGHT_BRIDGE_X;

    // Henüz köprü hizasına girmediyse önce köprü ağzına yönel
    if (Math.abs(fromX - bridgeX) > BRIDGE_HALF_WIDTH * 0.72) {
      const entryZ = fromSouth ? Math.min(fromZ, riverGateZ + 0.4) : Math.max(fromZ, -(riverGateZ + 0.4));
      return { x: bridgeX, z: entryZ };
    }

    // Köprü hizasındaysa karşı yakadaki çıkış kapısına yürü
    const exitZ = fromSouth ? -(riverGateZ + 0.35) : riverGateZ + 0.35;
    const clampedBridgeX = clamp(
      lerp(fromX, bridgeX, 0.35),
      bridgeX - BRIDGE_HALF_WIDTH * 0.65,
      bridgeX + BRIDGE_HALF_WIDTH * 0.65
    );
    return { x: clampedBridgeX, z: exitZ };
  }

  // Eğer birlik şu an köprü üstündeyse (|z| <= riverGateZ) ve hedef aynı yakadaysa bile nehre düşmeden çık
  if (Math.abs(fromZ) <= riverGateZ) {
    const nearestBridgeX =
      Math.abs(fromX - LEFT_BRIDGE_X) <= Math.abs(fromX - RIGHT_BRIDGE_X)
        ? LEFT_BRIDGE_X
        : RIGHT_BRIDGE_X;
    const safeX = clamp(
      toX,
      nearestBridgeX - BRIDGE_HALF_WIDTH * 0.7,
      nearestBridgeX + BRIDGE_HALF_WIDTH * 0.7
    );
    if (Math.abs(toZ) > riverGateZ) {
      return { x: safeX, z: toZ > 0 ? riverGateZ + 0.35 : -(riverGateZ + 0.35) };
    }
  }

  return { x: toX, z: toZ };
}

/**
 * Kart seviye çarpanı: Her seviye +%9 can ve +%9 hasar kazandırır (Seviye 1 = 1.0x)
 */
export function levelStatScale(level: number): number {
  return Math.pow(1.09, Math.max(0, level - 1));
}
