import * as THREE from 'three';
import { ActiveEntity, ActiveProjectile, ActiveZone, BattleEvent } from '../types/game';
import { getRuneCircleTexture } from './textures';

interface ParticleBurst {
  meshes: Array<{
    mesh: THREE.Mesh;
    vx: number;
    vy: number;
    vz: number;
    rotSpeed: number;
  }>;
  age: number;
  maxAge: number;
}

interface ExpandingRing {
  mesh: THREE.Mesh;
  age: number;
  maxAge: number;
  maxScale: number;
}

interface LightningBoltVFX {
  line: THREE.Mesh;
  age: number;
  maxAge: number;
}

export class VFXManager {
  private group: THREE.Group;
  private projectileMeshes = new Map<number, THREE.Object3D>();
  private zoneMeshes = new Map<number, THREE.Group>();
  private laserLines = new Map<number, THREE.Mesh>();
  private bursts: ParticleBurst[] = [];
  private rings: ExpandingRing[] = [];
  private bolts: LightningBoltVFX[] = [];

  constructor(scene: THREE.Scene) {
    this.group = new THREE.Group();
    scene.add(this.group);
  }

  public clearAll(): void {
    while (this.group.children.length > 0) {
      this.group.remove(this.group.children[0]);
    }
    this.projectileMeshes.clear();
    this.zoneMeshes.clear();
    this.laserLines.clear();
    this.bursts = [];
    this.rings = [];
    this.bolts = [];
  }

  public handleBattleEvents(events: BattleEvent[]): void {
    for (const ev of events) {
      if (ev.type === 'deploy') {
        this.spawnRing(ev.x, 0.08, ev.z, ev.team === 'player' ? 0x38bdf8 : 0xf43f5e, 1.5, 0.45);
      } else if (ev.type === 'explosion') {
        this.spawnExplosion(ev.x, ev.y, ev.z, ev.color || '#fb923c', ev.radius || 1.8, 16);
        this.spawnRing(ev.x, 0.1, ev.z, new THREE.Color(ev.color || '#fb923c').getHex(), (ev.radius || 1.8) * 1.15, 0.42);
      } else if (ev.type === 'tower_destroyed') {
        this.spawnExplosion(ev.x, 1.2, ev.z, '#f97316', 3.4, 34);
        this.spawnRing(ev.x, 0.12, ev.z, 0xfacc15, 4.2, 0.7);
      } else if (ev.type === 'heal_pulse') {
        this.spawnRing(ev.x, 0.12, ev.z, 0x4ade80, ev.radius || 2.2, 0.55);
      } else if (ev.type === 'spell_cast') {
        if (ev.cardId === 'lightning_strike') {
          this.spawnLightning(ev.x, ev.z);
          this.spawnRing(ev.x, 0.1, ev.z, 0x38bdf8, ev.radius || 2.2, 0.4);
        } else if (ev.cardId === 'glacial_prison') {
          this.spawnRing(ev.x, 0.1, ev.z, 0x22d3ee, ev.radius || 2.8, 0.6);
          this.spawnExplosion(ev.x, 0.6, ev.z, '#67e8f9', 2.4, 18);
        }
      } else if (ev.type === 'kill') {
        this.spawnExplosion(ev.x, 0.6, ev.z, ev.team === 'player' ? '#60a5fa' : '#fb7185', 0.9, 8);
      }
    }
  }

  private spawnRing(x: number, y: number, z: number, colorHex: number, maxScale: number, maxAge: number): void {
    const geo = new THREE.RingGeometry(0.7, 1.0, 32);
    geo.rotateX(-Math.PI / 2);
    const mat = new THREE.MeshBasicMaterial({
      color: colorHex,
      transparent: true,
      opacity: 0.85,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(x, y, z);
    mesh.scale.setScalar(0.2);
    this.group.add(mesh);
    this.rings.push({ mesh, age: 0, maxAge, maxScale });
  }

  private spawnExplosion(x: number, y: number, z: number, colorStr: string, spread: number, count: number): void {
    const color = new THREE.Color(colorStr);
    const meshes: ParticleBurst['meshes'] = [];
    const geo = new THREE.DodecahedronGeometry(0.14, 0);

    for (let i = 0; i < count; i++) {
      const mat = new THREE.MeshBasicMaterial({
        color,
        transparent: true,
        opacity: 0.95,
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(x, y, z);
      const a = Math.random() * Math.PI * 2;
      const spd = (0.8 + Math.random() * 1.6) * spread;
      this.group.add(mesh);
      meshes.push({
        mesh,
        vx: Math.cos(a) * spd,
        vy: 2.2 + Math.random() * 4.2,
        vz: Math.sin(a) * spd,
        rotSpeed: (Math.random() - 0.5) * 12,
      });
    }
    this.bursts.push({ meshes, age: 0, maxAge: 0.55 });
  }

  private spawnLightning(x: number, z: number): void {
    const mat = new THREE.MeshBasicMaterial({
      color: 0xe0f2fe,
      transparent: true,
      opacity: 0.95,
    });
    const bolt = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.28, 12, 6), mat);
    bolt.position.set(x, 6, z);
    this.group.add(bolt);
    this.bolts.push({ line: bolt, age: 0, maxAge: 0.26 });
  }

  private createProjectileVisual(p: ActiveProjectile): THREE.Object3D {
    const g = new THREE.Group();
    switch (p.type) {
      case 'arrow': {
        const shaft = new THREE.Mesh(
          new THREE.CylinderGeometry(0.03, 0.03, 0.65, 6),
          new THREE.MeshBasicMaterial({ color: 0x34d399 })
        );
        shaft.rotation.x = Math.PI / 2;
        g.add(shaft);
        break;
      }
      case 'bullet': {
        const streak = new THREE.Mesh(
          new THREE.CylinderGeometry(0.04, 0.04, 0.8, 6),
          new THREE.MeshBasicMaterial({ color: 0x7dd3fc })
        );
        streak.rotation.x = Math.PI / 2;
        g.add(streak);
        break;
      }
      case 'frost': {
        const orb = new THREE.Mesh(
          new THREE.OctahedronGeometry(0.22, 0),
          new THREE.MeshBasicMaterial({ color: 0x38bdf8 })
        );
        g.add(orb);
        break;
      }
      case 'fireball':
      case 'meteor': {
        const r = p.type === 'meteor' ? 0.62 : 0.26;
        const core = new THREE.Mesh(
          new THREE.SphereGeometry(r, 10, 10),
          new THREE.MeshBasicMaterial({ color: 0xfef08a })
        );
        const halo = new THREE.Mesh(
          new THREE.SphereGeometry(r * 1.35, 10, 10),
          new THREE.MeshBasicMaterial({ color: 0xf97316, transparent: true, opacity: 0.65 })
        );
        g.add(core, halo);
        break;
      }
      case 'emerald_fire': {
        const orb = new THREE.Mesh(
          new THREE.SphereGeometry(0.24, 8, 8),
          new THREE.MeshBasicMaterial({ color: 0x34d399 })
        );
        g.add(orb);
        break;
      }
      case 'boulder': {
        const rock = new THREE.Mesh(
          new THREE.DodecahedronGeometry(0.45, 0),
          new THREE.MeshStandardMaterial({ color: '#64748b', roughness: 0.8 })
        );
        g.add(rock);
        break;
      }
      case 'cannon':
      case 'mortar':
      case 'bomb': {
        const ball = new THREE.Mesh(
          new THREE.SphereGeometry(0.26, 10, 10),
          new THREE.MeshStandardMaterial({ color: '#1e293b', metalness: 0.8, roughness: 0.3 })
        );
        g.add(ball);
        break;
      }
      case 'holy': {
        const orb = new THREE.Mesh(
          new THREE.SphereGeometry(0.2, 8, 8),
          new THREE.MeshBasicMaterial({ color: 0xfef08a })
        );
        g.add(orb);
        break;
      }
      case 'sonic': {
        const ring = new THREE.Mesh(
          new THREE.TorusGeometry(0.22, 0.045, 6, 14),
          new THREE.MeshBasicMaterial({ color: 0xf472b6 })
        );
        g.add(ring);
        break;
      }
      default: {
        const color = p.team === 'player' ? 0x38bdf8 : 0xfb7185;
        const bolt = new THREE.Mesh(
          new THREE.OctahedronGeometry(p.type === 'king_bolt' ? 0.28 : 0.18, 0),
          new THREE.MeshBasicMaterial({ color })
        );
        g.add(bolt);
        break;
      }
    }
    return g;
  }

  public syncSimulation(
    entities: ActiveEntity[],
    projectiles: ActiveProjectile[],
    zones: ActiveZone[],
    dt: number
  ): void {
    // 1. Mermileri senkronize et
    const activeProjIds = new Set<number>();
    for (const p of projectiles) {
      if (p.done) continue;
      activeProjIds.add(p.uid);
      let vis = this.projectileMeshes.get(p.uid);
      if (!vis) {
        vis = this.createProjectileVisual(p);
        this.projectileMeshes.set(p.uid, vis);
        this.group.add(vis);
      }
      vis.position.set(p.x, p.y, p.z);
      if (p.isRollingBoulder) {
        vis.rotation.x += dt * 12;
      } else {
        vis.lookAt(p.targetX, p.targetY, p.targetZ);
      }
    }
    for (const [uid, mesh] of this.projectileMeshes.entries()) {
      if (!activeProjIds.has(uid)) {
        this.group.remove(mesh);
        this.projectileMeshes.delete(uid);
      }
    }

    // 2. Alan büyülerini (Zaman ve Öfke Mührü / Buzul Hapsi) senkronize et
    const activeZoneIds = new Set<number>();
    for (const z of zones) {
      activeZoneIds.add(z.uid);
      let zVis = this.zoneMeshes.get(z.uid);
      if (!zVis) {
        zVis = new THREE.Group();
        const colorStr = z.type === 'haste_dome' ? '#d946ef' : '#22d3ee';
        const disc = new THREE.Mesh(
          new THREE.PlaneGeometry(z.radius * 2, z.radius * 2),
          new THREE.MeshBasicMaterial({
            map: getRuneCircleTexture(colorStr),
            transparent: true,
            opacity: 0.72,
            depthWrite: false,
          })
        );
        disc.rotation.x = -Math.PI / 2;
        disc.position.y = 0.06;
        zVis.add(disc);

        if (z.type === 'freeze_zone') {
          for (let i = 0; i < 7; i++) {
            const a = (i / 7) * Math.PI * 2;
            const ice = new THREE.Mesh(
              new THREE.ConeGeometry(0.18, 0.75, 5),
              new THREE.MeshBasicMaterial({ color: 0x67e8f9, transparent: true, opacity: 0.65 })
            );
            ice.position.set(Math.cos(a) * (z.radius * 0.78), 0.37, Math.sin(a) * (z.radius * 0.78));
            zVis.add(ice);
          }
        }
        zVis.position.set(z.x, 0, z.z);
        this.zoneMeshes.set(z.uid, zVis);
        this.group.add(zVis);
      }
      zVis.children[0].rotation.z += dt * (z.type === 'haste_dome' ? 1.4 : 0.25);
    }
    for (const [uid, mesh] of this.zoneMeshes.entries()) {
      if (!activeZoneIds.has(uid)) {
        this.group.remove(mesh);
        this.zoneMeshes.delete(uid);
      }
    }

    // 3. Güneş Dikilitaşı katlanan lazer ışınlarını çiz!
    const entityMap = new Map<number, ActiveEntity>();
    for (const e of entities) entityMap.set(e.uid, e);

    const activeLaserIds = new Set<number>();
    for (const e of entities) {
      if (!e.dead && e.specialAbility === 'ramp_laser' && e.rampTargetUid && e.freezeTimer <= 0 && e.stunTimer <= 0) {
        const target = entityMap.get(e.rampTargetUid);
        if (target && !target.dead) {
          activeLaserIds.add(e.uid);
          let beam = this.laserLines.get(e.uid);
          if (!beam) {
            const geo = new THREE.CylinderGeometry(0.06, 0.06, 1, 8);
            geo.rotateX(Math.PI / 2);
            const mat = new THREE.MeshBasicMaterial({ color: 0xfacc15 });
            beam = new THREE.Mesh(geo, mat);
            this.laserLines.set(e.uid, beam);
            this.group.add(beam);
          }
          const start = new THREE.Vector3(e.x, 2.42, e.z);
          const end = new THREE.Vector3(target.x, target.isFlying ? 1.8 : 0.85, target.z);
          const dist = start.distanceTo(end);
          const mid = start.clone().add(end).multiplyScalar(0.5);
          beam.position.copy(mid);
          beam.lookAt(end);
          const thickness = 1 + Math.min(3.2, e.rampDuration * 0.9);
          beam.scale.set(thickness, thickness, dist);
          const bMat = beam.material as THREE.MeshBasicMaterial;
          bMat.color.setHex(e.rampDuration > 2.2 ? 0xef4444 : e.rampDuration > 1.0 ? 0xf97316 : 0xfacc15);
        }
      }
    }
    for (const [uid, beam] of this.laserLines.entries()) {
      if (!activeLaserIds.has(uid)) {
        this.group.remove(beam);
        this.laserLines.delete(uid);
      }
    }

    // 4. Patlama parçacıklarını güncelle
    for (let i = this.bursts.length - 1; i >= 0; i--) {
      const b = this.bursts[i];
      b.age += dt;
      const ratio = 1 - b.age / b.maxAge;
      if (ratio <= 0) {
        for (const p of b.meshes) this.group.remove(p.mesh);
        this.bursts.splice(i, 1);
        continue;
      }
      for (const p of b.meshes) {
        p.vy -= 12 * dt;
        p.mesh.position.x += p.vx * dt;
        p.mesh.position.y = Math.max(0.05, p.mesh.position.y + p.vy * dt);
        p.mesh.position.z += p.vz * dt;
        p.mesh.rotation.x += p.rotSpeed * dt;
        p.mesh.scale.setScalar(ratio);
        (p.mesh.material as THREE.MeshBasicMaterial).opacity = ratio;
      }
    }

    // 5. Şok halkalarını güncelle
    for (let i = this.rings.length - 1; i >= 0; i--) {
      const r = this.rings[i];
      r.age += dt;
      const p = r.age / r.maxAge;
      if (p >= 1) {
        this.group.remove(r.mesh);
        this.rings.splice(i, 1);
        continue;
      }
      r.mesh.scale.setScalar(0.2 + p * (r.maxScale - 0.2));
      (r.mesh.material as THREE.MeshBasicMaterial).opacity = (1 - p) * 0.85;
    }

    // 6. Yıldırım sütunlarını güncelle
    for (let i = this.bolts.length - 1; i >= 0; i--) {
      const b = this.bolts[i];
      b.age += dt;
      const p = b.age / b.maxAge;
      if (p >= 1) {
        this.group.remove(b.line);
        this.bolts.splice(i, 1);
        continue;
      }
      (b.line.material as THREE.MeshBasicMaterial).opacity = 1 - p;
      b.line.scale.set(1 - p * 0.6, 1, 1 - p * 0.6);
    }
  }
}
