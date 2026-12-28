import * as THREE from 'three';
import {
  ARENA_HALF_LENGTH,
  ARENA_HALF_WIDTH,
  BRIDGE_HALF_WIDTH,
  LEFT_BRIDGE_X,
  RIGHT_BRIDGE_X,
  RIVER_HALF_WIDTH,
} from '../core/math';
import { ARENAS } from '../data/arenas';
import { CARD_MAP } from '../data/cards';
import { ArenaDefinition } from '../types/game';
import { buildCardModel, UnitModelRig } from './models';
import {
  getGrassArenaTexture,
  getMasonryTexture,
  getOuterMeadowGrassTexture,
  getRiverTexture,
  getRuneCircleTexture,
  getStonePathTexture,
} from './textures';

export class Arena3DScene {
  public scene: THREE.Scene;
  public camera: THREE.PerspectiveCamera;
  public renderer: THREE.WebGLRenderer;
  public raycastPlane: THREE.Plane;

  private arenaGroup: THREE.Group;
  private riverMesh: THREE.Mesh | null = null;
  private riverTexture: THREE.CanvasTexture | null = null;
  private animatedProps: Array<{ obj: THREE.Object3D; type: 'spin' | 'bob' | 'sway'; speed: number }> = [];
  private ambientParticles: THREE.Points | null = null;

  // Kart yerleştirme görsel yardımcıları
  private deployOverlayGroup: THREE.Group;
  private southZoneMesh: THREE.Mesh;
  private leftPocketMesh: THREE.Mesh;
  private rightPocketMesh: THREE.Mesh;
  private cursorRingMesh: THREE.Mesh;
  private rangeCircleMesh: THREE.Mesh;
  private ghostGroup: THREE.Group;
  private ghostCardId: string | null = null;

  private currentArena: ArenaDefinition = ARENAS[0];

  constructor(container: HTMLElement) {
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(42, 16 / 9, 0.5, 160);
    // Tüm 6 kulenin ve arka yerleştirme bölgelerinin 16:9 ekranda hiçbir arayüzle çakışmadan tam göründüğü açı
    this.camera.position.set(0, 34.5, 22.8);
    this.camera.lookAt(0, 0, 0.1);

    this.renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.08;
    container.appendChild(this.renderer.domElement);

    this.raycastPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
    this.arenaGroup = new THREE.Group();
    this.scene.add(this.arenaGroup);

    // Yerleştirme bölge göstergeleri (Geçerli / Geçersiz / Büyü alanı / Birlik önizlemesi)
    this.deployOverlayGroup = new THREE.Group();
    this.deployOverlayGroup.visible = false;
    this.scene.add(this.deployOverlayGroup);

    const validZoneMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.16,
      depthWrite: false,
    });

    const southH = ARENA_HALF_LENGTH - (RIVER_HALF_WIDTH + 0.5);
    this.southZoneMesh = new THREE.Mesh(
      new THREE.PlaneGeometry((ARENA_HALF_WIDTH - 0.6) * 2, southH),
      validZoneMat
    );
    this.southZoneMesh.rotation.x = -Math.PI / 2;
    this.southZoneMesh.position.set(0, 0.04, RIVER_HALF_WIDTH + 0.5 + southH * 0.5 - 0.3);
    this.deployOverlayGroup.add(this.southZoneMesh);

    const pocketW = ARENA_HALF_WIDTH - 0.6;
    const pocketH = 5.4 - (RIVER_HALF_WIDTH + 0.5);
    this.leftPocketMesh = new THREE.Mesh(new THREE.PlaneGeometry(pocketW, pocketH), validZoneMat);
    this.leftPocketMesh.rotation.x = -Math.PI / 2;
    this.leftPocketMesh.position.set(-pocketW * 0.5, 0.04, -(RIVER_HALF_WIDTH + 0.5 + pocketH * 0.5));
    this.deployOverlayGroup.add(this.leftPocketMesh);

    this.rightPocketMesh = new THREE.Mesh(new THREE.PlaneGeometry(pocketW, pocketH), validZoneMat);
    this.rightPocketMesh.rotation.x = -Math.PI / 2;
    this.rightPocketMesh.position.set(pocketW * 0.5, 0.04, -(RIVER_HALF_WIDTH + 0.5 + pocketH * 0.5));
    this.deployOverlayGroup.add(this.rightPocketMesh);

    // İmleç yerleştirme halkası / Büyü etki alanı
    const runeTex = getRuneCircleTexture('#38bdf8');
    this.cursorRingMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(2, 2),
      new THREE.MeshBasicMaterial({
        map: runeTex,
        transparent: true,
        opacity: 0.9,
        depthWrite: false,
      })
    );
    this.cursorRingMesh.rotation.x = -Math.PI / 2;
    this.cursorRingMesh.position.y = 0.07;
    this.deployOverlayGroup.add(this.cursorRingMesh);

    // Birlik/bina menzil önizleme halkası
    this.rangeCircleMesh = new THREE.Mesh(
      new THREE.RingGeometry(0.96, 1.0, 48),
      new THREE.MeshBasicMaterial({
        color: 0xfef08a,
        transparent: true,
        opacity: 0.45,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    this.rangeCircleMesh.rotation.x = -Math.PI / 2;
    this.rangeCircleMesh.position.y = 0.06;
    this.deployOverlayGroup.add(this.rangeCircleMesh);

    this.ghostGroup = new THREE.Group();
    this.deployOverlayGroup.add(this.ghostGroup);

    this.loadArena(0);
    this.resize(container.clientWidth || window.innerWidth, container.clientHeight || window.innerHeight);
  }

  public setShadowQuality(quality: 'high' | 'medium'): void {
    this.renderer.shadowMap.enabled = true;
    this.renderer.setPixelRatio(quality === 'high' ? Math.min(window.devicePixelRatio, 2) : 1.25);
  }

  public resize(width: number, height: number): void {
    const safeW = Math.max(320, width);
    const safeH = Math.max(240, height);
    const aspect = safeW / safeH;
    this.camera.aspect = aspect;

    // 16:9 ve daha dar/geniş oranlarda tüm arenanın tam görünmesini garanti et
    const baseAspect = 16 / 9;
    this.camera.fov = aspect < baseAspect ? 42 * (baseAspect / Math.max(1.1, aspect)) * 0.92 : 42;
    this.camera.fov = Math.min(56, Math.max(40, this.camera.fov));
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(safeW, safeH);
  }

  public loadArena(arenaIndex: number): void {
    const arena = ARENAS[arenaIndex] || ARENAS[0];
    this.currentArena = arena;

    // Eski arena objelerini temizle
    while (this.arenaGroup.children.length > 0) {
      this.arenaGroup.remove(this.arenaGroup.children[0]);
    }
    this.animatedProps = [];
    this.ambientParticles = null;

    this.scene.background = new THREE.Color(arena.fogColor);
    this.scene.fog = new THREE.FogExp2(arena.fogColor, 0.0042);

    // Işıklandırma
    const hemi = new THREE.HemisphereLight(arena.ambientColor, '#2e5929', arena.ambientIntensity);
    this.arenaGroup.add(hemi);

    const sun = new THREE.DirectionalLight(arena.sunColor, arena.sunIntensity);
    sun.position.set(14, 28, 12);
    sun.castShadow = true;
    sun.shadow.mapSize.width = 2048;
    sun.shadow.mapSize.height = 2048;
    sun.shadow.camera.near = 4;
    sun.shadow.camera.far = 75;
    sun.shadow.camera.left = -28;
    sun.shadow.camera.right = 28;
    sun.shadow.camera.top = 26;
    sun.shadow.camera.bottom = -26;
    sun.shadow.bias = -0.0005;
    this.arenaGroup.add(sun);

    // Savaş Arenası Dışı Bütünleşik Yeşil Çim Vadi Zemini (Kuzey ve Güney Çayırları)
    const outerMeadowTex = getOuterMeadowGrassTexture();
    const outerMeadowMat = new THREE.MeshStandardMaterial({
      map: outerMeadowTex,
      roughness: 0.88,
      metalness: 0.02,
    });
    const outerWidth = 170;
    const outerDepth = 75;

    const southOuterMeadow = new THREE.Mesh(
      new THREE.BoxGeometry(outerWidth, 1.32, outerDepth),
      outerMeadowMat
    );
    southOuterMeadow.position.set(0, -0.69, RIVER_HALF_WIDTH + outerDepth * 0.5);
    southOuterMeadow.receiveShadow = true;
    this.arenaGroup.add(southOuterMeadow);

    const northOuterMeadow = new THREE.Mesh(
      new THREE.BoxGeometry(outerWidth, 1.32, outerDepth),
      outerMeadowMat
    );
    northOuterMeadow.position.set(0, -0.69, -(RIVER_HALF_WIDTH + outerDepth * 0.5));
    northOuterMeadow.receiveShadow = true;
    this.arenaGroup.add(northOuterMeadow);

    // Nehir Kıyısı Doğal Taş Bordürleri (Vadi boyunca uzanan kıyı şeridi)
    const bankTrimMat = new THREE.MeshStandardMaterial({
      map: getMasonryTexture('#9ca3af', '#4b5563'),
      roughness: 0.8,
    });
    for (const sz of [-1, 1]) {
      const trim = new THREE.Mesh(new THREE.BoxGeometry(outerWidth, 0.35, 0.38), bankTrimMat);
      trim.position.set(0, -0.14, sz * (RIVER_HALF_WIDTH + 0.12));
      trim.receiveShadow = true;
      this.arenaGroup.add(trim);
    }

    // Arena zemini (Nehir tarafından ikiye ayrılan Kuzey ve Güney savaş yakaları)
    const groundKey = arena.index === 0 ? 'emerald' : arena.index === 1 ? 'obsidian' : 'glacial';
    const groundTex = getGrassArenaTexture(groundKey);
    const halfBankLen = ARENA_HALF_LENGTH - RIVER_HALF_WIDTH;

    const bankGeo = new THREE.BoxGeometry(ARENA_HALF_WIDTH * 2, 1.4, halfBankLen);
    const bankMat = new THREE.MeshStandardMaterial({
      map: groundTex,
      roughness: 0.85,
      metalness: 0.05,
    });

    const southBank = new THREE.Mesh(bankGeo, bankMat);
    southBank.position.set(0, -0.7, RIVER_HALF_WIDTH + halfBankLen * 0.5);
    southBank.receiveShadow = true;
    this.arenaGroup.add(southBank);

    const northBank = new THREE.Mesh(bankGeo, bankMat);
    northBank.position.set(0, -0.7, -(RIVER_HALF_WIDTH + halfBankLen * 0.5));
    northBank.receiveShadow = true;
    this.arenaGroup.add(northBank);

    // Merkez Nehir / Lav Yarığı / Kutup Buzulu (Tüm yeşil çim vadi boyunca kesintisiz uzanır)
    this.riverTexture = getRiverTexture(arena.riverType);
    this.riverTexture.repeat.set(14, 1);
    const riverMat = new THREE.MeshStandardMaterial({
      map: this.riverTexture,
      roughness: arena.riverType === 'molten_lava' ? 0.35 : 0.15,
      metalness: 0.2,
      emissive:
        arena.riverType === 'molten_lava'
          ? new THREE.Color('#ea580c')
          : arena.riverType === 'aurora_ice'
          ? new THREE.Color('#0284c7')
          : new THREE.Color('#0d9488'),
      emissiveIntensity: arena.riverType === 'molten_lava' ? 0.75 : 0.35,
    });
    this.riverMesh = new THREE.Mesh(new THREE.PlaneGeometry(outerWidth, RIVER_HALF_WIDTH * 2 + 0.2), riverMat);
    this.riverMesh.rotation.x = -Math.PI / 2;
    this.riverMesh.position.y = -0.32;
    this.arenaGroup.add(this.riverMesh);

    // Obsidyen Ocakları için sıcak lav yansıma ışığı ekle
    if (arena.index === 1) {
      const lavaGlow = new THREE.PointLight('#ff7a29', 2.4, 34);
      lavaGlow.position.set(0, 4.5, 0);
      this.arenaGroup.add(lavaGlow);
    }
    const pathTex = getStonePathTexture(arena.pathColor);
    const pathMat = new THREE.MeshStandardMaterial({ map: pathTex, roughness: 0.8 });
    for (const laneX of [LEFT_BRIDGE_X, RIGHT_BRIDGE_X]) {
      for (const sideSign of [-1, 1]) {
        const laneStrip = new THREE.Mesh(new THREE.PlaneGeometry(2.1, halfBankLen - 2.2), pathMat);
        laneStrip.rotation.x = -Math.PI / 2;
        laneStrip.position.set(laneX, 0.015, sideSign * (RIVER_HALF_WIDTH + (halfBankLen - 1.6) * 0.5));
        laneStrip.receiveShadow = true;
        this.arenaGroup.add(laneStrip);
      }

      // Ana üsse bağlanan arka çapraz yollar
      for (const sideSign of [-1, 1]) {
        const diag = new THREE.Mesh(new THREE.PlaneGeometry(1.7, 5.8), pathMat);
        diag.rotation.x = -Math.PI / 2;
        diag.rotation.z = sideSign * (laneX < 0 ? -0.78 : 0.78);
        diag.position.set(laneX * 0.5, 0.014, sideSign * 11.1);
        diag.receiveShadow = true;
        this.arenaGroup.add(diag);
      }
    }

    // İkiz Köprüler (Stratejik geçiş noktaları!)
    this.buildBridges(arena);

    // Çevre Surları ve Arena Temasına Özgü 3D Dekorasyonlar
    this.buildPerimeterAndThemeProps(arena);
  }

  private buildBridges(arena: ArenaDefinition): void {
    const stoneColor = arena.index === 0 ? '#d6d3d1' : arena.index === 1 ? '#44403c' : '#bae6fd';
    const railColor = arena.index === 0 ? '#a8a29e' : arena.index === 1 ? '#b45309' : '#38bdf8';
    const deckMat = new THREE.MeshStandardMaterial({
      map: getMasonryTexture(stoneColor, '#57534e'),
      roughness: 0.65,
      metalness: arena.index === 1 ? 0.5 : 0.15,
    });
    const railMat = new THREE.MeshStandardMaterial({
      color: railColor,
      roughness: 0.4,
      metalness: 0.45,
    });
    const glowMat = new THREE.MeshStandardMaterial({
      color: arena.accentColor,
      emissive: arena.accentColor,
      emissiveIntensity: 1.1,
    });

    for (const bx of [LEFT_BRIDGE_X, RIGHT_BRIDGE_X]) {
      const bridge = new THREE.Group();
      bridge.position.set(bx, 0, 0);

      const deck = new THREE.Mesh(
        new THREE.BoxGeometry(BRIDGE_HALF_WIDTH * 2, 0.36, RIVER_HALF_WIDTH * 2 + 0.9),
        deckMat
      );
      deck.position.y = -0.1;
      deck.castShadow = true;
      deck.receiveShadow = true;
      bridge.add(deck);

      // Korkuluklar ve 4 köşe fener sütunu
      for (const sx of [-1, 1]) {
        const rail = new THREE.Mesh(
          new THREE.BoxGeometry(0.18, 0.34, RIVER_HALF_WIDTH * 2 + 0.8),
          railMat
        );
        rail.position.set(sx * (BRIDGE_HALF_WIDTH - 0.08), 0.2, 0);
        rail.castShadow = true;
        bridge.add(rail);

        for (const sz of [-1, 1]) {
          const post = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.65, 0.32), railMat);
          post.position.set(sx * (BRIDGE_HALF_WIDTH - 0.05), 0.32, sz * (RIVER_HALF_WIDTH + 0.32));
          post.castShadow = true;
          bridge.add(post);

          const orb = new THREE.Mesh(new THREE.OctahedronGeometry(0.13, 0), glowMat);
          orb.position.set(sx * (BRIDGE_HALF_WIDTH - 0.05), 0.78, sz * (RIVER_HALF_WIDTH + 0.32));
          bridge.add(orb);
          this.animatedProps.push({ obj: orb, type: 'bob', speed: 2.5 });
        }
      }

      this.arenaGroup.add(bridge);
    }
  }

  private buildPerimeterAndThemeProps(arena: ArenaDefinition): void {
    const wallColor = arena.index === 0 ? '#cbd5e1' : arena.index === 1 ? '#292524' : '#93c5fd';
    const wallMat = new THREE.MeshStandardMaterial({
      map: getMasonryTexture(wallColor, '#475569'),
      roughness: 0.75,
    });

    // Yan ve arka alçak kale duvarları
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const sideWall = new THREE.Mesh(new THREE.BoxGeometry(0.9, 1.1, 12.6), wallMat);
        sideWall.position.set(sx * (ARENA_HALF_WIDTH + 0.45), 0.4, sz * 8.4);
        sideWall.castShadow = true;
        sideWall.receiveShadow = true;
        this.arenaGroup.add(sideWall);
      }

      const backWall = new THREE.Mesh(new THREE.BoxGeometry(ARENA_HALF_WIDTH * 2 + 1.8, 1.35, 0.9), wallMat);
      backWall.position.set(0, 0.5, sx * (ARENA_HALF_LENGTH + 0.45));
      backWall.castShadow = true;
      backWall.receiveShadow = true;
      this.arenaGroup.add(backWall);
    }

    // Çevre Çayır Tepeleri, Kayalar ve Çalılar (Arenayı dış çim zeminle doğal şekilde bütünleştirir)
    const hillMat = new THREE.MeshStandardMaterial({ color: '#3b7a34', roughness: 0.9 });
    const bushMat = new THREE.MeshStandardMaterial({ color: '#228b22', roughness: 0.8 });
    const rockMat = new THREE.MeshStandardMaterial({ color: '#78716c', roughness: 0.85 });

    const hillSpots: Array<[number, number, number]> = [
      [-17.5, -13.5, 4.2], [-20.0, 12.8, 4.8], [18.0, -13.0, 4.5], [19.5, 13.5, 4.6],
      [-16.2, 6.2, 2.8], [16.5, -6.5, 3.0],
    ];
    for (const [hx, hz, hr] of hillSpots) {
      const hill = new THREE.Mesh(
        new THREE.SphereGeometry(hr, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.45),
        hillMat
      );
      hill.scale.set(1.2, 0.42, 1.1);
      hill.position.set(hx, -0.1, hz);
      hill.receiveShadow = true;
      this.arenaGroup.add(hill);
    }

    const rockAndBushSpots: Array<[number, number]> = [
      [-10.6, -13.6], [10.6, -13.6], [-10.6, 13.6], [10.6, 13.6],
      [-13.4, -7.8], [13.4, -7.8], [-13.4, 7.8], [13.4, 7.8],
      [-15.2, -3.2], [15.2, 3.2], [-14.8, 11.4], [14.8, -11.4],
    ];
    for (let i = 0; i < rockAndBushSpots.length; i++) {
      const [rx, rz] = rockAndBushSpots[i];
      if (i % 2 === 0) {
        const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(0.65 + (i % 3) * 0.2, 0), rockMat);
        rock.scale.set(1.2, 0.75, 1.0);
        rock.position.set(rx, 0.25, rz);
        rock.castShadow = true;
        rock.receiveShadow = true;
        this.arenaGroup.add(rock);
      } else {
        const bush = new THREE.Mesh(new THREE.DodecahedronGeometry(0.62, 1), bushMat);
        bush.scale.set(1.25, 0.85, 1.25);
        bush.position.set(rx, 0.35, rz);
        bush.castShadow = true;
        this.arenaGroup.add(bush);
      }
    }

    // Temaya Özgü Çevresel 3D Dekorasyonlar (Savaş alanı dışında, atmosferi zenginleştiren detaylar)
    if (arena.index === 0) {
      // ZÜMRÜT GEÇİDİ: Stilize çam ağaçları ve yüzen rün dikilitaşları
      const trunkM = new THREE.MeshStandardMaterial({ color: '#78350f', roughness: 0.85 });
      const leafM = new THREE.MeshStandardMaterial({ color: '#15803d', roughness: 0.7 });
      const crystalM = new THREE.MeshStandardMaterial({
        color: '#2dd4bf',
        emissive: '#14b8a6',
        emissiveIntensity: 0.8,
      });

      const treeCoords = [
        [-11.4, -10.2], [-12.2, -4.5], [-11.2, 5.5], [-11.8, 11.2],
        [11.4, -10.5], [12.0, -4.2], [11.6, 5.2], [11.3, 11.5],
        [-15.8, -9.2], [-16.4, 8.8], [15.8, -8.8], [16.2, 9.4],
        [-14.2, -15.5], [14.2, -15.5], [-14.2, 15.5], [14.2, 15.5],
      ];
      for (const [tx, tz] of treeCoords) {
        const tree = new THREE.Group();
        tree.position.set(tx, 0, tz);
        const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.32, 1.3, 7), trunkM);
        trunk.position.y = 0.65;
        const c1 = new THREE.Mesh(new THREE.ConeGeometry(1.15, 1.8, 7), leafM);
        c1.position.y = 1.8;
        const c2 = new THREE.Mesh(new THREE.ConeGeometry(0.88, 1.5, 7), leafM);
        c2.position.y = 2.75;
        c1.castShadow = true;
        c2.castShadow = true;
        tree.add(trunk, c1, c2);
        this.arenaGroup.add(tree);
        this.animatedProps.push({ obj: tree, type: 'sway', speed: 1.4 });
      }

      for (const sx of [-11.2, 11.2]) {
        const monolith = new THREE.Mesh(new THREE.OctahedronGeometry(0.75, 0), crystalM);
        monolith.position.set(sx, 2.2, 0);
        this.arenaGroup.add(monolith);
        this.animatedProps.push({ obj: monolith, type: 'spin', speed: 0.9 });
      }
    } else if (arena.index === 1) {
      // OBSİDYEN OCAKLARI: Dönen dev demirhane dişli çarkları, kor kazanları ve obsidyen kristalleri
      const ironM = new THREE.MeshStandardMaterial({ color: '#44403c', roughness: 0.35, metalness: 0.85 });
      const lavaM = new THREE.MeshStandardMaterial({
        color: '#fb923c',
        emissive: '#ea580c',
        emissiveIntensity: 1.2,
      });

      for (const sx of [-11.5, 11.5]) {
        for (const sz of [-6.5, 6.5]) {
          const gear = new THREE.Group();
          gear.position.set(sx, 1.6, sz);
          const wheel = new THREE.Mesh(new THREE.TorusGeometry(1.25, 0.24, 8, 16), ironM);
          gear.add(wheel);
          for (let i = 0; i < 8; i++) {
            const tooth = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.45, 0.35), ironM);
            const a = (i / 8) * Math.PI * 2;
            tooth.position.set(Math.cos(a) * 1.45, Math.sin(a) * 1.45, 0);
            tooth.rotation.z = a;
            gear.add(tooth);
          }
          gear.rotation.y = Math.PI / 2;
          this.arenaGroup.add(gear);
          this.animatedProps.push({ obj: gear, type: 'spin', speed: sx > 0 ? 0.65 : -0.65 });
        }

        // Dev lav meşale kuleleri
        const brazier = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 0.5, 1.6, 8), ironM);
        brazier.position.set(sx, 0.8, 0);
        const fire = new THREE.Mesh(new THREE.DodecahedronGeometry(0.65, 0), lavaM);
        fire.position.set(sx, 1.9, 0);
        this.arenaGroup.add(brazier, fire);
        this.animatedProps.push({ obj: fire, type: 'bob', speed: 3.2 });
      }
    } else {
      // BUZUL GÖKADASI: Dev kristal buz kuleleri ve dönen gökbilim (astrolabe) halkaları
      const iceCrystalM = new THREE.MeshStandardMaterial({
        color: '#bae6fd',
        roughness: 0.12,
        metalness: 0.25,
        emissive: '#0284c7',
        emissiveIntensity: 0.55,
      });
      const goldRingM = new THREE.MeshStandardMaterial({ color: '#fcd34d', roughness: 0.25, metalness: 0.85 });

      const spireCoords = [
        [-11.4, -10.5], [-11.8, -3.5], [-11.4, 4.2], [-11.2, 11.0],
        [11.4, -10.5], [11.8, -3.5], [11.4, 4.2], [11.2, 11.0],
      ];
      for (const [ix, iz] of spireCoords) {
        const spire = new THREE.Mesh(new THREE.ConeGeometry(0.85, 3.6, 5), iceCrystalM);
        spire.position.set(ix, 1.8, iz);
        spire.rotation.y = ix + iz;
        spire.castShadow = true;
        this.arenaGroup.add(spire);
      }

      for (const sx of [-12.0, 12.0]) {
        const astro = new THREE.Mesh(new THREE.TorusGeometry(1.6, 0.08, 8, 32), goldRingM);
        astro.position.set(sx, 2.8, 0);
        this.arenaGroup.add(astro);
        this.animatedProps.push({ obj: astro, type: 'spin', speed: 1.1 });
      }
    }

    // Atmosferik Uçuşan Parçacıklar (Eter poleni / Kor kıvılcımları / Kar taneleri)
    const count = 90;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 28;
      positions[i * 3 + 1] = 0.5 + Math.random() * 8;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 34;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const pMat = new THREE.PointsMaterial({
      color: arena.index === 0 ? 0xa7f3d0 : arena.index === 1 ? 0xfb923c : 0xffffff,
      size: 0.22,
      transparent: true,
      opacity: 0.7,
    });
    this.ambientParticles = new THREE.Points(pGeo, pMat);
    this.arenaGroup.add(this.ambientParticles);
  }

  public updatePlacementPreview(
    activeCardId: string | null,
    worldX: number,
    worldZ: number,
    isValid: boolean,
    enemyLeftDown: boolean,
    enemyRightDown: boolean
  ): void {
    if (!activeCardId || !CARD_MAP[activeCardId]) {
      this.deployOverlayGroup.visible = false;
      this.ghostCardId = null;
      return;
    }

    const card = CARD_MAP[activeCardId];
    this.deployOverlayGroup.visible = true;

    const isSpell = card.type === 'spell';
    this.southZoneMesh.visible = !isSpell;
    this.leftPocketMesh.visible = !isSpell && enemyLeftDown;
    this.rightPocketMesh.visible = !isSpell && enemyRightDown;

    // Halka boyutu ve rengi (geçerliyse turkuaz/altın, geçersizse kırmızı)
    const ringRadius = isSpell ? card.spellRadius || 2.5 : Math.max(0.85, (card.spawnSpread || 0.6) + 0.35);
    this.cursorRingMesh.scale.set(ringRadius * 2, ringRadius * 2, 1);
    this.cursorRingMesh.position.set(worldX, 0.08, worldZ);
    const ringMat = this.cursorRingMesh.material as THREE.MeshBasicMaterial;
    ringMat.color.setHex(isValid ? (isSpell ? 0xfacc15 : 0x38bdf8) : 0xef4444);

    // Saldırı menzili önizlemesi (uzak mesafeli birlikler ve savunma yapıları için)
    if (!isSpell && card.range >= 2.5) {
      this.rangeCircleMesh.visible = true;
      this.rangeCircleMesh.scale.set(card.range, card.range, 1);
      this.rangeCircleMesh.position.set(worldX, 0.07, worldZ);
    } else {
      this.rangeCircleMesh.visible = false;
    }

    // Yerleştirilecek birliğin 3D yarı-saydam hayalet önizlemesi!
    if (!isSpell) {
      if (this.ghostCardId !== activeCardId) {
        while (this.ghostGroup.children.length > 0) {
          this.ghostGroup.remove(this.ghostGroup.children[0]);
        }
        this.ghostCardId = activeCardId;
        const count = Math.min(card.spawnCount, 6);
        for (let i = 0; i < count; i++) {
          const rig: UnitModelRig = buildCardModel(activeCardId, 'player', false);
          if (count > 1) {
            const angle = (i / count) * Math.PI * 2;
            const r = card.spawnSpread || 0.8;
            rig.root.position.set(Math.cos(angle) * r, 0, Math.sin(angle) * r);
          }
          rig.root.rotation.y = Math.PI; // Kuzeye (rakibe) baksın
          for (const m of rig.materials) {
            m.transparent = true;
            m.opacity = 0.62;
          }
          this.ghostGroup.add(rig.root);
        }
      }
      this.ghostGroup.visible = true;
      this.ghostGroup.position.set(worldX, 0, worldZ);
      this.ghostGroup.traverse((o) => {
        if (o instanceof THREE.Mesh && o.material instanceof THREE.MeshStandardMaterial) {
          o.material.emissive.setHex(isValid ? 0x0ea5e9 : 0xef4444);
          o.material.emissiveIntensity = 0.45;
        }
      });
    } else {
      this.ghostGroup.visible = false;
    }
  }

  public screenToWorld(clientX: number, clientY: number): { x: number; z: number } | null {
    const rect = this.renderer.domElement.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return null;
    const ndcX = ((clientX - rect.left) / rect.width) * 2 - 1;
    const ndcY = -((clientY - rect.top) / rect.height) * 2 + 1;

    const raycaster = new THREE.Raycaster();
    raycaster.setFromCamera(new THREE.Vector2(ndcX, ndcY), this.camera);
    const hit = new THREE.Vector3();
    if (raycaster.ray.intersectPlane(this.raycastPlane, hit)) {
      return { x: hit.x, z: hit.z };
    }
    return null;
  }

  public worldToScreen(x: number, y: number, z: number): { x: number; y: number; visible: boolean } {
    const v = new THREE.Vector3(x, y, z);
    v.project(this.camera);
    const rect = this.renderer.domElement.getBoundingClientRect();
    return {
      x: (v.x * 0.5 + 0.5) * rect.width,
      y: (-v.y * 0.5 + 0.5) * rect.height,
      visible: v.z < 1,
    };
  }

  public updateEnvironment(dt: number, elapsed: number): void {
    // Nehir akış animasyonu
    if (this.riverTexture) {
      this.riverTexture.offset.x = (this.riverTexture.offset.x + dt * 0.14) % 1;
    }
    // İmleç rün dönüşü
    if (this.deployOverlayGroup.visible) {
      this.cursorRingMesh.rotation.z += dt * 1.1;
    }

    for (const item of this.animatedProps) {
      if (item.type === 'spin') {
        item.obj.rotation.y += dt * item.speed;
        item.obj.rotation.x += dt * item.speed * 0.35;
      } else if (item.type === 'bob') {
        item.obj.position.y += Math.sin(elapsed * item.speed) * dt * 0.25;
      } else if (item.type === 'sway') {
        item.obj.rotation.z = Math.sin(elapsed * item.speed + item.obj.position.x) * 0.035;
      }
    }

    if (this.ambientParticles) {
      const attr = this.ambientParticles.geometry.getAttribute('position') as THREE.BufferAttribute;
      const dir = this.currentArena.index === 2 ? -1.2 : 0.85; // Buzulda kar yağar, diğerlerinde yükselir
      for (let i = 0; i < attr.count; i++) {
        let py = attr.getY(i) + dir * dt;
        if (py > 9) py = 0.5;
        if (py < 0.3) py = 8.5;
        attr.setY(i, py);
      }
      attr.needsUpdate = true;
    }
  }

  public render(): void {
    this.renderer.render(this.scene, this.camera);
  }
}
