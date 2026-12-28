import * as THREE from 'three';
import { Team } from '../types/game';
import { getMasonryTexture } from './textures';

export interface UnitModelRig {
  root: THREE.Group;
  body: THREE.Group;
  head: THREE.Group | null;
  leftArm: THREE.Group | null;
  rightArm: THREE.Group | null;
  leftLeg: THREE.Group | null;
  rightLeg: THREE.Group | null;
  leftWing: THREE.Group | null;
  rightWing: THREE.Group | null;
  turret: THREE.Group | null;
  propellerOrCore: THREE.Object3D | null;
  shieldMesh: THREE.Object3D | null;
  auraMesh: THREE.Object3D | null;
  teamRing: THREE.Mesh | null;
  materials: THREE.MeshStandardMaterial[];
  baseY: number;
  baseBodyScale: number;
}

function mat(
  color: string | number,
  roughness = 0.55,
  metalness = 0.2,
  emissive: string | number = 0x000000,
  emissiveIntensity = 0
): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({
    color,
    roughness,
    metalness,
    emissive,
    emissiveIntensity,
  });
}

function collectMaterials(root: THREE.Object3D): THREE.MeshStandardMaterial[] {
  const list: THREE.MeshStandardMaterial[] = [];
  const seen = new Set<THREE.Material>();
  root.traverse((obj) => {
    if (obj instanceof THREE.Mesh) {
      obj.castShadow = true;
      obj.receiveShadow = true;
      const m = obj.material;
      if (m instanceof THREE.MeshStandardMaterial && !seen.has(m)) {
        seen.add(m);
        m.userData.origEmissive = m.emissive.getHex();
        m.userData.origEmissiveIntensity = m.emissiveIntensity;
        list.push(m);
      }
    }
  });
  return list;
}

function teamColors(team: Team) {
  return team === 'player'
    ? { cloth: '#2563eb', clothDark: '#1e3a8a', accent: '#38bdf8', ring: 0x38bdf8 }
    : { cloth: '#dc2626', clothDark: '#7f1d1d', accent: '#fb7185', ring: 0xf43f5e };
}

function createHumanoidBase(
  tc: ReturnType<typeof teamColors>,
  opts: {
    scale?: number;
    skinColor?: string;
    torsoColor?: string;
    metalness?: number;
    legColor?: string;
    bulky?: number;
    robed?: boolean;
  }
) {
  const s = opts.scale ?? 1;
  const bulky = opts.bulky ?? 1;
  const body = new THREE.Group();
  body.scale.setScalar(s);

  const skinM = mat(opts.skinColor ?? '#f1c29b', 0.65, 0.05);
  const torsoM = mat(opts.torsoColor ?? tc.cloth, 0.45, opts.metalness ?? 0.35);
  const trimM = mat(tc.cloth, 0.5, 0.2);
  const goldTrimM = mat('#f59e0b', 0.35, 0.75);
  const legM = mat(opts.legColor ?? '#334155', 0.65, 0.2);

  // Gövde + Omuzluklar + Kemer Tokası + Pelerin
  if (opts.robed) {
    const robe = new THREE.Mesh(
      new THREE.CylinderGeometry(0.18 * bulky, 0.33 * bulky, 0.72, 12),
      torsoM
    );
    robe.position.y = 0.42;
    body.add(robe);

    const collar = new THREE.Mesh(
      new THREE.TorusGeometry(0.19 * bulky, 0.045, 8, 16),
      trimM
    );
    collar.rotation.x = Math.PI / 2;
    collar.position.y = 0.76;
    body.add(collar);

    const belt = new THREE.Mesh(
      new THREE.CylinderGeometry(0.215 * bulky, 0.225 * bulky, 0.09, 12),
      trimM
    );
    belt.position.y = 0.5;
    body.add(belt);

    const buckle = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.1, 0.06), goldTrimM);
    buckle.position.set(0, 0.5, 0.21 * bulky);
    body.add(buckle);
  } else {
    const chest = new THREE.Mesh(
      new THREE.CylinderGeometry(0.23 * bulky, 0.18 * bulky, 0.46, 12),
      torsoM
    );
    chest.position.y = 0.62;
    body.add(chest);

    // Omuz zırhları (Pauldrons)
    for (const sx of [-1, 1]) {
      const pauldron = new THREE.Mesh(
        new THREE.SphereGeometry(0.115 * bulky, 10, 8, 0, Math.PI * 2, 0, Math.PI * 0.65),
        trimM
      );
      pauldron.position.set(sx * 0.25 * bulky, 0.8, 0);
      pauldron.rotation.z = -sx * 0.35;
      body.add(pauldron);
    }

    // Sırt pelerini
    const cape = new THREE.Mesh(
      new THREE.BoxGeometry(0.34 * bulky, 0.52, 0.04),
      trimM
    );
    cape.position.set(0, 0.54, -0.19 * bulky);
    cape.rotation.x = 0.14;
    body.add(cape);

    const tunic = new THREE.Mesh(
      new THREE.CylinderGeometry(0.19 * bulky, 0.23 * bulky, 0.18, 12),
      trimM
    );
    tunic.position.y = 0.38;
    body.add(tunic);

    const buckle = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.08, 0.06), goldTrimM);
    buckle.position.set(0, 0.43, 0.2 * bulky);
    body.add(buckle);
  }

  // Baş
  const head = new THREE.Group();
  head.position.set(0, opts.robed ? 0.88 : 0.94, 0);
  const skull = new THREE.Mesh(new THREE.SphereGeometry(0.16, 12, 10), skinM);
  head.add(skull);
  // Gözler
  const eyeM = mat('#1e293b', 0.3, 0.1);
  const eyeL = new THREE.Mesh(new THREE.SphereGeometry(0.026, 6, 6), eyeM);
  const eyeR = eyeL.clone();
  eyeL.position.set(-0.055, 0.02, 0.14);
  eyeR.position.set(0.055, 0.02, 0.14);
  head.add(eyeL, eyeR);
  body.add(head);

  // Kollar
  const leftArm = new THREE.Group();
  leftArm.position.set(-0.26 * bulky, opts.robed ? 0.72 : 0.78, 0);
  const armMeshL = new THREE.Mesh(new THREE.CapsuleGeometry(0.065 * bulky, 0.24, 4, 8), torsoM);
  armMeshL.position.y = -0.14;
  leftArm.add(armMeshL);
  body.add(leftArm);

  const rightArm = new THREE.Group();
  rightArm.position.set(0.26 * bulky, opts.robed ? 0.72 : 0.78, 0);
  const armMeshR = new THREE.Mesh(new THREE.CapsuleGeometry(0.065 * bulky, 0.24, 4, 8), torsoM);
  armMeshR.position.y = -0.14;
  rightArm.add(armMeshR);
  body.add(rightArm);

  // Bacaklar
  let leftLeg: THREE.Group | null = null;
  let rightLeg: THREE.Group | null = null;
  if (!opts.robed) {
    leftLeg = new THREE.Group();
    leftLeg.position.set(-0.1 * bulky, 0.34, 0);
    const legMeshL = new THREE.Mesh(new THREE.CapsuleGeometry(0.072 * bulky, 0.22, 4, 8), legM);
    legMeshL.position.y = -0.16;
    leftLeg.add(legMeshL);
    body.add(leftLeg);

    rightLeg = new THREE.Group();
    rightLeg.position.set(0.1 * bulky, 0.34, 0);
    const legMeshR = new THREE.Mesh(new THREE.CapsuleGeometry(0.072 * bulky, 0.22, 4, 8), legM);
    legMeshR.position.y = -0.16;
    rightLeg.add(legMeshR);
    body.add(rightLeg);
  }

  return { body, head, leftArm, rightArm, leftLeg, rightLeg };
}

export function buildTowerModel(team: Team, isKing: boolean): UnitModelRig {
  const tc = teamColors(team);
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);

  const stoneTex = getMasonryTexture(
    team === 'player' ? '#cbd5e1' : '#d6c7c7',
    team === 'player' ? '#64748b' : '#574144'
  );
  const stoneM = new THREE.MeshStandardMaterial({
    map: stoneTex,
    roughness: 0.75,
    metalness: 0.1,
  });
  const roofM = mat(tc.cloth, 0.45, 0.25);
  const goldM = mat('#f59e0b', 0.35, 0.75);
  const darkIronM = mat('#334155', 0.4, 0.75);
  const crystalM = mat(tc.accent, 0.2, 0.1, tc.accent, 0.85);

  const w = isKing ? 2.3 : 1.7;
  const h = isKing ? 2.7 : 2.15;

  // Alt taş kaide
  const plinth = new THREE.Mesh(new THREE.BoxGeometry(w * 1.16, 0.45, w * 1.16), darkIronM);
  plinth.position.y = 0.225;
  body.add(plinth);

  // Ana kule gövdesi (hafif yukarı daralan burç)
  const shaft = new THREE.Mesh(
    new THREE.CylinderGeometry(w * 0.52, w * 0.64, h, 8),
    stoneM
  );
  shaft.position.y = 0.45 + h * 0.5;
  body.add(shaft);

  // Kral kulesiyse yan destek kulecikleri ekle
  if (isKing) {
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const corner = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.38, h * 0.82, 6), stoneM);
        corner.position.set(sx * 0.86, 0.45 + h * 0.41, sz * 0.86);
        body.add(corner);
        const cap = new THREE.Mesh(new THREE.ConeGeometry(0.38, 0.5, 6), roofM);
        cap.position.set(sx * 0.86, 0.45 + h * 0.82 + 0.25, sz * 0.86);
        body.add(cap);
      }
    }
  }

  // Üst mazgal balkonu ve takım sancakları
  const crownY = 0.45 + h;
  const platform = new THREE.Mesh(new THREE.CylinderGeometry(w * 0.66, w * 0.56, 0.32, 8), darkIronM);
  platform.position.y = crownY;
  body.add(platform);

  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const merlon = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.28, 0.22), stoneM);
    merlon.position.set(Math.cos(a) * w * 0.58, crownY + 0.24, Math.sin(a) * w * 0.58);
    merlon.rotation.y = -a;
    body.add(merlon);
  }

  // Ön sancak
  const banner = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.95, 0.06), roofM);
  banner.position.set(0, crownY - 0.8, team === 'player' ? -w * 0.58 : w * 0.58);
  body.add(banner);
  const emblem = new THREE.Mesh(new THREE.OctahedronGeometry(0.18, 0), goldM);
  emblem.position.set(0, crownY - 0.78, team === 'player' ? -(w * 0.58 + 0.05) : w * 0.58 + 0.05);
  body.add(emblem);

  // Dönen üst taret (Muhafız kulesinde kristal arbalet tareti, Ana üste ağır kuşatma topu)
  const turret = new THREE.Group();
  turret.position.set(0, crownY + 0.22, 0);
  body.add(turret);

  if (isKing) {
    const dome = new THREE.Mesh(new THREE.SphereGeometry(0.52, 12, 10), goldM);
    turret.add(dome);
    const cannonBarrel = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.28, 1.15, 12), darkIronM);
    cannonBarrel.rotation.x = Math.PI / 2;
    cannonBarrel.position.set(0, 0.18, 0.48);
    turret.add(cannonBarrel);
    const muzzleRing = new THREE.Mesh(new THREE.TorusGeometry(0.23, 0.05, 8, 16), goldM);
    muzzleRing.position.set(0, 0.18, 1.02);
    turret.add(muzzleRing);
    const core = new THREE.Mesh(new THREE.OctahedronGeometry(0.22, 0), crystalM);
    core.position.set(0, 0.62, 0);
    turret.add(core);
  } else {
    const baseHub = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.38, 0.34, 8), goldM);
    baseHub.position.y = 0.15;
    turret.add(baseHub);
    const bowArm = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.08, 0.14), goldM);
    bowArm.position.set(0, 0.32, 0.22);
    turret.add(bowArm);
    const rail = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.14, 0.85), darkIronM);
    rail.position.set(0, 0.3, 0.22);
    turret.add(rail);
    const crystal = new THREE.Mesh(new THREE.OctahedronGeometry(0.2, 0), crystalM);
    crystal.position.set(0, 0.5, 0);
    turret.add(crystal);
  }

  return {
    root,
    body,
    head: null,
    leftArm: null,
    rightArm: null,
    leftLeg: null,
    rightLeg: null,
    leftWing: null,
    rightWing: null,
    turret,
    propellerOrCore: null,
    shieldMesh: null,
    auraMesh: null,
    teamRing: null,
    materials: collectMaterials(root),
    baseY: 0,
    baseBodyScale: 1,
  };
}

export function buildCardModel(cardId: string, team: Team, includeTeamRing = true): UnitModelRig {
  const tc = teamColors(team);
  const root = new THREE.Group();

  let teamRing: THREE.Mesh | null = null;
  if (includeTeamRing) {
    const ringGeo = new THREE.RingGeometry(0.48, 0.6, 24);
    ringGeo.rotateX(-Math.PI / 2);
    const ringMat = new THREE.MeshBasicMaterial({
      color: tc.ring,
      transparent: true,
      opacity: 0.55,
      side: THREE.DoubleSide,
    });
    teamRing = new THREE.Mesh(ringGeo, ringMat);
    teamRing.position.y = 0.03;
    root.add(teamRing);
  }

  let body = new THREE.Group();
  let head: THREE.Group | null = null;
  let leftArm: THREE.Group | null = null;
  let rightArm: THREE.Group | null = null;
  let leftLeg: THREE.Group | null = null;
  let rightLeg: THREE.Group | null = null;
  let leftWing: THREE.Group | null = null;
  let rightWing: THREE.Group | null = null;
  let turret: THREE.Group | null = null;
  let propellerOrCore: THREE.Object3D | null = null;
  let shieldMesh: THREE.Object3D | null = null;
  let auraMesh: THREE.Object3D | null = null;
  let baseY = 0;

  const steelM = mat('#cbd5e1', 0.3, 0.8);
  const darkMetalM = mat('#334155', 0.4, 0.75);
  const goldM = mat('#f59e0b', 0.32, 0.78);
  const woodM = mat('#78350f', 0.75, 0.1);

  switch (cardId) {
    // ---------------- 1. DEMİR MUHAFIZ ----------------
    case 'iron_vanguard': {
      const h = createHumanoidBase(tc, { scale: 1.05, torsoColor: '#94a3b8', metalness: 0.75, bulky: 1.12 });
      ({ body, head, leftArm, rightArm, leftLeg, rightLeg } = h);
      // Şövalye miğferi + sorguç
      const helm = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.18, 0.24, 10), steelM);
      helm.position.y = 0.04;
      head!.add(helm);
      const plume = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.16, 0.26), mat(tc.cloth, 0.6, 0.1));
      plume.position.set(0, 0.2, -0.02);
      head!.add(plume);
      // Kılıç (sağ el)
      const hilt = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.04, 0.05), goldM);
      hilt.position.set(0, -0.28, 0.08);
      const blade = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.03, 0.68), steelM);
      blade.position.set(0, -0.28, 0.42);
      rightArm!.add(hilt, blade);
      // Kalkan (sol kol)
      const shield = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.52, 0.38), mat(tc.cloth, 0.4, 0.4));
      shield.position.set(-0.08, -0.18, 0.14);
      const rim = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.56, 0.42), goldM);
      rim.scale.set(0.8, 1, 1);
      shield.add(rim);
      leftArm!.add(shield);
      break;
    }

    // ---------------- 2. GÖLGE SUİKASTÇI ----------------
    case 'shadow_blade': {
      const h = createHumanoidBase(tc, {
        scale: 0.96,
        skinColor: '#c4b5fd',
        torsoColor: '#1e1b4b',
        legColor: '#0f172a',
        bulky: 0.88,
      });
      ({ body, head, leftArm, rightArm, leftLeg, rightLeg } = h);
      body.rotation.x = 0.18; // Öne eğik çevik duruş
      const hood = new THREE.Mesh(new THREE.ConeGeometry(0.21, 0.3, 8), mat('#311042', 0.7, 0.1));
      hood.position.y = 0.08;
      head!.add(hood);
      const scarf = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.05, 0.55), mat('#d946ef', 0.5, 0.2, '#c026d3', 0.35));
      scarf.position.set(0, -0.08, -0.26);
      head!.add(scarf);
      // Çift parlayan hançer
      const daggerM = mat('#e879f9', 0.2, 0.6, '#d946ef', 0.7);
      const d1 = new THREE.Mesh(new THREE.ConeGeometry(0.045, 0.42, 4), daggerM);
      d1.rotation.x = Math.PI / 2;
      d1.position.set(0, -0.28, 0.22);
      const d2 = d1.clone();
      rightArm!.add(d1);
      leftArm!.add(d2);
      break;
    }

    // ---------------- 3. MIZRAKLI SÜVARİ (ATLI ŞÖVALYE!) ----------------
    case 'aether_lancer': {
      body = new THREE.Group();
      // Mekanik-zırhlı Savaş Atı gövdesi
      const steedM = mat('#78350f', 0.6, 0.2);
      const bardingM = mat(tc.cloth, 0.4, 0.45);
      const horseBody = new THREE.Mesh(new THREE.CapsuleGeometry(0.24, 0.58, 6, 10), steedM);
      horseBody.rotation.x = Math.PI / 2;
      horseBody.position.y = 0.56;
      body.add(horseBody);

      const armorBlanket = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.32, 0.86), bardingM);
      armorBlanket.position.y = 0.58;
      body.add(armorBlanket);

      // At boynu ve başı
      const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.17, 0.46, 8), steedM);
      neck.position.set(0, 0.84, 0.36);
      neck.rotation.x = 0.45;
      body.add(neck);
      const horseHead = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.2, 0.34), goldM);
      horseHead.position.set(0, 1.02, 0.52);
      horseHead.rotation.x = 0.3;
      body.add(horseHead);

      // At bacakları (leftLeg = ön çift, rightLeg = arka çift dörtnala animasyonu için!)
      leftLeg = new THREE.Group();
      leftLeg.position.set(0, 0.44, 0.28);
      for (const sx of [-0.16, 0.16]) {
        const l = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.045, 0.44, 6), steedM);
        l.position.set(sx, -0.22, 0);
        leftLeg.add(l);
      }
      body.add(leftLeg);

      rightLeg = new THREE.Group();
      rightLeg.position.set(0, 0.44, -0.28);
      for (const sx of [-0.16, 0.16]) {
        const l = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.045, 0.44, 6), steedM);
        l.position.set(sx, -0.22, 0);
        rightLeg.add(l);
      }
      body.add(rightLeg);

      // Binici Şövalye
      const riderChest = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.16, 0.42, 8), goldM);
      riderChest.position.set(0, 0.96, -0.04);
      body.add(riderChest);

      head = new THREE.Group();
      head.position.set(0, 1.28, -0.04);
      const riderHelm = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.28, 8), goldM);
      head.add(riderHelm);
      body.add(head);

      // Uzun Hücum Kargısı (Lance)
      rightArm = new THREE.Group();
      rightArm.position.set(0.24, 1.0, 0);
      const lance = new THREE.Mesh(new THREE.ConeGeometry(0.09, 1.65, 8), steelM);
      lance.rotation.x = Math.PI / 2;
      lance.position.set(0, -0.06, 0.72);
      const guard = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.22, 8), goldM);
      guard.rotation.x = -Math.PI / 2;
      guard.position.set(0, -0.06, 0.08);
      rightArm.add(lance, guard);
      body.add(rightArm);

      // Hücum parıltı halesi
      const chargeHalo = new THREE.Mesh(
        new THREE.RingGeometry(0.45, 0.62, 20),
        new THREE.MeshBasicMaterial({ color: 0xfacc15, transparent: true, opacity: 0.0, side: THREE.DoubleSide })
      );
      chargeHalo.rotation.x = -Math.PI / 2;
      chargeHalo.position.y = 0.06;
      body.add(chargeHalo);
      auraMesh = chargeHalo;
      break;
    }

    // ---------------- 4. VAHŞİ BERSERKER ----------------
    case 'wild_berserker': {
      const h = createHumanoidBase(tc, {
        scale: 1.08,
        skinColor: '#e5a982',
        torsoColor: '#b45309',
        metalness: 0.15,
        bulky: 1.22,
      });
      ({ body, head, leftArm, rightArm, leftLeg, rightLeg } = h);
      // Boynuzlu miğfer
      const cap = new THREE.Mesh(new THREE.SphereGeometry(0.17, 10, 8, 0, Math.PI * 2, 0, Math.PI * 0.6), darkMetalM);
      head!.add(cap);
      for (const sx of [-1, 1]) {
        const horn = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.26, 6), mat('#fef3c7', 0.4, 0.1));
        horn.position.set(sx * 0.18, 0.12, 0.02);
        horn.rotation.z = -sx * 0.7;
        head!.add(horn);
      }
      // İki elde savaş baltası
      for (const arm of [leftArm!, rightArm!]) {
        const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.52, 6), woodM);
        handle.rotation.x = Math.PI / 2;
        handle.position.set(0, -0.26, 0.18);
        const axeHead = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.26, 0.2), steelM);
        axeHead.position.set(0, -0.26, 0.38);
        arm.add(handle, axeHead);
      }
      // Öfke halesi
      const rageRing = new THREE.Mesh(
        new THREE.RingGeometry(0.38, 0.54, 18),
        new THREE.MeshBasicMaterial({ color: 0xef4444, transparent: true, opacity: 0, side: THREE.DoubleSide })
      );
      rageRing.rotation.x = -Math.PI / 2;
      rageRing.position.y = 0.05;
      body.add(rageRing);
      auraMesh = rageRing;
      break;
    }

    // ---------------- 5. RÜN OKÇULARI ----------------
    case 'rune_archers': {
      const h = createHumanoidBase(tc, { scale: 0.92, torsoColor: '#059669', metalness: 0.15, bulky: 0.86 });
      ({ body, head, leftArm, rightArm, leftLeg, rightLeg } = h);
      const hood = new THREE.Mesh(new THREE.ConeGeometry(0.19, 0.25, 8), mat(tc.cloth, 0.65, 0.1));
      hood.position.y = 0.08;
      head!.add(hood);
      // Sırt sadak
      const quiver = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.06, 0.38, 8), woodM);
      quiver.position.set(0.08, 0.65, -0.18);
      quiver.rotation.z = -0.3;
      body.add(quiver);
      // Parlayan kristal yay
      const bow = new THREE.Mesh(
        new THREE.TorusGeometry(0.28, 0.032, 6, 14, Math.PI),
        mat('#34d399', 0.2, 0.4, '#10b981', 0.6)
      );
      bow.rotation.y = Math.PI / 2;
      bow.position.set(0, -0.22, 0.18);
      leftArm!.add(bow);
      break;
    }

    // ---------------- 6. KESKİN NİŞANCI ----------------
    case 'aether_sniper': {
      const h = createHumanoidBase(tc, { scale: 1.0, torsoColor: '#1e3a5f', metalness: 0.25, bulky: 0.95 });
      ({ body, head, leftArm, rightArm, leftLeg, rightLeg } = h);
      // Üç köşeli avcı şapkası
      const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.04, 3), darkMetalM);
      brim.position.y = 0.11;
      const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.15, 0.14, 8), darkMetalM);
      crown.position.y = 0.16;
      head!.add(brim, crown);
      // Uzun Eter Tüfeği + Dürbün
      const stock = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.1, 0.45), woodM);
      stock.position.set(0, -0.22, 0.16);
      const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.04, 0.75, 8), steelM);
      barrel.rotation.x = Math.PI / 2;
      barrel.position.set(0, -0.19, 0.56);
      const scope = new THREE.Mesh(
        new THREE.CylinderGeometry(0.028, 0.028, 0.26, 8),
        mat('#38bdf8', 0.2, 0.5, '#0ea5e9', 0.8)
      );
      scope.rotation.x = Math.PI / 2;
      scope.position.set(0, -0.13, 0.38);
      rightArm!.add(stock, barrel, scope);
      break;
    }

    // ---------------- 7. BUZUL BÜYÜCÜSÜ ----------------
    case 'frost_magus': {
      const h = createHumanoidBase(tc, {
        scale: 1.02,
        skinColor: '#e0f2fe',
        torsoColor: '#0284c7',
        robed: true,
      });
      ({ body, head, leftArm, rightArm } = h);
      // Buz tacı
      for (let i = 0; i < 5; i++) {
        const shard = new THREE.Mesh(
          new THREE.ConeGeometry(0.038, 0.2, 4),
          mat('#7dd3fc', 0.15, 0.2, '#38bdf8', 0.7)
        );
        const a = ((i - 2) * 0.35);
        shard.position.set(Math.sin(a) * 0.13, 0.18, Math.cos(a) * 0.06);
        shard.rotation.z = -a * 0.6;
        head!.add(shard);
      }
      // Ayaz Asası
      const staff = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.035, 1.05, 6), woodM);
      staff.position.set(0, -0.1, 0.18);
      const gem = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.14, 0),
        mat('#bae6fd', 0.1, 0.2, '#38bdf8', 1.0)
      );
      gem.position.set(0, 0.46, 0.18);
      rightArm!.add(staff, gem);
      propellerOrCore = gem;
      break;
    }

    // ---------------- 8. ARKAN TOPÇUSU ----------------
    case 'arcane_cannoneer': {
      const h = createHumanoidBase(tc, { scale: 1.06, torsoColor: '#475569', metalness: 0.6, bulky: 1.25 });
      ({ body, head, leftArm, rightArm, leftLeg, rightLeg } = h);
      const goggles = new THREE.Mesh(
        new THREE.BoxGeometry(0.24, 0.08, 0.1),
        mat('#fb923c', 0.2, 0.5, '#f97316', 0.7)
      );
      goggles.position.set(0, 0.04, 0.13);
      head!.add(goggles);
      // Devasa bronz el topu
      const bombard = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.14, 0.85, 12), goldM);
      bombard.rotation.x = Math.PI / 2;
      bombard.position.set(0, -0.18, 0.32);
      const muzzle = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.04, 8, 14), darkMetalM);
      muzzle.position.set(0, -0.18, 0.74);
      rightArm!.add(bombard, muzzle);
      break;
    }

    // ---------------- 9. GÖK GARGOYLELERİ ----------------
    case 'sky_gargoyles': {
      baseY = 1.65;
      const h = createHumanoidBase(tc, {
        scale: 0.78,
        skinColor: '#6366f1',
        torsoColor: '#4338ca',
        legColor: '#312e81',
        bulky: 0.95,
      });
      ({ body, head, leftArm, rightArm, leftLeg, rightLeg } = h);
      for (const sx of [-1, 1]) {
        const horn = new THREE.Mesh(new THREE.ConeGeometry(0.04, 0.18, 5), darkMetalM);
        horn.position.set(sx * 0.1, 0.16, -0.02);
        horn.rotation.z = -sx * 0.4;
        head!.add(horn);
      }
      const wingM = mat(tc.cloth, 0.5, 0.2);
      leftWing = new THREE.Group();
      leftWing.position.set(-0.12, 0.72, -0.12);
      const wl = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.32, 0.04), wingM);
      wl.position.set(-0.28, 0.08, 0);
      leftWing.add(wl);
      body.add(leftWing);

      rightWing = new THREE.Group();
      rightWing.position.set(0.12, 0.72, -0.12);
      const wr = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.32, 0.04), wingM);
      wr.position.set(0.28, 0.08, 0);
      rightWing.add(wr);
      body.add(rightWing);
      break;
    }

    // ---------------- 10. ZÜMRÜT EJDERİ ----------------
    case 'emerald_wyvern': {
      baseY = 1.85;
      body = new THREE.Group();
      const scaleM = mat('#059669', 0.38, 0.25);
      const bellyM = mat('#a7f3d0', 0.5, 0.1);
      const wingMembraneM = mat(team === 'player' ? '#10b981' : '#e11d48', 0.45, 0.15);

      const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.28, 0.62, 6, 12), scaleM);
      torso.rotation.x = Math.PI / 2;
      body.add(torso);

      const tail = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.85, 8), scaleM);
      tail.rotation.x = -Math.PI / 2;
      tail.position.set(0, 0, -0.78);
      body.add(tail);

      head = new THREE.Group();
      head.position.set(0, 0.22, 0.52);
      const snout = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.46, 6), scaleM);
      snout.rotation.x = Math.PI / 2;
      const jawGlow = new THREE.Mesh(
        new THREE.SphereGeometry(0.1, 8, 8),
        mat('#6ee7b7', 0.1, 0.1, '#10b981', 1.1)
      );
      jawGlow.position.set(0, -0.04, 0.14);
      head.add(snout, jawGlow);
      for (const sx of [-1, 1]) {
        const horn = new THREE.Mesh(new THREE.ConeGeometry(0.045, 0.26, 5), bellyM);
        horn.position.set(sx * 0.12, 0.14, -0.14);
        horn.rotation.x = -0.7;
        head.add(horn);
      }
      body.add(head);

      leftWing = new THREE.Group();
      leftWing.position.set(-0.22, 0.18, 0.05);
      const lWingMesh = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.06, 0.56), wingMembraneM);
      lWingMesh.position.set(-0.46, 0.12, -0.05);
      lWingMesh.rotation.z = 0.28;
      leftWing.add(lWingMesh);
      body.add(leftWing);

      rightWing = new THREE.Group();
      rightWing.position.set(0.22, 0.18, 0.05);
      const rWingMesh = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.06, 0.56), wingMembraneM);
      rWingMesh.position.set(0.46, 0.12, -0.05);
      rWingMesh.rotation.z = -0.28;
      rightWing.add(rWingMesh);
      body.add(rightWing);
      break;
    }

    // ---------------- 11. FIRTINA ZEPLİNİ ----------------
    case 'storm_zeppelin': {
      baseY = 2.15;
      body = new THREE.Group();
      const balloonM = mat(tc.cloth, 0.48, 0.2);
      const ribM = goldM;

      // Balon gövdesi
      const hull = new THREE.Mesh(new THREE.CapsuleGeometry(0.52, 0.9, 10, 16), balloonM);
      hull.rotation.x = Math.PI / 2;
      hull.position.y = 0.35;
      body.add(hull);

      for (const zOff of [-0.35, 0, 0.35]) {
        const band = new THREE.Mesh(new THREE.TorusGeometry(0.53, 0.035, 8, 20), ribM);
        band.position.set(0, 0.35, zOff);
        body.add(band);
      }

      // Alt ahşap gondol kabini
      const gondola = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.28, 0.72), woodM);
      gondola.position.y = -0.35;
      body.add(gondola);

      // Arka dönen pervane
      const propGroup = new THREE.Group();
      propGroup.position.set(0, 0.35, -0.98);
      const blade1 = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.1, 0.04), goldM);
      const blade2 = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.68, 0.04), goldM);
      propGroup.add(blade1, blade2);
      body.add(propGroup);
      propellerOrCore = propGroup;
      break;
    }

    // ---------------- 12. ANKA KUŞU & YUMURTASI ----------------
    case 'solar_phoenix': {
      baseY = 1.9;
      body = new THREE.Group();
      const fireGold = mat('#f59e0b', 0.25, 0.3, '#ea580c', 0.75);
      const brightYellow = mat('#fef08a', 0.2, 0.1, '#facc15', 0.95);

      const avianBody = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.85, 8), fireGold);
      avianBody.rotation.x = Math.PI / 2;
      body.add(avianBody);

      head = new THREE.Group();
      head.position.set(0, 0.16, 0.42);
      const crest = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.38, 6), brightYellow);
      crest.rotation.x = Math.PI / 2;
      head.add(crest);
      body.add(head);

      leftWing = new THREE.Group();
      leftWing.position.set(-0.18, 0.08, 0.05);
      const lw = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.05, 0.45), brightYellow);
      lw.position.set(-0.46, 0, -0.06);
      leftWing.add(lw);
      body.add(leftWing);

      rightWing = new THREE.Group();
      rightWing.position.set(0.18, 0.08, 0.05);
      const rw = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.05, 0.45), brightYellow);
      rw.position.set(0.46, 0, -0.06);
      rightWing.add(rw);
      body.add(rightWing);
      break;
    }

    case 'phoenix_egg': {
      body = new THREE.Group();
      const egg = new THREE.Mesh(
        new THREE.SphereGeometry(0.34, 14, 12),
        mat('#fb923c', 0.25, 0.2, '#f97316', 0.9)
      );
      egg.scale.set(1, 1.35, 1);
      egg.position.y = 0.45;
      body.add(egg);
      propellerOrCore = egg;
      break;
    }

    case 'time_bomb': {
      body = new THREE.Group();
      const sphere = new THREE.Mesh(new THREE.SphereGeometry(0.34, 12, 12), darkMetalM);
      sphere.position.y = 0.34;
      const fuse = new THREE.Mesh(
        new THREE.SphereGeometry(0.12, 8, 8),
        mat('#fef08a', 0.1, 0.1, '#ef4444', 1.2)
      );
      fuse.position.y = 0.7;
      body.add(sphere, fuse);
      propellerOrCore = fuse;
      break;
    }

    // ---------------- 13. KADİM KAYA GOLEMİ & GOLEMCİK ----------------
    case 'ancient_golem':
    case 'golemite': {
      const isMini = cardId === 'golemite';
      const s = isMini ? 0.65 : 1.35;
      body = new THREE.Group();
      body.scale.setScalar(s);
      const rockM = mat('#57534e', 0.88, 0.08);
      const crystalM = mat('#c084fc', 0.18, 0.25, '#a855f7', 0.9);

      const boulderTorso = new THREE.Mesh(new THREE.DodecahedronGeometry(0.48, 0), rockM);
      boulderTorso.position.y = 0.72;
      body.add(boulderTorso);

      // Sırt ametist kristalleri
      for (const [ox, oy, oz, rot] of [
        [-0.22, 1.12, -0.15, 0.3],
        [0.22, 1.15, -0.12, -0.3],
        [0, 1.24, -0.22, 0],
      ]) {
        const shard = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.42, 5), crystalM);
        shard.position.set(ox, oy, oz);
        shard.rotation.z = rot;
        body.add(shard);
      }

      head = new THREE.Group();
      head.position.set(0, 1.05, 0.3);
      const cragHead = new THREE.Mesh(new THREE.DodecahedronGeometry(0.22, 0), rockM);
      const glowingEyes = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.06, 0.08), crystalM);
      glowingEyes.position.set(0, 0.02, 0.18);
      head.add(cragHead, glowingEyes);
      body.add(head);

      leftArm = new THREE.Group();
      leftArm.position.set(-0.54, 0.88, 0);
      const fistL = new THREE.Mesh(new THREE.DodecahedronGeometry(0.24, 0), rockM);
      fistL.position.y = -0.36;
      leftArm.add(fistL);
      body.add(leftArm);

      rightArm = new THREE.Group();
      rightArm.position.set(0.54, 0.88, 0);
      const fistR = new THREE.Mesh(new THREE.DodecahedronGeometry(0.24, 0), rockM);
      fistR.position.y = -0.36;
      rightArm.add(fistR);
      body.add(rightArm);

      leftLeg = new THREE.Group();
      leftLeg.position.set(-0.22, 0.36, 0);
      const legL = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.36, 0.28), rockM);
      legL.position.y = -0.18;
      leftLeg.add(legL);
      body.add(leftLeg);

      rightLeg = new THREE.Group();
      rightLeg.position.set(0.22, 0.36, 0);
      const legR = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.36, 0.28), rockM);
      legR.position.y = -0.18;
      rightLeg.add(legR);
      body.add(rightLeg);
      break;
    }

    // ---------------- 14. BUHARLI DEV ZIRHLI ----------------
    case 'steam_colossus': {
      body = new THREE.Group();
      body.scale.setScalar(1.22);
      const brassM = mat('#b45309', 0.35, 0.78);
      const furnaceM = mat('#fb923c', 0.2, 0.2, '#ea580c', 0.95);

      const boiler = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.36, 0.72, 12), brassM);
      boiler.position.y = 0.72;
      body.add(boiler);

      const grate = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.1, 10), furnaceM);
      grate.rotation.x = Math.PI / 2;
      grate.position.set(0, 0.7, 0.36);
      body.add(grate);

      // Çift buhar bacası
      for (const sx of [-0.28, 0.28]) {
        const stack = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.09, 0.45, 8), darkMetalM);
        stack.position.set(sx, 1.24, -0.18);
        body.add(stack);
      }

      head = new THREE.Group();
      head.position.set(0, 1.18, 0.06);
      const dome = new THREE.Mesh(new THREE.SphereGeometry(0.22, 12, 10), steelM);
      const visor = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.07, 0.12), furnaceM);
      visor.position.set(0, 0.02, 0.16);
      head.add(dome, visor);
      body.add(head);

      leftArm = new THREE.Group();
      leftArm.position.set(-0.5, 0.92, 0);
      const pL = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.2, 0.52, 8), steelM);
      pL.position.y = -0.26;
      leftArm.add(pL);
      body.add(leftArm);

      rightArm = new THREE.Group();
      rightArm.position.set(0.5, 0.92, 0);
      const pR = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.2, 0.52, 8), steelM);
      pR.position.y = -0.26;
      rightArm.add(pR);
      body.add(rightArm);

      leftLeg = new THREE.Group();
      leftLeg.position.set(-0.2, 0.36, 0);
      const lL = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.15, 0.36, 8), darkMetalM);
      lL.position.y = -0.18;
      leftLeg.add(lL);
      body.add(leftLeg);

      rightLeg = new THREE.Group();
      rightLeg.position.set(0.2, 0.36, 0);
      const lR = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.15, 0.36, 8), darkMetalM);
      lR.position.y = -0.18;
      rightLeg.add(lR);
      body.add(rightLeg);
      break;
    }

    // ---------------- 15. OBSİDYEN ŞÖVALYE ----------------
    case 'obsidian_juggernaut': {
      const h = createHumanoidBase(tc, {
        scale: 1.28,
        torsoColor: '#18181b',
        legColor: '#09090b',
        metalness: 0.85,
        bulky: 1.35,
      });
      ({ body, head, leftArm, rightArm, leftLeg, rightLeg } = h);
      const blackHelm = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.32, 0.32), mat('#18181b', 0.25, 0.85));
      const visorGlow = new THREE.Mesh(
        new THREE.BoxGeometry(0.24, 0.06, 0.06),
        mat('#ef4444', 0.1, 0.2, '#dc2626', 1.0)
      );
      visorGlow.position.set(0, 0.02, 0.16);
      head!.add(blackHelm, visorGlow);

      // İki elde dev dikenli gürz
      for (const arm of [leftArm!, rightArm!]) {
        const maceBall = new THREE.Mesh(new THREE.DodecahedronGeometry(0.22, 0), mat('#27272a', 0.3, 0.9));
        maceBall.position.set(0, -0.32, 0.14);
        arm.add(maceBall);
      }
      break;
    }

    // ---------------- 16. KALKANLI MUHAFIZ DEV ----------------
    case 'bastion_giant': {
      const h = createHumanoidBase(tc, { scale: 1.22, torsoColor: '#1e40af', metalness: 0.55, bulky: 1.25 });
      ({ body, head, leftArm, rightArm, leftLeg, rightLeg } = h);
      const helm = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.19, 0.22, 10), steelM);
      head!.add(helm);

      // Dev kule kalkanı (kalkan kırılınca gizlenir!)
      const pavise = new THREE.Group();
      const plate = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.92, 0.1), mat('#38bdf8', 0.25, 0.6, '#0284c7', 0.35));
      const frame = new THREE.Mesh(new THREE.BoxGeometry(0.82, 0.98, 0.07), goldM);
      pavise.add(plate, frame);
      pavise.position.set(0, -0.1, 0.34);
      leftArm!.add(pavise);
      shieldMesh = pavise;
      break;
    }

    // ---------------- 17. KEMİK LEJYONU ----------------
    case 'bone_legion':
    case 'skeleton_token': {
      const h = createHumanoidBase(tc, {
        scale: 0.72,
        skinColor: '#f8fafc',
        torsoColor: '#e2e8f0',
        legColor: '#cbd5e1',
        bulky: 0.72,
      });
      ({ body, head, leftArm, rightArm, leftLeg, rightLeg } = h);
      const scimitar = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.03, 0.48), steelM);
      scimitar.position.set(0, -0.24, 0.24);
      rightArm!.add(scimitar);
      const bandana = new THREE.Mesh(new THREE.CylinderGeometry(0.165, 0.165, 0.08, 10), mat(tc.cloth, 0.6, 0.1));
      bandana.position.y = 0.08;
      head!.add(bandana);
      break;
    }

    // ---------------- 18. MEKANİK ÖRÜMCEKLER ----------------
    case 'clockwork_spiders': {
      body = new THREE.Group();
      const brass = mat('#d97706', 0.32, 0.8);
      const thorax = new THREE.Mesh(new THREE.SphereGeometry(0.24, 12, 10), brass);
      thorax.scale.set(1, 0.75, 1.2);
      thorax.position.y = 0.24;
      body.add(thorax);

      const optic = new THREE.Mesh(
        new THREE.SphereGeometry(0.09, 8, 8),
        mat('#22d3ee', 0.1, 0.2, '#06b6d4', 1.0)
      );
      optic.position.set(0, 0.25, 0.25);
      body.add(optic);

      // Kurma anahtarı (üstte döner!)
      const keyGroup = new THREE.Group();
      keyGroup.position.set(0, 0.44, -0.04);
      const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.16, 6), goldM);
      const loop = new THREE.Mesh(new THREE.TorusGeometry(0.08, 0.02, 6, 12), goldM);
      loop.position.y = 0.1;
      keyGroup.add(stem, loop);
      body.add(keyGroup);
      propellerOrCore = keyGroup;

      leftLeg = new THREE.Group();
      rightLeg = new THREE.Group();
      for (let i = -1; i <= 1; i++) {
        const legL = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.05, 0.05), darkMetalM);
        legL.position.set(-0.26, 0.16, i * 0.14);
        legL.rotation.z = 0.45;
        leftLeg.add(legL);

        const legR = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.05, 0.05), darkMetalM);
        legR.position.set(0.26, 0.16, i * 0.14);
        legR.rotation.z = -0.45;
        rightLeg.add(legR);
      }
      body.add(leftLeg, rightLeg);
      break;
    }

    // ---------------- 19. KRALİYET MIZRAKÇILARI ----------------
    case 'royal_halberdiers': {
      const h = createHumanoidBase(tc, { scale: 0.9, torsoColor: '#1d4ed8', metalness: 0.65, bulky: 0.95 });
      ({ body, head, leftArm, rightArm, leftLeg, rightLeg } = h);
      const morion = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.24, 8), goldM);
      morion.position.y = 0.1;
      head!.add(morion);

      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 1.25, 6), woodM);
      pole.rotation.x = Math.PI * 0.36;
      pole.position.set(0, -0.15, 0.32);
      const tip = new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.24, 4), steelM);
      tip.rotation.x = Math.PI * 0.36;
      tip.position.set(0, 0.12, 0.85);
      rightArm!.add(pole, tip);

      const buckler = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.06, 12), goldM);
      buckler.rotation.z = Math.PI / 2;
      buckler.position.set(-0.08, -0.18, 0.12);
      leftArm!.add(buckler);
      shieldMesh = buckler;
      break;
    }

    // ---------------- 20. IŞIK RAHİBESİ ----------------
    case 'light_priestess': {
      const h = createHumanoidBase(tc, {
        scale: 1.0,
        torsoColor: '#fef3c7',
        robed: true,
      });
      ({ body, head, leftArm, rightArm } = h);
      const halo = new THREE.Mesh(
        new THREE.TorusGeometry(0.26, 0.03, 8, 20),
        mat('#fde047', 0.1, 0.3, '#facc15', 1.0)
      );
      halo.position.set(0, 0.16, -0.12);
      head!.add(halo);
      const staff = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 1.0, 6), goldM);
      staff.position.set(0, -0.1, 0.18);
      const sunOrb = new THREE.Mesh(
        new THREE.SphereGeometry(0.12, 10, 10),
        mat('#fef08a', 0.1, 0.1, '#facc15', 1.1)
      );
      sunOrb.position.set(0, 0.44, 0.18);
      rightArm!.add(staff, sunOrb);
      break;
    }

    // ---------------- 21. SAVAŞ OZANI ----------------
    case 'battle_bard': {
      const h = createHumanoidBase(tc, { scale: 0.98, torsoColor: '#9d174d', bulky: 0.94 });
      ({ body, head, leftArm, rightArm, leftLeg, rightLeg } = h);
      const beret = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.16, 0.1, 10), mat('#be185d', 0.6, 0.1));
      beret.position.y = 0.13;
      head!.add(beret);
      const hornLute = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.48, 10), goldM);
      hornLute.rotation.x = -Math.PI / 2;
      hornLute.position.set(0, -0.2, 0.28);
      rightArm!.add(hornLute);

      const aura = new THREE.Mesh(
        new THREE.RingGeometry(1.1, 1.25, 28),
        new THREE.MeshBasicMaterial({ color: 0xf472b6, transparent: true, opacity: 0.25, side: THREE.DoubleSide })
      );
      aura.rotation.x = -Math.PI / 2;
      aura.position.y = 0.04;
      body.add(aura);
      auraMesh = aura;
      break;
    }

    // ---------------- 22. RUH ÇAĞIRAN ----------------
    case 'soul_caller': {
      const h = createHumanoidBase(tc, {
        scale: 1.04,
        skinColor: '#e9d5ff',
        torsoColor: '#3b0764',
        robed: true,
      });
      ({ body, head, leftArm, rightArm } = h);
      const skullCap = new THREE.Mesh(new THREE.SphereGeometry(0.18, 8, 8), mat('#f1f5f9', 0.6, 0.1));
      skullCap.position.y = 0.06;
      head!.add(skullCap);
      const staff = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.035, 1.1, 6), woodM);
      staff.position.set(0, -0.08, 0.18);
      const lantern = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.14, 0),
        mat('#d8b4fe', 0.1, 0.2, '#a855f7', 1.1)
      );
      lantern.position.set(0, 0.46, 0.28);
      rightArm!.add(staff, lantern);
      propellerOrCore = lantern;
      break;
    }

    // ---------------- 23. ALEV EFENDİSİ ----------------
    case 'flame_lord': {
      const h = createHumanoidBase(tc, {
        scale: 1.02,
        torsoColor: '#991b1b',
        robed: true,
      });
      ({ body, head, leftArm, rightArm } = h);
      const flameHair = new THREE.Mesh(
        new THREE.ConeGeometry(0.17, 0.3, 7),
        mat('#fb923c', 0.2, 0.1, '#f97316', 0.9)
      );
      flameHair.position.y = 0.18;
      head!.add(flameHair);
      for (const arm of [leftArm!, rightArm!]) {
        const fireOrb = new THREE.Mesh(
          new THREE.SphereGeometry(0.11, 10, 10),
          mat('#fef08a', 0.1, 0.1, '#f97316', 1.2)
        );
        fireOrb.position.set(0, -0.22, 0.24);
        arm.add(fireOrb);
      }
      break;
    }

    // ---------------- 24. KASIRGA BALTACISI ----------------
    case 'cyclone_axeman': {
      const h = createHumanoidBase(tc, { scale: 1.05, torsoColor: '#c2410c', metalness: 0.4, bulky: 1.08 });
      ({ body, head, leftArm, rightArm, leftLeg, rightLeg } = h);
      const circlet = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.025, 6, 16), goldM);
      circlet.rotation.x = Math.PI / 2;
      circlet.position.y = 0.08;
      head!.add(circlet);

      // Çift taraflı dev hilal balta
      const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 1.1, 6), woodM);
      shaft.rotation.z = Math.PI / 2;
      shaft.position.set(-0.2, -0.22, 0.26);
      const bladeL = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.04, 12, 1, false, 0, Math.PI), steelM);
      bladeL.position.set(0.25, -0.22, 0.26);
      rightArm!.add(shaft, bladeL);
      break;
    }

    // ---------------- 25. KAYA ATICI TROL ----------------
    case 'boulder_troll': {
      const h = createHumanoidBase(tc, {
        scale: 1.22,
        skinColor: '#4f46e5',
        torsoColor: '#312e81',
        bulky: 1.32,
      });
      ({ body, head, leftArm, rightArm, leftLeg, rightLeg } = h);
      // Kollarında dev rünlü kaya
      const heldBoulder = new THREE.Mesh(new THREE.DodecahedronGeometry(0.32, 0), mat('#64748b', 0.8, 0.1));
      heldBoulder.position.set(-0.26, -0.2, 0.34);
      rightArm!.add(heldBoulder);
      break;
    }

    // ---------------- 26. ARKAN GÖZETLEME KULESİ ----------------
    case 'crossbow_bastion': {
      body = new THREE.Group();
      const base = new THREE.Mesh(new THREE.CylinderGeometry(0.65, 0.78, 0.9, 8), woodM);
      base.position.y = 0.45;
      const rim = new THREE.Mesh(new THREE.CylinderGeometry(0.72, 0.72, 0.16, 8), darkMetalM);
      rim.position.y = 0.92;
      body.add(base, rim);

      turret = new THREE.Group();
      turret.position.y = 1.05;
      const stock = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.16, 0.95), woodM);
      const bow = new THREE.Mesh(new THREE.BoxGeometry(1.05, 0.08, 0.14), steelM);
      bow.position.z = 0.32;
      turret.add(stock, bow);
      body.add(turret);
      break;
    }

    // ---------------- 27. GÜNEŞ DİKİLİTAŞI ----------------
    case 'sun_obelisk': {
      body = new THREE.Group();
      const plinth = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.3, 1.3), darkMetalM);
      plinth.position.y = 0.15;
      const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.48, 1.85, 4), mat('#9a3412', 0.5, 0.3));
      pillar.position.y = 1.22;
      pillar.rotation.y = Math.PI / 4;
      body.add(plinth, pillar);

      const prism = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.3, 0),
        mat('#fef08a', 0.1, 0.2, '#f97316', 1.25)
      );
      prism.position.y = 2.42;
      body.add(prism);
      propellerOrCore = prism;
      break;
    }

    // ---------------- 28. HAVAN BATARYASI ----------------
    case 'siege_mortar': {
      body = new THREE.Group();
      const base = new THREE.Mesh(new THREE.CylinderGeometry(0.82, 0.9, 0.32, 10), woodM);
      base.position.y = 0.16;
      body.add(base);

      turret = new THREE.Group();
      turret.position.y = 0.34;
      const carriage = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.32, 0.72), darkMetalM);
      carriage.position.y = 0.16;
      const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.22, 0.92, 12), darkMetalM);
      barrel.position.set(0, 0.52, 0.12);
      barrel.rotation.x = 0.62; // Yukarı açılı havan namlusu
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.045, 8, 16), goldM);
      ring.position.set(0, 0.88, 0.38);
      ring.rotation.x = 0.62 - Math.PI / 2;
      turret.add(carriage, barrel, ring);
      body.add(turret);
      break;
    }

    // ---------------- 29. MEKANİK KOVAN & KOR BÖCEĞİ ----------------
    case 'ember_hive': {
      body = new THREE.Group();
      const dome = new THREE.Mesh(new THREE.SphereGeometry(0.75, 12, 10, 0, Math.PI * 2, 0, Math.PI * 0.65), mat('#7f1d1d', 0.45, 0.6));
      dome.position.y = 0.1;
      const chimney = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.28, 0.55, 10), goldM);
      chimney.position.y = 0.85;
      const coreGlow = new THREE.Mesh(
        new THREE.SphereGeometry(0.32, 10, 10),
        mat('#fef08a', 0.1, 0.1, '#f97316', 1.2)
      );
      coreGlow.position.set(0, 0.35, 0.46);
      body.add(dome, chimney, coreGlow);
      propellerOrCore = coreGlow;
      break;
    }

    case 'ember_bug': {
      body = new THREE.Group();
      const orb = new THREE.Mesh(
        new THREE.SphereGeometry(0.22, 10, 10),
        mat('#fde047', 0.1, 0.1, '#f97316', 1.25)
      );
      orb.position.y = 0.24;
      body.add(orb);
      propellerOrCore = orb;
      break;
    }

    // ---------------- BÜYÜ 3D DİORAMALARI (Portre Render İçin!) ----------------
    case 'meteor_rain': {
      body = new THREE.Group();
      const rock = new THREE.Mesh(
        new THREE.DodecahedronGeometry(0.52, 0),
        mat('#7f1d1d', 0.4, 0.2, '#ea580c', 0.9)
      );
      rock.position.set(0, 0.85, 0);
      const ring1 = new THREE.Mesh(
        new THREE.TorusGeometry(0.72, 0.06, 8, 24),
        mat('#fde047', 0.1, 0.1, '#f97316', 1.2)
      );
      ring1.position.set(0, 0.85, 0);
      ring1.rotation.set(0.8, 0.4, 0);
      body.add(rock, ring1);
      break;
    }

    case 'lightning_strike': {
      body = new THREE.Group();
      const boltM = mat('#e0f2fe', 0.1, 0.1, '#38bdf8', 1.4);
      const seg1 = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.9, 4), boltM);
      seg1.position.set(0.1, 1.15, 0);
      seg1.rotation.z = 0.28;
      const seg2 = new THREE.Mesh(new THREE.ConeGeometry(0.2, 0.95, 4), boltM);
      seg2.position.set(-0.08, 0.55, 0);
      seg2.rotation.z = -0.25;
      seg2.rotation.x = Math.PI;
      body.add(seg1, seg2);
      break;
    }

    case 'chrono_rage_seal': {
      body = new THREE.Group();
      const ringM = mat('#f472b6', 0.15, 0.4, '#d946ef', 1.1);
      const r1 = new THREE.Mesh(new THREE.TorusGeometry(0.68, 0.055, 8, 28), ringM);
      r1.position.y = 0.8;
      r1.rotation.x = 0.55;
      const r2 = new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.045, 8, 24), goldM);
      r2.position.y = 0.8;
      r2.rotation.y = 0.75;
      const core = new THREE.Mesh(new THREE.OctahedronGeometry(0.24, 0), ringM);
      core.position.y = 0.8;
      body.add(r1, r2, core);
      break;
    }

    case 'glacial_prison': {
      body = new THREE.Group();
      const iceM = mat('#bae6fd', 0.1, 0.25, '#22d3ee', 0.95);
      for (const [ox, oz, h, rz] of [
        [0, 0, 1.35, 0],
        [-0.35, 0.2, 0.95, 0.28],
        [0.36, 0.15, 1.0, -0.26],
        [0.1, -0.32, 0.88, 0.15],
      ]) {
        const crystal = new THREE.Mesh(new THREE.ConeGeometry(0.22, h, 5), iceM);
        crystal.position.set(ox, h * 0.5, oz);
        crystal.rotation.z = rz;
        body.add(crystal);
      }
      break;
    }

    default: {
      const h = createHumanoidBase(tc, {});
      ({ body, head, leftArm, rightArm, leftLeg, rightLeg } = h);
      break;
    }
  }

  const isSpellDiorama =
    cardId === 'meteor_rain' ||
    cardId === 'lightning_strike' ||
    cardId === 'chrono_rage_seal' ||
    cardId === 'glacial_prison';
  const isBuildingModel =
    cardId === 'crossbow_bastion' ||
    cardId === 'sun_obelisk' ||
    cardId === 'siege_mortar' ||
    cardId === 'ember_hive';

  // Karakter ve bina boyutlarını savaş alanında daha belirgin ve okunaklı olacak şekilde büyüt
  const visualScaleBoost = isSpellDiorama ? 1.0 : isBuildingModel ? 1.18 : 1.38;
  body.scale.multiplyScalar(visualScaleBoost);

  body.position.y = baseY;
  root.add(body);

  return {
    root,
    body,
    head,
    leftArm,
    rightArm,
    leftLeg,
    rightLeg,
    leftWing,
    rightWing,
    turret,
    propellerOrCore,
    shieldMesh,
    auraMesh,
    teamRing,
    materials: collectMaterials(root),
    baseY,
    baseBodyScale: body.scale.x,
  };
}
