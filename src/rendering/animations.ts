import * as THREE from 'three';
import { lerpAngle } from '../core/math';
import { ActiveEntity } from '../types/game';
import { UnitModelRig } from './models';

export function updateModelRigAnimation(rig: UnitModelRig, entity: ActiveEntity, dt: number): void {
  const { root, body, head, leftArm, rightArm, leftLeg, rightLeg, leftWing, rightWing, turret, propellerOrCore, shieldMesh, auraMesh } = rig;

  // Konum ve yönelim
  root.position.set(entity.x, 0, entity.z);

  if (!entity.isTower && !entity.isBuilding) {
    root.rotation.y = lerpAngle(root.rotation.y, entity.facing, Math.min(1, dt * 14));
  }

  // Kalkan görünürlüğü (Kalkanlı Muhafız Dev ve Kraliyet Mızrakçıları)
  if (shieldMesh) {
    shieldMesh.visible = entity.shieldHp > 0;
  }

  // Özel yetenek halesi görünürlüğü (Süvari hücumu, Berserker kan öfkesi, Savaş Ozanı halesi)
  if (auraMesh && auraMesh instanceof THREE.Mesh) {
    const mat = auraMesh.material as THREE.MeshBasicMaterial;
    if (entity.cardId === 'aether_lancer') {
      mat.opacity = entity.isCharged ? 0.65 + Math.sin(entity.animTime * 14) * 0.2 : 0;
      auraMesh.scale.setScalar(1 + Math.sin(entity.animTime * 10) * 0.08);
    } else if (entity.cardId === 'wild_berserker') {
      const enraged = entity.hp <= entity.maxHp * 0.5;
      mat.opacity = enraged ? 0.6 + Math.sin(entity.animTime * 12) * 0.2 : 0;
    } else if (entity.cardId === 'battle_bard') {
      mat.opacity = 0.24 + Math.sin(entity.animTime * 5) * 0.08;
      auraMesh.scale.setScalar(1 + Math.sin(entity.animTime * 4) * 0.05);
    }
  }

  // Pervane veya enerji çekirdeği dönüşü
  if (propellerOrCore) {
    if (entity.cardId === 'storm_zeppelin') {
      propellerOrCore.rotation.z += dt * 18;
    } else if (entity.cardId === 'sun_obelisk') {
      const rampSpeed = 2 + Math.min(12, entity.rampDuration * 3.5);
      propellerOrCore.rotation.y += dt * rampSpeed;
      const s = 1 + Math.min(0.45, entity.rampDuration * 0.1);
      propellerOrCore.scale.setScalar(s);
    } else if (entity.isBomb) {
      const pulse = 1 + Math.sin(entity.animTime * 20) * 0.28;
      propellerOrCore.scale.setScalar(pulse);
    } else if (entity.isEgg) {
      propellerOrCore.rotation.z = Math.sin(entity.animTime * 10) * 0.12;
    } else {
      propellerOrCore.rotation.y += dt * 3.2;
    }
  }

  // Ölüm / Yıkılma animasyonu
  if (entity.dead || entity.animState === 'dying') {
    const p = Math.min(1, entity.deathTimer / 0.65);
    if (entity.isTower || entity.isBuilding) {
      // Bina çökme ve sarsıntı animasyonu
      body.position.y = -p * 1.45;
      body.position.x = Math.sin(p * 38) * 0.12 * (1 - p);
      body.rotation.z = p * 0.28;
      body.scale.setScalar(rig.baseBodyScale * Math.max(0.2, 1 - p * 0.45));
    } else {
      // Birlik devrilme ve küçülme
      body.rotation.x = -p * 1.35;
      body.position.y = Math.max(0, rig.baseY * (1 - p)) - p * 0.15;
      root.scale.setScalar(Math.max(0.05, 1 - p * 0.65));
    }
    return;
  }

  // Donma veya Sersemleme kontrolü
  const isFrozen = entity.freezeTimer > 0;
  const isStunned = entity.stunTimer > 0;

  // Vuruş parlaması (Hit Flash) & Donma rengi & Öfke parıltısı
  for (const m of rig.materials) {
    if (entity.hitFlashTimer > 0) {
      m.emissive.setHex(0xffffff);
      m.emissiveIntensity = 0.65;
    } else if (isFrozen) {
      m.emissive.setHex(0x22d3ee);
      m.emissiveIntensity = 0.55;
    } else if (isStunned) {
      m.emissive.setHex(0xfef08a);
      m.emissiveIntensity = 0.45;
    } else if (entity.hasteTimer > 0 || entity.bardAuraTimer > 0) {
      m.emissive.setHex(0xd946ef);
      m.emissiveIntensity = Math.max(m.userData.origEmissiveIntensity || 0, 0.25);
    } else {
      m.emissive.setHex(m.userData.origEmissive || 0x000000);
      m.emissiveIntensity = m.userData.origEmissiveIntensity || 0;
    }
  }

  if (isFrozen) {
    return; // Buz içinde tamamen hareketsiz kalır
  }

  const t = entity.animTime;

  // Kule ve Bina Taret Animasyonları
  if (entity.isTower || entity.isBuilding) {
    if (turret) {
      // Ana üs uyuyorsa topu içeri gizle, uyanınca yükselt!
      if (entity.isKingTower) {
        const targetTurretY = entity.towerAwake ? 3.37 : 2.55;
        turret.position.y += (targetTurretY - turret.position.y) * Math.min(1, dt * 8);
        turret.scale.setScalar(entity.towerAwake ? 1 : 0.65);
      }
      // Hedefe doğru taret dönüşü
      const localFacing = entity.facing - root.rotation.y;
      turret.rotation.y = lerpAngle(turret.rotation.y, localFacing, Math.min(1, dt * 12));

      // Ateşleme geri tepmesi
      if (entity.animState === 'attack') {
        const recoil = Math.sin(entity.attackAnimProgress * Math.PI) * 0.16;
        turret.position.z = -Math.cos(turret.rotation.y) * recoil;
        turret.position.x = -Math.sin(turret.rotation.y) * recoil;
      } else {
        turret.position.x *= 0.85;
        turret.position.z *= 0.85;
      }
    }
    return;
  }

  // Uçan birlikler için kanat çırpma ve süzülme
  if (entity.isFlying) {
    const hover = Math.sin(t * 4.2) * 0.14;
    body.position.y = rig.baseY + hover;
    if (leftWing && rightWing) {
      const flapFreq = entity.animState === 'attack' ? 16 : 9.5;
      const flapAmp = 0.52;
      const flap = Math.sin(t * flapFreq) * flapAmp;
      leftWing.rotation.z = flap;
      rightWing.rotation.z = -flap;
    }
  } else if (entity.isLeaping) {
    // Obsidyen Şövalye parabolik sıçrama yüksekliği!
    const arc = Math.sin(entity.leapProgress * Math.PI) * 2.6;
    body.position.y = rig.baseY + arc;
    body.rotation.x = 0.25;
  } else {
    // Kara birliği nefes alma / koşu zıplaması
    const bob =
      entity.animState === 'walk'
        ? Math.abs(Math.sin(t * 10)) * 0.08
        : Math.sin(t * 3.0) * 0.025;
    body.position.y = rig.baseY + bob;
  }

  // Yürüme / Koşma Bacak & Kol Salınımı
  if (entity.animState === 'walk') {
    const speedFactor = entity.isCharged ? 15 : 10;
    const swing = Math.sin(t * speedFactor) * 0.62;
    if (leftLeg && rightLeg) {
      leftLeg.rotation.x = swing;
      rightLeg.rotation.x = -swing;
    }
    if (leftArm && rightArm && entity.cardId !== 'aether_lancer') {
      leftArm.rotation.x = -swing * 0.55;
      rightArm.rotation.x = swing * 0.55;
    }
    if (!entity.isFlying) {
      body.rotation.x = entity.cardId === 'shadow_blade' ? 0.25 : 0.1;
    }
    body.rotation.y = 0;
  } else if (entity.animState === 'attack') {
    // Saldırı animasyonu (vuruş anı ile senkronize!)
    const p = entity.attackAnimProgress; // 0 -> 1
    if (leftLeg && rightLeg) {
      leftLeg.rotation.x *= 0.85;
      rightLeg.rotation.x *= 0.85;
    }

    if (entity.cardId === 'cyclone_axeman') {
      // 360 derece Kasırga dönüşü!
      body.rotation.y = p * Math.PI * 2;
      if (rightArm) rightArm.rotation.x = -0.35;
    } else {
      body.rotation.y = 0;
      // Geriye kurma (0..0.45) ve ileri sert savurma (0.45..1.0)
      const swingAngle =
        p < 0.45
          ? -(p / 0.45) * 1.15
          : -1.15 + ((p - 0.45) / 0.55) * 2.1;

      if (rightArm) {
        rightArm.rotation.x = -swingAngle;
      }
      if (leftArm && (entity.cardId === 'wild_berserker' || entity.cardId === 'obsidian_juggernaut' || entity.cardId === 'flame_lord')) {
        leftArm.rotation.x = -swingAngle;
      }
    }
  } else {
    // Bekleme (Idle)
    body.rotation.y = 0;
    if (!entity.isFlying) {
      body.rotation.x = entity.cardId === 'shadow_blade' ? 0.16 : 0;
    }
    if (leftLeg && rightLeg) {
      leftLeg.rotation.x *= 0.85;
      rightLeg.rotation.x *= 0.85;
    }
    if (leftArm && rightArm) {
      leftArm.rotation.x = Math.sin(t * 2.4) * 0.06;
      rightArm.rotation.x = -Math.sin(t * 2.4) * 0.06;
    }
    if (head) {
      head.rotation.y = Math.sin(t * 1.6) * 0.08;
    }
  }
}
