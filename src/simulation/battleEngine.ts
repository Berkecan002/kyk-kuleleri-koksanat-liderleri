import {
  ARENA_HALF_LENGTH,
  ARENA_HALF_WIDTH,
  BRIDGE_HALF_WIDTH,
  clamp,
  clampToArena,
  computeNavigationTarget,
  dist2D,
  isDeploymentValid,
  isInRiverHazard,
  LEFT_BRIDGE_X,
  levelStatScale,
  RIGHT_BRIDGE_X,
  RIVER_HALF_WIDTH,
  TOWER_POSITIONS,
} from '../core/math';
import { CARD_MAP } from '../data/cards';
import {
  ActiveEntity,
  ActiveProjectile,
  ActiveZone,
  BattleEvent,
  CardDefinition,
  Difficulty,
  MatchPhase,
  MatchSummary,
  SideDeckRuntime,
  Team,
} from '../types/game';

export const REGULATION_DURATION = 180; // 3 dakika (180 sn)
export const OVERTIME_DURATION = 90; // 1.5 dakika Ani Ölüm uzatması

function shuffleArray<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export class BattleEngine {
  public entities: ActiveEntity[] = [];
  public projectiles: ActiveProjectile[] = [];
  public zones: ActiveZone[] = [];
  public events: BattleEvent[] = [];

  public playerDeck: SideDeckRuntime;
  public enemyDeck: SideDeckRuntime;
  public playerCardLevels: Record<string, number>;
  public enemyCardLevels: Record<string, number>;

  public phase: MatchPhase = 'normal';
  public timeRemaining: number = REGULATION_DURATION;
  public totalElapsed = 0;
  public playerCrowns = 0;
  public enemyCrowns = 0;
  public winner: Team | 'draw' | null = null;
  public winReason = '';

  public arenaIndex: number;
  public difficulty: Difficulty;
  public practiceMode: boolean;

  // Oyuncunun sahaya oynadığı ve rakip tarafından GÖRÜLEN kartların kaydı (adil hafıza)
  public revealedPlayerCards = new Set<string>();

  private nextUid = 1;
  private healAuraTick = 0;

  constructor(opts: {
    playerDeckIds: string[];
    enemyDeckIds: string[];
    playerCardLevels: Record<string, number>;
    enemyCardLevels: Record<string, number>;
    arenaIndex: number;
    difficulty: Difficulty;
    practiceMode: boolean;
  }) {
    this.arenaIndex = opts.arenaIndex;
    this.difficulty = opts.difficulty;
    this.practiceMode = opts.practiceMode;
    this.playerCardLevels = { ...opts.playerCardLevels };
    this.enemyCardLevels = { ...opts.enemyCardLevels };

    this.playerDeck = this.createDeckRuntime(opts.playerDeckIds);
    this.enemyDeck = this.createDeckRuntime(opts.enemyDeckIds);

    this.spawnInitialTowers();
  }

  private createDeckRuntime(cardIds: string[]): SideDeckRuntime {
    const shuffled = shuffleArray(cardIds);
    return {
      aether: 5.0,
      hand: shuffled.slice(0, 4),
      drawQueue: shuffled.slice(4),
      cardsPlayed: 0,
      aetherSpent: 0,
      damageDealtToTowers: 0,
      damageDealtTotal: 0,
      unitsLost: 0,
      unitsKilled: 0,
      cardPlayCounts: {},
      cardDamageTotals: {},
    };
  }

  private avgDeckLevel(levels: Record<string, number>, deck: SideDeckRuntime): number {
    const all = [...deck.hand, ...deck.drawQueue];
    if (all.length === 0) return 1;
    const sum = all.reduce((acc, id) => acc + (levels[id] || 1), 0);
    return Math.max(1, Math.round(sum / all.length));
  }

  private spawnInitialTowers(): void {
    const pLvl = this.avgDeckLevel(this.playerCardLevels, this.playerDeck);
    const eLvl = this.avgDeckLevel(this.enemyCardLevels, this.enemyDeck);

    for (const team of ['player', 'enemy'] as const) {
      const lvl = team === 'player' ? pLvl : eLvl;
      const scale = levelStatScale(lvl);
      const pos = TOWER_POSITIONS[team];
      const facing = team === 'player' ? Math.PI : 0;

      // Sol ve Sağ Muhafız Kuleleri
      for (const side of ['left', 'right'] as const) {
        const hp = Math.round(2350 * scale);
        this.entities.push(
          this.makeBaseEntity({
            cardId: 'sentinel_tower',
            name: side === 'left' ? 'Sol Muhafız Kulesi' : 'Sağ Muhafız Kulesi',
            team,
            level: lvl,
            isTower: true,
            isKingTower: false,
            towerSide: side,
            towerAwake: true,
            isBuilding: true,
            isFlying: false,
            x: pos[side].x,
            z: pos[side].z,
            facing,
            radius: 1.15,
            mass: 1000,
            hp,
            shieldHp: 0,
            damage: Math.round(86 * scale),
            attackInterval: 0.85,
            baseMoveSpeed: 0,
            range: 7.4,
            minRange: 0,
            splashRadius: 0,
            targetPref: 'air_ground',
            specialAbility: 'none',
            projectileType: 'arrow',
            projectileSpeed: 19,
          })
        );
      }

      // Ana Üs (Başkomutanlık Kalesi) — Hasar alana veya bir muhafız kulesi yıkılana dek uyur!
      const kingHp = Math.round(3900 * scale);
      this.entities.push(
        this.makeBaseEntity({
          cardId: 'citadel_king',
          name: 'Ana Üs',
          team,
          level: lvl,
          isTower: true,
          isKingTower: true,
          towerSide: 'center',
          towerAwake: false,
          isBuilding: true,
          isFlying: false,
          x: pos.king.x,
          z: pos.king.z,
          facing,
          radius: 1.48,
          mass: 1000,
          hp: kingHp,
          shieldHp: 0,
          damage: Math.round(115 * scale),
          attackInterval: 1.0,
          baseMoveSpeed: 0,
          range: 7.6,
          minRange: 0,
          splashRadius: 0.75,
          targetPref: 'air_ground',
          specialAbility: 'none',
          projectileType: 'cannon',
          projectileSpeed: 18,
        })
      );
    }
  }

  private makeBaseEntity(partial: {
    cardId: string;
    name: string;
    team: Team;
    level: number;
    isTower: boolean;
    isKingTower: boolean;
    towerSide?: 'left' | 'right' | 'center';
    towerAwake: boolean;
    isBuilding: boolean;
    isFlying: boolean;
    isEgg?: boolean;
    isBomb?: boolean;
    x: number;
    z: number;
    facing: number;
    radius: number;
    mass: number;
    hp: number;
    shieldHp: number;
    damage: number;
    attackInterval: number;
    baseMoveSpeed: number;
    range: number;
    minRange: number;
    splashRadius: number;
    targetPref: CardDefinition['targetPref'];
    specialAbility: CardDefinition['specialAbility'];
    projectileType?: CardDefinition['projectileType'];
    projectileSpeed: number;
    lifetime?: number;
    phoenixRebornUsed?: boolean;
  }): ActiveEntity {
    return {
      uid: this.nextUid++,
      cardId: partial.cardId,
      name: partial.name,
      team: partial.team,
      level: partial.level,
      isTower: partial.isTower,
      isKingTower: partial.isKingTower,
      towerSide: partial.towerSide,
      towerAwake: partial.towerAwake,
      isBuilding: partial.isBuilding,
      isFlying: partial.isFlying,
      isEgg: partial.isEgg,
      isBomb: partial.isBomb,
      x: partial.x,
      z: partial.z,
      y: partial.isFlying ? 1.8 : 0,
      vx: 0,
      vz: 0,
      facing: partial.facing,
      radius: partial.radius,
      mass: partial.mass,
      hp: partial.hp,
      maxHp: partial.hp,
      shieldHp: partial.shieldHp,
      maxShieldHp: partial.shieldHp,
      damage: partial.damage,
      attackInterval: partial.attackInterval,
      baseMoveSpeed: partial.baseMoveSpeed,
      range: partial.range,
      minRange: partial.minRange,
      splashRadius: partial.splashRadius,
      targetPref: partial.targetPref,
      specialAbility: partial.specialAbility,
      projectileType: partial.projectileType,
      projectileSpeed: partial.projectileSpeed,
      attackCooldown: 0.25,
      windupTimer: 0,
      pendingTargetUid: null,
      targetUid: null,
      retargetTimer: 0,
      firstHitGuardActive: partial.specialAbility === 'first_hit_guard',
      shadowBlinkReady: partial.specialAbility === 'shadow_blink',
      chargeRunTime: 0,
      isCharged: false,
      leapCooldown: 1.0,
      isLeaping: false,
      leapStartX: partial.x,
      leapStartZ: partial.z,
      leapTargetX: partial.x,
      leapTargetZ: partial.z,
      leapProgress: 0,
      phoenixRebornUsed: Boolean(partial.phoenixRebornUsed),
      summonTimer: partial.specialAbility === 'necro_summon' ? 1.2 : partial.specialAbility === 'ember_spawner' ? 1.0 : 0,
      rampTargetUid: null,
      rampDuration: 0,
      lifetimeRemaining: partial.lifetime || 0,
      maxLifetime: partial.lifetime || 0,
      stunTimer: 0,
      freezeTimer: 0,
      slowTimer: 0,
      hasteTimer: 0,
      bardAuraTimer: 0,
      hitFlashTimer: 0,
      animState: 'idle',
      animTime: Math.random() * 2,
      attackAnimProgress: 0,
      dead: false,
      deathTimer: 0,
    };
  }

  public isTowerDown(team: Team, side: 'left' | 'right'): boolean {
    return !this.entities.some(
      (e) => !e.dead && e.isTower && e.team === team && e.towerSide === side
    );
  }

  public getExistingBuildings(): Array<{ x: number; z: number; radius: number }> {
    return this.entities
      .filter((e) => !e.dead && (e.isTower || e.isBuilding))
      .map((e) => ({ x: e.x, z: e.z, radius: e.radius }));
  }

  public canDeployCard(team: Team, cardId: string, x: number, z: number): boolean {
    if (this.phase === 'ended') return false;
    const card = CARD_MAP[cardId];
    if (!card) return false;
    const runtime = team === 'player' ? this.playerDeck : this.enemyDeck;
    if (!runtime.hand.includes(cardId)) return false;
    if (runtime.aether < card.cost - 1e-4) return false;

    const opp: Team = team === 'player' ? 'enemy' : 'player';
    return isDeploymentValid(
      team,
      card.type === 'spell',
      x,
      z,
      this.isTowerDown(opp, 'left'),
      this.isTowerDown(opp, 'right'),
      this.getExistingBuildings()
    );
  }

  public playCard(team: Team, handSlotIndex: number, rawX: number, rawZ: number): boolean {
    if (this.phase === 'ended') return false;
    const runtime = team === 'player' ? this.playerDeck : this.enemyDeck;
    const cardId = runtime.hand[handSlotIndex];
    if (!cardId) return false;
    const card = CARD_MAP[cardId];
    if (!card) return false;

    const pos = clampToArena(rawX, rawZ, 0.8);
    if (!this.canDeployCard(team, cardId, pos.x, pos.z)) {
      return false;
    }

    // Öz harca ve desteyi döndür
    runtime.aether = Math.max(0, runtime.aether - card.cost);
    runtime.cardsPlayed += 1;
    runtime.aetherSpent += card.cost;
    runtime.cardPlayCounts[cardId] = (runtime.cardPlayCounts[cardId] || 0) + 1;

    const nextCard = runtime.drawQueue.shift();
    if (nextCard) {
      runtime.hand[handSlotIndex] = nextCard;
      runtime.drawQueue.push(cardId);
    }

    if (team === 'player') {
      this.revealedPlayerCards.add(cardId);
    }

    const level =
      team === 'player'
        ? this.playerCardLevels[cardId] || 1
        : this.enemyCardLevels[cardId] || 1;

    if (card.type === 'spell') {
      this.executeSpell(team, card, level, pos.x, pos.z);
    } else {
      this.spawnCardEntities(team, card, level, pos.x, pos.z);
    }

    return true;
  }

  private spawnCardEntities(
    team: Team,
    card: CardDefinition,
    level: number,
    x: number,
    z: number
  ): void {
    const scale = levelStatScale(level);
    const count = Math.max(1, card.spawnCount);
    const facing = team === 'player' ? Math.PI : 0;

    for (let i = 0; i < count; i++) {
      let sx = x;
      let sz = z;
      if (count > 1) {
        const angle = (i / count) * Math.PI * 2 + 0.35;
        const r = (card.spawnSpread || 0.8) * (count >= 8 ? (i % 2 === 0 ? 1.0 : 0.55) : 1.0);
        const clamped = clampToArena(x + Math.cos(angle) * r, z + Math.sin(angle) * r, 0.75);
        sx = clamped.x;
        sz = clamped.z;
      }

      const ent = this.makeBaseEntity({
        cardId: card.id,
        name: card.name,
        team,
        level,
        isTower: false,
        isKingTower: false,
        towerAwake: true,
        isBuilding: card.type === 'building',
        isFlying: card.isFlying,
        x: sx,
        z: sz,
        facing,
        radius: card.radius,
        mass: card.mass,
        hp: Math.round(card.hp * scale),
        shieldHp: card.shieldHp ? Math.round(card.shieldHp * scale) : 0,
        damage: Math.round(card.damage * scale),
        attackInterval: card.attackInterval,
        baseMoveSpeed: card.moveSpeed,
        range: card.range,
        minRange: card.minRange || 0,
        splashRadius: card.splashRadius,
        targetPref: card.targetPref,
        specialAbility: card.specialAbility,
        projectileType: card.projectileType,
        projectileSpeed: card.projectileSpeed || 14,
        lifetime: card.lifetime,
      });
      this.entities.push(ent);
    }

    // Obsidyen Şövalye sahaya indiğinde Ezici İniş şok dalgası vurur!
    if (card.specialAbility === 'leap_slam') {
      const slamDmg = Math.round(card.damage * 1.25 * scale);
      this.dealAreaDamage(team, x, z, 2.3, slamDmg, 1.0, false, true, card.id);
      this.events.push({
        type: 'explosion',
        team,
        x,
        y: 0.2,
        z,
        radius: 2.3,
        color: '#f97316',
        soundId: 'deploy_heavy',
      });
    } else {
      this.events.push({
        type: 'deploy',
        team,
        x,
        y: 0.1,
        z,
        cardId: card.id,
        soundId:
          card.type === 'building'
            ? 'deploy_building'
            : card.cost >= 6
            ? 'deploy_heavy'
            : 'deploy_troop',
      });
    }
  }

  private spawnSubUnit(
    team: Team,
    tokenType: 'golemite' | 'skeleton_token' | 'ember_bug' | 'phoenix_egg' | 'time_bomb',
    parentCardId: string,
    level: number,
    x: number,
    z: number
  ): void {
    const scale = levelStatScale(level);
    const pos = clampToArena(x, z, 0.7);
    const facing = team === 'player' ? Math.PI : 0;

    if (tokenType === 'golemite') {
      this.entities.push(
        this.makeBaseEntity({
          cardId: 'golemite',
          name: 'Kaya Golemcik',
          team,
          level,
          isTower: false,
          isKingTower: false,
          towerAwake: true,
          isBuilding: false,
          isFlying: false,
          x: pos.x,
          z: pos.z,
          facing,
          radius: 0.48,
          mass: 3.8,
          hp: Math.round(720 * scale),
          shieldHp: 0,
          damage: Math.round(72 * scale),
          attackInterval: 1.8,
          baseMoveSpeed: 1.4,
          range: 1.2,
          minRange: 0,
          splashRadius: 0,
          targetPref: 'buildings',
          specialAbility: 'none',
          projectileSpeed: 0,
        })
      );
    } else if (tokenType === 'skeleton_token') {
      this.entities.push(
        this.makeBaseEntity({
          cardId: 'skeleton_token',
          name: 'Kemik Savaşçısı',
          team,
          level,
          isTower: false,
          isKingTower: false,
          towerAwake: true,
          isBuilding: false,
          isFlying: false,
          x: pos.x,
          z: pos.z,
          facing,
          radius: 0.3,
          mass: 0.7,
          hp: Math.round(82 * scale),
          shieldHp: 0,
          damage: Math.round(58 * scale),
          attackInterval: 1.0,
          baseMoveSpeed: 2.7,
          range: 1.05,
          minRange: 0,
          splashRadius: 0,
          targetPref: 'ground',
          specialAbility: 'none',
          projectileSpeed: 0,
        })
      );
    } else if (tokenType === 'ember_bug') {
      this.entities.push(
        this.makeBaseEntity({
          cardId: 'ember_bug',
          name: 'Kor Böceği',
          team,
          level,
          isTower: false,
          isKingTower: false,
          towerAwake: true,
          isBuilding: false,
          isFlying: false,
          x: pos.x,
          z: pos.z,
          facing,
          radius: 0.32,
          mass: 0.8,
          hp: Math.round(135 * scale),
          shieldHp: 0,
          damage: Math.round(120 * scale),
          attackInterval: 0.5,
          baseMoveSpeed: 3.35,
          range: 1.25,
          minRange: 0,
          splashRadius: 1.65,
          targetPref: 'air_ground',
          specialAbility: 'kamikaze_blast',
          projectileSpeed: 0,
        })
      );
    } else if (tokenType === 'phoenix_egg') {
      this.entities.push(
        this.makeBaseEntity({
          cardId: 'phoenix_egg',
          name: 'Anka Yumurtası',
          team,
          level,
          isTower: false,
          isKingTower: false,
          towerAwake: true,
          isBuilding: false,
          isFlying: false,
          isEgg: true,
          x: pos.x,
          z: pos.z,
          facing,
          radius: 0.42,
          mass: 4.0,
          hp: Math.round(230 * scale),
          shieldHp: 0,
          damage: 0,
          attackInterval: 99,
          baseMoveSpeed: 0,
          range: 0,
          minRange: 0,
          splashRadius: 0,
          targetPref: 'ground',
          specialAbility: 'none',
          projectileSpeed: 0,
          lifetime: 3.5,
        })
      );
    } else if (tokenType === 'time_bomb') {
      this.entities.push(
        this.makeBaseEntity({
          cardId: 'time_bomb',
          name: 'Saatli Bomba',
          team,
          level,
          isTower: false,
          isKingTower: false,
          towerAwake: true,
          isBuilding: false,
          isFlying: false,
          isBomb: true,
          x: pos.x,
          z: pos.z,
          facing,
          radius: 0.4,
          mass: 10,
          hp: 9999,
          shieldHp: 0,
          damage: Math.round(240 * scale),
          attackInterval: 99,
          baseMoveSpeed: 0,
          range: 0,
          minRange: 0,
          splashRadius: 2.3,
          targetPref: 'air_ground',
          specialAbility: 'none',
          projectileSpeed: 0,
          lifetime: 1.8,
        })
      );
    }
    void parentCardId;
  }

  private executeSpell(
    team: Team,
    card: CardDefinition,
    level: number,
    x: number,
    z: number
  ): void {
    const scale = levelStatScale(level);
    const dmg = Math.round(card.damage * scale);
    const radius = card.spellRadius || 2.5;
    const towerRatio = card.crownTowerDamageRatio ?? 0.35;

    if (card.specialAbility === 'spell_meteor') {
      // Gökyüzünden hızla inen alevli göktaşı mermisi!
      const startZ = team === 'player' ? z + 4.5 : z - 4.5;
      this.projectiles.push({
        uid: this.nextUid++,
        team,
        sourceUid: 0,
        sourceCardId: card.id,
        type: 'meteor',
        x,
        y: 12.5,
        z: startZ,
        startX: x,
        startY: 12.5,
        startZ,
        targetX: x,
        targetY: 0.2,
        targetZ: z,
        targetUid: null,
        speed: 22,
        arcHeight: 0,
        progress: 0,
        totalDist: Math.hypot(12.3, 4.5),
        damage: dmg,
        crownTowerDamageRatio: towerRatio,
        splashRadius: radius,
        appliesSlow: false,
        appliesHealPulse: false,
        isRollingBoulder: false,
        dirX: 0,
        dirZ: 0,
        traveledDist: 0,
        maxTravelDist: 0,
        hitSet: new Set(),
        done: false,
      });
      this.events.push({
        type: 'spell_cast',
        team,
        x,
        y: 0.2,
        z,
        radius,
        cardId: card.id,
        soundId: 'spell_meteor',
      });
    } else if (card.specialAbility === 'spell_zap') {
      this.dealAreaDamage(team, x, z, radius, dmg, towerRatio, true, false, card.id, 0.85, 0);
      this.events.push({
        type: 'spell_cast',
        team,
        x,
        y: 0.2,
        z,
        radius,
        cardId: card.id,
        soundId: 'spell_zap',
      });
    } else if (card.specialAbility === 'spell_haste_dome') {
      this.zones.push({
        uid: this.nextUid++,
        team,
        type: 'haste_dome',
        x,
        z,
        radius,
        remaining: card.spellDuration || 6.5,
        duration: card.spellDuration || 6.5,
        healTickTimer: 0.5,
      });
      this.events.push({
        type: 'spell_cast',
        team,
        x,
        y: 0.1,
        z,
        radius,
        cardId: card.id,
        soundId: 'spell_haste',
      });
    } else if (card.specialAbility === 'spell_freeze') {
      const dur = card.spellDuration || 3.8;
      this.dealAreaDamage(team, x, z, radius, dmg, towerRatio, true, false, card.id, 0, dur);
      this.zones.push({
        uid: this.nextUid++,
        team,
        type: 'freeze_zone',
        x,
        z,
        radius,
        remaining: dur,
        duration: dur,
        healTickTimer: 99,
      });
      this.events.push({
        type: 'spell_cast',
        team,
        x,
        y: 0.1,
        z,
        radius,
        cardId: card.id,
        soundId: 'spell_freeze',
      });
    }
  }

  public step(rawDt: number): BattleEvent[] {
    this.events = [];
    if (this.phase === 'ended') return this.events;

    const dt = Math.min(0.05, Math.max(0.001, rawDt));
    this.totalElapsed += dt;

    // 1. Zamanlayıcı & Faz Geçişleri & Öz Üretimi
    this.updateClockAndAether(dt);
    if ((this.phase as MatchPhase) === 'ended') return this.events;

    // 2. Aktif Alan Büyüleri (Zaman ve Öfke Mührü)
    this.updateZones(dt);

    // 3. Ozan & Şifacı Haleleri
    this.updateSupportAuras(dt);

    // 4. Birlik / Bina / Kule Davranışları
    for (const ent of this.entities) {
      this.updateEntity(ent, dt);
    }

    // 5. Çarpışma ve İç İçe Geçmeyi Önleme (Separation & Obstacle Avoidance)
    this.resolveCollisions();

    // 6. Mermiler (Ok, Ateş Topu, Gülle, Yuvarlanan Kaya, Göktaşı)
    this.updateProjectiles(dt);

    // 7. Süresi biten ölü varlıkları temizle
    this.entities = this.entities.filter((e) => !(e.dead && e.deathTimer >= 0.7));

    return this.events;
  }

  private updateClockAndAether(dt: number): void {
    // Öz üretim hızı: Normal = 1/2.35 sn, Son 60sn ve Uzatma = 2x, Uzatma son 30sn = 3x!
    let mult = 1.0;
    if (this.phase === 'double_aether') {
      mult = 2.0;
    } else if (this.phase === 'overtime') {
      mult = this.timeRemaining <= 30 ? 3.0 : 2.0;
    }

    const baseRegen = 1.0 / 2.35;
    this.playerDeck.aether = Math.min(10, this.playerDeck.aether + baseRegen * mult * dt);
    this.enemyDeck.aether = Math.min(10, this.enemyDeck.aether + baseRegen * mult * dt);

    this.timeRemaining -= dt;

    if (this.phase === 'normal' && this.timeRemaining <= 60) {
      this.phase = 'double_aether';
      this.events.push({
        type: 'phase_change',
        x: 0,
        y: 0,
        z: 0,
        text: '2x ÖZ AKIŞI BAŞLADI!',
        soundId: 'phase_up',
      });
    }

    if (this.timeRemaining <= 0) {
      if (this.phase === 'normal' || this.phase === 'double_aether') {
        if (this.playerCrowns !== this.enemyCrowns) {
          this.finishMatch(
            this.playerCrowns > this.enemyCrowns ? 'player' : 'enemy',
            'Süre tamamlandı — Kule üstünlüğü!'
          );
        } else {
          // Beraberlik durumunda UZATMA (Ani Ölüm)!
          this.phase = 'overtime';
          this.timeRemaining = OVERTIME_DURATION;
          this.events.push({
            type: 'phase_change',
            x: 0,
            y: 0,
            z: 0,
            text: 'UZATMA: ANİ ÖLÜM! İLK KULEYİ YIKAN KAZANIR!',
            soundId: 'phase_up',
          });
        }
      } else if (this.phase === 'overtime') {
        // Uzatma sonunda hâlâ eşitlik varsa Adil Tiebreaker: En düşük canlı kulesi kimin daha sağlıksızsa o kaybeder!
        this.evaluateFairTiebreaker();
      }
    }
  }

  private evaluateFairTiebreaker(): void {
    const playerTowers = this.entities.filter((e) => !e.dead && e.isTower && e.team === 'player');
    const enemyTowers = this.entities.filter((e) => !e.dead && e.isTower && e.team === 'enemy');

    const minPlayerHp = playerTowers.length > 0 ? Math.min(...playerTowers.map((t) => t.hp)) : 0;
    const minEnemyHp = enemyTowers.length > 0 ? Math.min(...enemyTowers.map((t) => t.hp)) : 0;

    if (minPlayerHp > minEnemyHp) {
      this.finishMatch('player', `Eşitlik Bozucu: Kule sağlığı üstünlüğü (${Math.ceil(minPlayerHp)} - ${Math.ceil(minEnemyHp)})`);
    } else if (minEnemyHp > minPlayerHp) {
      this.finishMatch('enemy', `Eşitlik Bozucu: Rakip kule sağlığı üstünlüğü (${Math.ceil(minEnemyHp)} - ${Math.ceil(minPlayerHp)})`);
    } else {
      const totalP = playerTowers.reduce((s, t) => s + t.hp, 0);
      const totalE = enemyTowers.reduce((s, t) => s + t.hp, 0);
      if (totalP > totalE) {
        this.finishMatch('player', 'Eşitlik Bozucu: Toplam kule sağlığı üstünlüğü!');
      } else if (totalE > totalP) {
        this.finishMatch('enemy', 'Eşitlik Bozucu: Rakip toplam kule sağlığı üstünlüğü!');
      } else {
        this.finishMatch('draw', 'Mutlak Beraberlik!');
      }
    }
  }

  private finishMatch(winner: Team | 'draw', reason: string): void {
    if (this.phase === 'ended') return;
    this.phase = 'ended';
    this.winner = winner;
    this.winReason = reason;
    this.events.push({
      type: 'match_end',
      x: 0,
      y: 0,
      z: 0,
      text: reason,
      soundId: winner === 'player' ? 'victory' : 'defeat',
    });
  }

  private updateZones(dt: number): void {
    for (let i = this.zones.length - 1; i >= 0; i--) {
      const z = this.zones[i];
      z.remaining -= dt;
      if (z.remaining <= 0) {
        this.zones.splice(i, 1);
        continue;
      }

      if (z.type === 'haste_dome') {
        z.healTickTimer -= dt;
        const doHeal = z.healTickTimer <= 0;
        if (doHeal) z.healTickTimer = 0.75;

        for (const e of this.entities) {
          if (e.dead || e.team !== z.team || e.isBomb) continue;
          if (dist2D(e.x, e.z, z.x, z.z) <= z.radius + e.radius) {
            e.hasteTimer = Math.max(e.hasteTimer, 0.25);
            if (doHeal && !e.isTower && !e.isBuilding && e.hp < e.maxHp) {
              e.hp = Math.min(e.maxHp, e.hp + 34);
            }
          }
        }
      }
    }
  }

  private updateSupportAuras(dt: number): void {
    this.healAuraTick -= dt;
    const triggerPassiveHeal = this.healAuraTick <= 0;
    if (triggerPassiveHeal) this.healAuraTick = 1.1;

    for (const src of this.entities) {
      if (src.dead || src.freezeTimer > 0) continue;

      if (src.specialAbility === 'bard_haste_aura') {
        for (const ally of this.entities) {
          if (ally.dead || ally.team !== src.team || ally.isTower || ally.isBuilding) continue;
          if (dist2D(src.x, src.z, ally.x, ally.z) <= 3.8) {
            ally.bardAuraTimer = Math.max(ally.bardAuraTimer, 0.3);
          }
        }
      } else if (src.specialAbility === 'holy_heal_aura' && triggerPassiveHeal) {
        let healedAny = false;
        for (const ally of this.entities) {
          if (ally.dead || ally.team !== src.team || ally.isTower || ally.isBuilding) continue;
          if (ally.hp < ally.maxHp && dist2D(src.x, src.z, ally.x, ally.z) <= 3.4) {
            ally.hp = Math.min(ally.maxHp, ally.hp + Math.round(46 * levelStatScale(src.level)));
            healedAny = true;
          }
        }
        if (healedAny) {
          this.events.push({
            type: 'heal_pulse',
            team: src.team,
            x: src.x,
            y: 0.2,
            z: src.z,
            radius: 2.2,
            soundId: 'heal_chime',
          });
        }
      }
    }
  }

  private updateEntity(ent: ActiveEntity, dt: number): void {
    if (ent.dead) {
      ent.deathTimer += dt;
      return;
    }

    ent.animTime += dt;
    if (ent.hitFlashTimer > 0) ent.hitFlashTimer = Math.max(0, ent.hitFlashTimer - dt);
    if (ent.hasteTimer > 0) ent.hasteTimer = Math.max(0, ent.hasteTimer - dt);
    if (ent.bardAuraTimer > 0) ent.bardAuraTimer = Math.max(0, ent.bardAuraTimer - dt);
    if (ent.slowTimer > 0) ent.slowTimer = Math.max(0, ent.slowTimer - dt);
    if (ent.leapCooldown > 0) ent.leapCooldown = Math.max(0, ent.leapCooldown - dt);

    // Saatli Bomba (Fırtına Zeplini) geri sayımı
    if (ent.isBomb) {
      ent.lifetimeRemaining -= dt;
      if (ent.lifetimeRemaining <= 0) {
        ent.dead = true;
        ent.deathTimer = 0.7;
        this.dealAreaDamage(ent.team, ent.x, ent.z, ent.splashRadius, ent.damage, 1.0, true, true, 'storm_zeppelin');
        this.events.push({
          type: 'explosion',
          team: ent.team,
          x: ent.x,
          y: 0.4,
          z: ent.z,
          radius: ent.splashRadius,
          color: '#ef4444',
          soundId: 'fire_blast',
        });
      }
      return;
    }

    // Anka Yumurtası çatlama sayacı!
    if (ent.isEgg) {
      ent.lifetimeRemaining -= dt;
      if (ent.lifetimeRemaining <= 0) {
        ent.dead = true;
        ent.deathTimer = 0.7;
        const phoenixDef = CARD_MAP['solar_phoenix'];
        if (phoenixDef) {
          const scale = levelStatScale(ent.level);
          const reborn = this.makeBaseEntity({
            cardId: 'solar_phoenix',
            name: 'Anka Kuşu',
            team: ent.team,
            level: ent.level,
            isTower: false,
            isKingTower: false,
            towerAwake: true,
            isBuilding: false,
            isFlying: true,
            x: ent.x,
            z: ent.z,
            facing: ent.team === 'player' ? Math.PI : 0,
            radius: phoenixDef.radius,
            mass: phoenixDef.mass,
            hp: Math.round(phoenixDef.hp * scale * 0.65),
            shieldHp: 0,
            damage: Math.round(phoenixDef.damage * scale),
            attackInterval: phoenixDef.attackInterval,
            baseMoveSpeed: phoenixDef.moveSpeed,
            range: phoenixDef.range,
            minRange: 0,
            splashRadius: 0,
            targetPref: phoenixDef.targetPref,
            specialAbility: 'phoenix_rebirth',
            projectileSpeed: 0,
            phoenixRebornUsed: true,
          });
          reborn.maxHp = Math.round(phoenixDef.hp * scale);
          this.entities.push(reborn);
          this.events.push({
            type: 'floating_text',
            team: ent.team,
            x: ent.x,
            y: 1.5,
            z: ent.z,
            text: 'KÜLLERİNDEN DOĞDU!',
            color: '#facc15',
            soundId: 'fire_blast',
          });
        }
      }
      return;
    }

    // Savunma Binalarının Yaşam Süresi Aşınması
    if (ent.isBuilding && !ent.isTower && ent.maxLifetime > 0) {
      ent.lifetimeRemaining -= dt;
      const decayPerSec = ent.maxHp / ent.maxLifetime;
      ent.hp -= decayPerSec * dt;
      if (ent.hp <= 0 || ent.lifetimeRemaining <= 0) {
        this.killEntity(ent, null);
        return;
      }
    }

    // Donma veya Sersemleme kontrolü
    if (ent.freezeTimer > 0) {
      ent.freezeTimer = Math.max(0, ent.freezeTimer - dt);
      ent.animState = 'stunned';
      ent.isCharged = false;
      ent.chargeRunTime = 0;
      ent.rampDuration = 0;
      ent.windupTimer = 0;
      return;
    }
    if (ent.stunTimer > 0) {
      ent.stunTimer = Math.max(0, ent.stunTimer - dt);
      ent.animState = 'stunned';
      ent.isCharged = false;
      ent.chargeRunTime = 0;
      ent.rampDuration = 0;
      ent.rampTargetUid = null;
      ent.windupTimer = 0;
      ent.targetUid = null;
      return;
    }

    // Uyuyan Ana Üs saldırmaz
    if (ent.isKingTower && !ent.towerAwake) {
      ent.animState = 'idle';
      return;
    }

    // Hız çarpanları (Kan Öfkesi, Zaman/Öfke Mührü, Savaş Ozanı, Ayaz Yavaşlatması)
    let moveMult = 1.0;
    let atkSpeedMult = 1.0;

    if (ent.specialAbility === 'blood_rage' && ent.hp <= ent.maxHp * 0.5) {
      moveMult *= 1.3;
      atkSpeedMult *= 1.65;
    }
    if (ent.hasteTimer > 0) {
      moveMult *= 1.35;
      atkSpeedMult *= 1.35;
    } else if (ent.bardAuraTimer > 0) {
      moveMult *= 1.28;
      atkSpeedMult *= 1.28;
    }
    if (ent.slowTimer > 0) {
      moveMult *= 0.65;
      atkSpeedMult *= 0.65;
    }

    // Çağırma Yetenekleri (Ruh Çağıran & Mekanik Kovan)
    if (ent.specialAbility === 'necro_summon') {
      ent.summonTimer -= dt;
      if (ent.summonTimer <= 0) {
        ent.summonTimer = 5.5;
        const dirZ = ent.team === 'player' ? -0.9 : 0.9;
        for (const ox of [-0.75, 0, 0.75]) {
          this.spawnSubUnit(ent.team, 'skeleton_token', ent.cardId, ent.level, ent.x + ox, ent.z + dirZ);
        }
        this.events.push({
          type: 'deploy',
          team: ent.team,
          x: ent.x,
          y: 0.2,
          z: ent.z,
          soundId: 'deploy_troop',
        });
      }
    } else if (ent.specialAbility === 'ember_spawner') {
      ent.summonTimer -= dt;
      if (ent.summonTimer <= 0) {
        ent.summonTimer = 6.5;
        const dirZ = ent.team === 'player' ? -1.05 : 1.05;
        for (const ox of [-0.45, 0.45]) {
          this.spawnSubUnit(ent.team, 'ember_bug', ent.cardId, ent.level, ent.x + ox, ent.z + dirZ);
        }
      }
      return; // Mekanik Kovan doğrudan ateş etmez, yalnızca üretim yapar
    }

    // Obsidyen Şövalye Sıçrama Hareketi Devam Ediyorsa
    if (ent.isLeaping) {
      ent.leapProgress += dt * 2.1;
      ent.animState = 'leap';
      if (ent.leapProgress >= 1) {
        ent.isLeaping = false;
        ent.x = ent.leapTargetX;
        ent.z = ent.leapTargetZ;
        const slamDmg = Math.round(ent.damage * 1.85);
        this.dealAreaDamage(ent.team, ent.x, ent.z, 2.2, slamDmg, 1.0, false, true, ent.cardId);
        this.events.push({
          type: 'explosion',
          team: ent.team,
          x: ent.x,
          y: 0.2,
          z: ent.z,
          radius: 2.2,
          color: '#ef4444',
          soundId: 'heavy_slam',
        });
      } else {
        ent.x = ent.leapStartX + (ent.leapTargetX - ent.leapStartX) * ent.leapProgress;
        ent.z = ent.leapStartZ + (ent.leapTargetZ - ent.leapStartZ) * ent.leapProgress;
      }
      return;
    }

    // Saldırı bekleme sayacı
    if (ent.attackCooldown > 0) {
      ent.attackCooldown = Math.max(0, ent.attackCooldown - dt * atkSpeedMult);
    }

    // Devam eden saldırı vuruş kurma (windup) animasyonu varsa
    if (ent.windupTimer > 0) {
      const totalWindup = Math.min(0.36, ent.attackInterval * 0.42);
      ent.windupTimer -= dt * atkSpeedMult;
      ent.animState = 'attack';
      ent.attackAnimProgress = clamp(1 - ent.windupTimer / Math.max(0.05, totalWindup), 0, 1);

      if (ent.windupTimer <= 0) {
        const target = this.findEntityByUid(ent.pendingTargetUid);
        if (target && !target.dead) {
          this.performAttackImpact(ent, target);
        }
        ent.pendingTargetUid = null;
        ent.attackAnimProgress = 0;
      }
      return;
    }

    // Hedef Seçimi ve Dinamik Yeniden Hedefleme
    ent.retargetTimer -= dt;
    let target = this.findEntityByUid(ent.targetUid);
    if (!target || target.dead || !this.isValidTargetFor(ent, target)) {
      target = this.acquireBestTarget(ent);
      ent.targetUid = target ? target.uid : null;
      ent.retargetTimer = 0.25;
    } else if (ent.retargetTimer <= 0) {
      ent.retargetTimer = 0.25;
      const d = dist2D(ent.x, ent.z, target.x, target.z) - target.radius;
      // Henüz menzile girmeden yürürken daha yakına düşman çıktıysa ona dön!
      if (d > ent.range + 0.25 || d < ent.minRange) {
        const better = this.acquireBestTarget(ent);
        if (better) {
          target = better;
          ent.targetUid = better.uid;
        }
      }
    }

    if (!target) {
      ent.animState = 'idle';
      return;
    }

    const centerDist = dist2D(ent.x, ent.z, target.x, target.z);
    const edgeDist = Math.max(0, centerDist - target.radius - ent.radius * 0.35);

    // Gölge Suikastçı: Gölge Sıçraması!
    if (
      ent.specialAbility === 'shadow_blink' &&
      ent.shadowBlinkReady &&
      edgeDist <= 4.1 &&
      edgeDist >= 1.35
    ) {
      ent.shadowBlinkReady = false;
      const angleToTarget = Math.atan2(target.x - ent.x, target.z - ent.z);
      const blinkPos = clampToArena(
        target.x - Math.sin(angleToTarget) * (target.radius + 0.55),
        target.z - Math.cos(angleToTarget) * (target.radius + 0.55),
        0.75
      );
      if (!isInRiverHazard(blinkPos.x, blinkPos.z)) {
        ent.x = blinkPos.x;
        ent.z = blinkPos.z;
      }
      ent.facing = angleToTarget;
      this.applyDirectDamage(ent, target, Math.round(ent.damage * 2.2), ent.cardId);
      ent.attackCooldown = ent.attackInterval;
      this.events.push({
        type: 'floating_text',
        team: ent.team,
        x: target.x,
        y: 1.4,
        z: target.z,
        text: 'GÖLGE KRİTİK!',
        color: '#e879f9',
        soundId: 'sword_hit',
      });
      return;
    }

    // Obsidyen Şövalye: Uzaktaki Kara Hedefine Sıçrama!
    if (
      ent.specialAbility === 'leap_slam' &&
      ent.leapCooldown <= 0 &&
      !target.isFlying &&
      edgeDist >= 2.8 &&
      edgeDist <= 5.0
    ) {
      const landPos = clampToArena(target.x, target.z, 0.85);
      if (!isInRiverHazard(landPos.x, landPos.z)) {
        ent.isLeaping = true;
        ent.leapCooldown = 5.5;
        ent.leapStartX = ent.x;
        ent.leapStartZ = ent.z;
        ent.leapTargetX = landPos.x;
        ent.leapTargetZ = landPos.z;
        ent.leapProgress = 0;
        ent.facing = Math.atan2(landPos.x - ent.x, landPos.z - ent.z);
        return;
      }
    }

    // Menzil içindeyse saldır!
    if (edgeDist <= ent.range && centerDist >= ent.minRange) {
      ent.facing = Math.atan2(target.x - ent.x, target.z - ent.z);
      ent.chargeRunTime = 0;

      if (ent.attackCooldown <= 0) {
        if (ent.specialAbility === 'kamikaze_blast') {
          // Kor Böceği intihar patlaması!
          this.dealAreaDamage(ent.team, ent.x, ent.z, ent.splashRadius, ent.damage, 1.0, true, false, 'ember_hive');
          this.events.push({
            type: 'explosion',
            team: ent.team,
            x: ent.x,
            y: 0.3,
            z: ent.z,
            radius: ent.splashRadius,
            color: '#fb923c',
            soundId: 'fire_blast',
          });
          ent.dead = true;
          ent.deathTimer = 0.7;
          return;
        }

        if (ent.specialAbility === 'ramp_laser') {
          // Güneş Dikilitaşı anında ışın hasarı verir ve süreyi katlar
          if (ent.rampTargetUid === target.uid) {
            ent.rampDuration += ent.attackInterval;
          } else {
            ent.rampTargetUid = target.uid;
            ent.rampDuration = 0;
          }
          const rampMult = Math.min(4.8, 1.0 + ent.rampDuration * 1.15);
          this.applyDirectDamage(ent, target, Math.round(ent.damage * rampMult), ent.cardId);
          ent.attackCooldown = ent.attackInterval;
          this.events.push({
            type: 'attack',
            team: ent.team,
            x: ent.x,
            y: 2.2,
            z: ent.z,
            soundId: 'laser_tick',
          });
          return;
        }

        const windup = Math.min(0.36, ent.attackInterval * 0.42);
        ent.windupTimer = windup;
        ent.pendingTargetUid = target.uid;
        ent.attackCooldown = ent.attackInterval;
        ent.animState = 'attack';
        ent.attackAnimProgress = 0;
      } else {
        ent.animState = 'idle';
      }
      return;
    }

    // Bina veya kule hareket edemez
    if (ent.isBuilding || ent.isTower || ent.baseMoveSpeed <= 0) {
      ent.animState = 'idle';
      ent.rampDuration = 0;
      ent.rampTargetUid = null;
      return;
    }

    // Yol Bulma (Köprü ve Nehir Geçişi!)
    const nav = computeNavigationTarget(ent.isFlying, ent.x, ent.z, target.x, target.z);
    const dx = nav.x - ent.x;
    const dz = nav.z - ent.z;
    const navDist = Math.hypot(dx, dz);

    if (navDist > 0.02) {
      // Mızraklı Süvari Dörtnala Hücum Sayacı
      if (ent.specialAbility === 'lance_charge') {
        ent.chargeRunTime += dt;
        if (ent.chargeRunTime >= 2.0 && !ent.isCharged) {
          ent.isCharged = true;
          this.events.push({
            type: 'floating_text',
            team: ent.team,
            x: ent.x,
            y: 1.4,
            z: ent.z,
            text: 'HÜCUM!',
            color: '#facc15',
          });
        }
      }

      const chargeMult = ent.isCharged ? 1.6 : 1.0;
      const spd = ent.baseMoveSpeed * moveMult * chargeMult;
      const nx = dx / navDist;
      const nz = dz / navDist;

      ent.x += nx * spd * dt;
      ent.z += nz * spd * dt;
      ent.facing = Math.atan2(nx, nz);
      ent.animState = 'walk';
    } else {
      ent.animState = 'idle';
    }
  }

  private performAttackImpact(attacker: ActiveEntity, target: ActiveEntity): void {
    // Yakın dövüş mü yoksa mermi mi?
    if (!attacker.projectileType && !attacker.isTower) {
      if (attacker.specialAbility === 'whirlwind_360') {
        // Kasırga Baltacısı: 360 derece etrafındaki tüm kara hedeflerine vurur!
        this.dealAreaDamage(
          attacker.team,
          attacker.x,
          attacker.z,
          attacker.splashRadius,
          attacker.damage,
          1.0,
          false,
          false,
          attacker.cardId
        );
        this.events.push({
          type: 'explosion',
          team: attacker.team,
          x: attacker.x,
          y: 0.5,
          z: attacker.z,
          radius: attacker.splashRadius,
          color: '#fb923c',
          soundId: 'sword_hit',
        });
        return;
      }

      let dmg = attacker.damage;
      if (attacker.isCharged) {
        dmg = Math.round(dmg * 2.0);
        attacker.isCharged = false;
        attacker.chargeRunTime = 0;
        // Hafif geri savurma
        if (!target.isBuilding && !target.isTower) {
          const ang = Math.atan2(target.x - attacker.x, target.z - attacker.z);
          this.pushEntitySafely(target, Math.sin(ang) * 0.85, Math.cos(ang) * 0.85);
        }
        this.events.push({
          type: 'floating_text',
          team: attacker.team,
          x: target.x,
          y: 1.4,
          z: target.z,
          text: '2x KARGI!',
          color: '#facc15',
          soundId: 'heavy_slam',
        });
      }

      if (attacker.splashRadius > 0) {
        this.dealAreaDamage(
          attacker.team,
          target.x,
          target.z,
          attacker.splashRadius,
          dmg,
          1.0,
          attacker.targetPref !== 'ground',
          false,
          attacker.cardId
        );
      } else {
        this.applyDirectDamage(attacker, target, dmg, attacker.cardId);
      }

      this.events.push({
        type: 'attack',
        team: attacker.team,
        x: target.x,
        y: 0.6,
        z: target.z,
        soundId: attacker.mass >= 6 ? 'heavy_slam' : 'sword_hit',
      });
      return;
    }

    // Uzak Mesafeli Mermi Ateşleme!
    const pType = attacker.isTower
      ? attacker.isKingTower
        ? 'king_bolt'
        : 'tower_bolt'
      : attacker.projectileType!;

    // Arkan Topçusu Geri Tepme Mekaniği!
    if (attacker.specialAbility === 'cannon_recoil') {
      const ang = Math.atan2(target.x - attacker.x, target.z - attacker.z);
      this.pushEntitySafely(attacker, -Math.sin(ang) * 0.85, -Math.cos(ang) * 0.85);
    }

    const startY = attacker.isTower ? 3.2 : attacker.isFlying ? 1.85 : 1.05;
    const targetY = target.isFlying ? 1.8 : 0.75;
    const dist = Math.max(0.4, dist2D(attacker.x, attacker.z, target.x, target.z));

    const isBoulder = attacker.specialAbility === 'rolling_boulder';
    const ang = Math.atan2(target.x - attacker.x, target.z - attacker.z);

    this.projectiles.push({
      uid: this.nextUid++,
      team: attacker.team,
      sourceUid: attacker.uid,
      sourceCardId: attacker.cardId,
      type: pType,
      x: attacker.x,
      y: isBoulder ? 0.45 : startY,
      z: attacker.z,
      startX: attacker.x,
      startY: isBoulder ? 0.45 : startY,
      startZ: attacker.z,
      targetX: target.x,
      targetY,
      targetZ: target.z,
      targetUid: pType === 'mortar' || pType === 'bomb' || isBoulder ? null : target.uid,
      speed: attacker.projectileSpeed || 15,
      arcHeight: pType === 'mortar' ? 4.4 : pType === 'fireball' || pType === 'cannon' ? 1.1 : 0.25,
      progress: 0,
      totalDist: dist,
      damage: attacker.damage,
      crownTowerDamageRatio: 1.0,
      splashRadius: attacker.splashRadius,
      appliesSlow: attacker.specialAbility === 'frost_slow',
      appliesHealPulse: attacker.specialAbility === 'holy_heal_aura',
      isRollingBoulder: isBoulder,
      dirX: Math.sin(ang),
      dirZ: Math.cos(ang),
      traveledDist: 0,
      maxTravelDist: 6.5,
      hitSet: new Set(),
      done: false,
    });

    const soundMap: Record<string, string> = {
      arrow: 'bow_shoot',
      bullet: 'gun_shoot',
      cannon: 'gun_shoot',
      mortar: 'gun_shoot',
      frost: 'frost_cast',
      fireball: 'fire_blast',
      emerald_fire: 'fire_blast',
      boulder: 'heavy_slam',
      tower_bolt: 'tower_shoot',
      king_bolt: 'gun_shoot',
    };
    this.events.push({
      type: 'attack',
      team: attacker.team,
      x: attacker.x,
      y: startY,
      z: attacker.z,
      soundId: soundMap[pType] || 'bow_shoot',
    });
  }

  private updateProjectiles(dt: number): void {
    for (const p of this.projectiles) {
      if (p.done) continue;

      // Yuvarlanan Kaya (Kaya Atıcı Trol) doğrusal delici hareket
      if (p.isRollingBoulder) {
        const stepDist = p.speed * dt;
        p.x += p.dirX * stepDist;
        p.z += p.dirZ * stepDist;
        p.traveledDist += stepDist;

        for (const e of this.entities) {
          if (e.dead || e.team === p.team || e.isFlying || e.isBomb) continue;
          if (p.hitSet.has(e.uid)) continue;
          if (dist2D(p.x, p.z, e.x, e.z) <= 0.65 + e.radius) {
            p.hitSet.add(e.uid);
            this.applyDirectDamage(null, e, p.damage, p.sourceCardId, p.team);
            if (!e.isBuilding && !e.isTower) {
              this.pushEntitySafely(e, p.dirX * 1.05, p.dirZ * 1.05);
            }
          }
        }

        if (
          p.traveledDist >= p.maxTravelDist ||
          Math.abs(p.x) >= ARENA_HALF_WIDTH - 0.5 ||
          Math.abs(p.z) >= ARENA_HALF_LENGTH - 0.5
        ) {
          p.done = true;
        }
        continue;
      }

      // Güdümlü mermilerde hedef yaşıyorsa hedef konumunu takip et
      if (p.targetUid !== null) {
        const t = this.findEntityByUid(p.targetUid);
        if (t && !t.dead) {
          p.targetX = t.x;
          p.targetZ = t.z;
          p.targetY = t.isFlying ? 1.8 : 0.75;
        }
      }

      p.progress += (p.speed * dt) / Math.max(0.35, p.totalDist);
      if (p.progress >= 1) {
        p.done = true;
        this.onProjectileImpact(p);
      } else {
        p.x = p.startX + (p.targetX - p.startX) * p.progress;
        p.z = p.startZ + (p.targetZ - p.startZ) * p.progress;
        const linearY = p.startY + (p.targetY - p.startY) * p.progress;
        const arc = Math.sin(p.progress * Math.PI) * p.arcHeight;
        p.y = linearY + arc;
      }
    }

    this.projectiles = this.projectiles.filter((p) => !p.done);
  }

  private onProjectileImpact(p: ActiveProjectile): void {
    const canHitAir =
      p.type !== 'mortar' && p.type !== 'cannon' && p.type !== 'bomb' && p.type !== 'boulder';

    if (p.splashRadius > 0) {
      this.dealAreaDamage(
        p.team,
        p.targetX,
        p.targetZ,
        p.splashRadius,
        p.damage,
        p.crownTowerDamageRatio,
        canHitAir,
        p.type === 'meteor',
        p.sourceCardId,
        0,
        0,
        p.appliesSlow ? 2.2 : 0
      );

      if (p.type === 'meteor' || p.type === 'fireball' || p.type === 'mortar' || p.type === 'bomb') {
        this.events.push({
          type: 'explosion',
          team: p.team,
          x: p.targetX,
          y: 0.4,
          z: p.targetZ,
          radius: p.splashRadius,
          color: p.type === 'meteor' ? '#f97316' : '#fb923c',
          soundId: 'fire_blast',
        });
      }
    } else if (p.targetUid !== null) {
      const target = this.findEntityByUid(p.targetUid);
      if (target && !target.dead) {
        this.applyDirectDamage(null, target, p.damage, p.sourceCardId, p.team);
        if (p.appliesSlow) {
          target.slowTimer = Math.max(target.slowTimer, 2.2);
        }
      }
    }

    // Işık Rahibesi mermisi düştüğü yerdeki dostları da iyileştirir!
    if (p.appliesHealPulse) {
      for (const ally of this.entities) {
        if (ally.dead || ally.team !== p.team || ally.isTower || ally.isBuilding) continue;
        if (ally.hp < ally.maxHp && dist2D(p.targetX, p.targetZ, ally.x, ally.z) <= 2.4) {
          ally.hp = Math.min(ally.maxHp, ally.hp + Math.round(p.damage * 0.65));
        }
      }
      this.events.push({
        type: 'heal_pulse',
        team: p.team,
        x: p.targetX,
        y: 0.2,
        z: p.targetZ,
        radius: 2.0,
      });
    }
  }

  private dealAreaDamage(
    attackerTeam: Team,
    cx: number,
    cz: number,
    radius: number,
    baseDamage: number,
    crownTowerRatio: number,
    canHitAir: boolean,
    knockback: boolean,
    sourceCardId: string,
    stunDuration = 0,
    freezeDuration = 0,
    slowDuration = 0
  ): void {
    for (const e of this.entities) {
      if (e.dead || e.team === attackerTeam || e.isBomb) continue;
      if (!canHitAir && e.isFlying) continue;
      const d = dist2D(cx, cz, e.x, e.z);
      if (d <= radius + e.radius * 0.75) {
        const dmg = e.isTower ? Math.round(baseDamage * crownTowerRatio) : baseDamage;
        if (dmg > 0) {
          this.applyDirectDamage(null, e, dmg, sourceCardId, attackerTeam);
        }
        if (stunDuration > 0) {
          e.stunTimer = Math.max(e.stunTimer, stunDuration);
        }
        if (freezeDuration > 0) {
          e.freezeTimer = Math.max(e.freezeTimer, freezeDuration);
        }
        if (slowDuration > 0) {
          e.slowTimer = Math.max(e.slowTimer, slowDuration);
        }
        if (knockback && !e.isBuilding && !e.isTower && e.mass < 7.5) {
          const ang = Math.atan2(e.x - cx, e.z - cz);
          this.pushEntitySafely(e, Math.sin(ang) * 1.1, Math.cos(ang) * 1.1);
        }
      }
    }
  }

  private applyDirectDamage(
    attacker: ActiveEntity | null,
    target: ActiveEntity,
    rawAmount: number,
    sourceCardId: string,
    overrideTeam?: Team
  ): void {
    if (target.dead || rawAmount <= 0) return;
    const atkTeam = attacker ? attacker.team : overrideTeam || (target.team === 'player' ? 'enemy' : 'player');
    const atkDeck = atkTeam === 'player' ? this.playerDeck : this.enemyDeck;

    let amount = rawAmount;

    // Demir Muhafız Çelik Siper: İlk darbeyi %40 azaltır!
    if (target.firstHitGuardActive) {
      target.firstHitGuardActive = false;
      amount = Math.round(amount * 0.6);
      this.events.push({
        type: 'floating_text',
        team: target.team,
        x: target.x,
        y: 1.3,
        z: target.z,
        text: 'SİPER!',
        color: '#93c5fd',
      });
    }

    target.hitFlashTimer = 0.12;

    // Ana Üs hasar aldığı an uyanır!
    if (target.isKingTower && !target.towerAwake) {
      target.towerAwake = true;
      this.events.push({
        type: 'tower_awake',
        team: target.team,
        x: target.x,
        y: 2.5,
        z: target.z,
        text: 'ANA ÜS AKTİF!',
        soundId: 'tower_awake',
      });
    }

    let actualDealt = 0;
    if (target.shieldHp > 0) {
      // Kalkan katmanı fazla tekil hasarı yutar!
      actualDealt = Math.min(target.shieldHp, amount);
      target.shieldHp -= actualDealt;
      if (target.shieldHp <= 0) {
        target.shieldHp = 0;
        this.events.push({
          type: 'floating_text',
          team: target.team,
          x: target.x,
          y: 1.4,
          z: target.z,
          text: 'KALKAN KIRILDI!',
          color: '#38bdf8',
        });
      }
    } else {
      actualDealt = Math.min(target.hp, amount);
      target.hp -= amount;
    }

    atkDeck.damageDealtTotal += actualDealt;
    if (target.isTower) {
      atkDeck.damageDealtToTowers += actualDealt;
    }
    if (sourceCardId && CARD_MAP[sourceCardId]) {
      atkDeck.cardDamageTotals[sourceCardId] =
        (atkDeck.cardDamageTotals[sourceCardId] || 0) + actualDealt;
    }

    this.events.push({
      type: 'hit',
      team: atkTeam,
      x: target.x,
      y: target.isTower ? 2.2 : target.isFlying ? 2.0 : 1.1,
      z: target.z,
      value: actualDealt,
    });

    if (target.hp <= 0) {
      this.killEntity(target, atkTeam);
    }
  }

  private killEntity(victim: ActiveEntity, killerTeam: Team | null): void {
    if (victim.dead) return;
    victim.dead = true;
    victim.hp = 0;
    victim.deathTimer = 0;
    victim.animState = 'dying';

    const victimDeck = victim.team === 'player' ? this.playerDeck : this.enemyDeck;
    victimDeck.unitsLost += 1;
    if (killerTeam) {
      const killerDeck = killerTeam === 'player' ? this.playerDeck : this.enemyDeck;
      killerDeck.unitsKilled += 1;
    }

    // Ölüm Özel Yetenekleri:
    if (victim.specialAbility === 'golem_split') {
      const deathDmg = Math.round(165 * levelStatScale(victim.level));
      this.dealAreaDamage(victim.team, victim.x, victim.z, 2.2, deathDmg, 1.0, true, true, victim.cardId);
      this.spawnSubUnit(victim.team, 'golemite', victim.cardId, victim.level, victim.x - 0.55, victim.z);
      this.spawnSubUnit(victim.team, 'golemite', victim.cardId, victim.level, victim.x + 0.55, victim.z);
      this.events.push({
        type: 'explosion',
        team: victim.team,
        x: victim.x,
        y: 0.6,
        z: victim.z,
        radius: 2.2,
        color: '#c084fc',
        soundId: 'heavy_slam',
      });
    } else if (victim.specialAbility === 'death_bomb') {
      this.spawnSubUnit(victim.team, 'time_bomb', victim.cardId, victim.level, victim.x, victim.z);
    } else if (victim.specialAbility === 'phoenix_rebirth' && !victim.phoenixRebornUsed) {
      this.spawnSubUnit(victim.team, 'phoenix_egg', victim.cardId, victim.level, victim.x, victim.z);
    }

    // Kule Yıkılması & Galibiyet Koşulları!
    if (victim.isTower) {
      if (victim.team === 'enemy') {
        this.playerCrowns = victim.isKingTower ? 3 : Math.min(3, this.playerCrowns + 1);
      } else {
        this.enemyCrowns = victim.isKingTower ? 3 : Math.min(3, this.enemyCrowns + 1);
      }

      // Yan kule yıkıldığında o takımın Ana Üssü hemen uyanır!
      for (const e of this.entities) {
        if (!e.dead && e.team === victim.team && e.isKingTower && !e.towerAwake) {
          e.towerAwake = true;
          this.events.push({
            type: 'tower_awake',
            team: e.team,
            x: e.x,
            y: 2.5,
            z: e.z,
            text: 'ANA ÜS AKTİF!',
            soundId: 'tower_awake',
          });
        }
      }

      this.events.push({
        type: 'tower_destroyed',
        team: victim.team,
        x: victim.x,
        y: 1.5,
        z: victim.z,
        soundId: 'tower_destroy',
      });

      const scorer: Team = victim.team === 'enemy' ? 'player' : 'enemy';
      if (victim.isKingTower) {
        this.finishMatch(
          scorer,
          scorer === 'player'
            ? 'Rakip Ana Üs yerle bir edildi! (3 Kule Zaferi)'
            : 'Ana Üssümüz yıkıldı!'
        );
      } else if (this.phase === 'overtime') {
        // Uzatmada ilk kuleyi yıkan anında kazanır!
        this.finishMatch(
          scorer,
          scorer === 'player'
            ? 'Uzatma Ani Ölüm Zaferi!'
            : 'Uzatmada kulen yıkıldı!'
        );
      }
    } else {
      this.events.push({
        type: 'kill',
        team: victim.team,
        x: victim.x,
        y: 0.5,
        z: victim.z,
      });
    }
  }

  private isValidTargetFor(attacker: ActiveEntity, candidate: ActiveEntity): boolean {
    if (candidate.dead || candidate.team === attacker.team || candidate.isBomb) return false;
    if (attacker.targetPref === 'buildings') {
      return candidate.isBuilding || candidate.isTower;
    }
    if (attacker.targetPref === 'ground') {
      return !candidate.isFlying;
    }
    return true;
  }

  private acquireBestTarget(attacker: ActiveEntity): ActiveEntity | null {
    const sightRange =
      attacker.isTower || attacker.isBuilding
        ? attacker.range
        : attacker.targetPref === 'buildings'
        ? 9.5
        : Math.max(6.4, attacker.range + 1.8);

    let bestNear: ActiveEntity | null = null;
    let bestNearScore = Infinity;

    for (const c of this.entities) {
      if (!this.isValidTargetFor(attacker, c)) continue;
      const centerDist = dist2D(attacker.x, attacker.z, c.x, c.z);
      const edgeDist = Math.max(0, centerDist - c.radius - attacker.radius * 0.35);

      if (centerDist < attacker.minRange) continue;

      if (edgeDist <= sightRange) {
        // Kule yerine önündeki düşman birliğini veya savunma binasını biraz daha öncelikli tut
        const towerPenalty = c.isTower ? 0.55 : 0;
        const score = edgeDist + towerPenalty;
        if (score < bestNearScore) {
          bestNearScore = score;
          bestNear = c;
        }
      }
    }

    if (bestNear) return bestNear;

    // Görüş menzilinde yakın düşman yoksa ve bu bir hareketli birlikse, kendi koridorundaki rakip kuleye ilerle!
    if (!attacker.isTower && !attacker.isBuilding) {
      let bestTower: ActiveEntity | null = null;
      let bestTowerScore = Infinity;
      for (const c of this.entities) {
        if (!c.dead && c.isTower && c.team !== attacker.team) {
          const sameLaneBonus =
            (attacker.x < 0 && c.towerSide === 'left') ||
            (attacker.x >= 0 && c.towerSide === 'right')
              ? -2.2
              : 0;
          const d = dist2D(attacker.x, attacker.z, c.x, c.z) + sameLaneBonus;
          if (d < bestTowerScore) {
            bestTowerScore = d;
            bestTower = c;
          }
        }
      }
      return bestTower;
    }

    return null;
  }

  private pushEntitySafely(ent: ActiveEntity, dx: number, dz: number): void {
    const nx = clamp(ent.x + dx, -ARENA_HALF_WIDTH + 0.65, ARENA_HALF_WIDTH - 0.65);
    const nz = clamp(ent.z + dz, -ARENA_HALF_LENGTH + 0.65, ARENA_HALF_LENGTH - 0.65);
    if (!ent.isFlying && isInRiverHazard(nx, nz)) {
      return;
    }
    ent.x = nx;
    ent.z = nz;
  }

  private resolveCollisions(): void {
    const n = this.entities.length;
    for (let i = 0; i < n; i++) {
      const a = this.entities[i];
      if (a.dead || a.isLeaping || a.isBomb) continue;

      for (let j = i + 1; j < n; j++) {
        const b = this.entities[j];
        if (b.dead || b.isLeaping || b.isBomb) continue;

        // Hava ve kara birlikleri farklı irtifada olduğundan birbirini itmez!
        if (a.isFlying !== b.isFlying) continue;

        const aStatic = a.isTower || a.isBuilding || Boolean(a.isEgg);
        const bStatic = b.isTower || b.isBuilding || Boolean(b.isEgg);
        if (aStatic && bStatic) continue;

        const dx = b.x - a.x;
        const dz = b.z - a.z;
        const dist = Math.hypot(dx, dz);
        const minDist = (a.radius + b.radius) * 0.88;

        if (dist < minDist) {
          const overlap = minDist - dist;
          const ux = dist > 0.001 ? dx / dist : (i % 2 === 0 ? 1 : -1);
          const uz = dist > 0.001 ? dz / dist : 0.2;

          if (aStatic) {
            this.pushEntitySafely(b, ux * overlap, uz * overlap);
          } else if (bStatic) {
            this.pushEntitySafely(a, -ux * overlap, -uz * overlap);
          } else {
            const totalMass = a.mass + b.mass;
            const ratioA = b.mass / totalMass;
            const ratioB = a.mass / totalMass;
            this.pushEntitySafely(a, -ux * overlap * ratioA * 0.75, -uz * overlap * ratioA * 0.75);
            this.pushEntitySafely(b, ux * overlap * ratioB * 0.75, uz * overlap * ratioB * 0.75);
          }
        }
      }

      // Kara birliklerinin nehir boşluğuna kaymasını önleyen kıyı bariyeri
      if (!a.isFlying && !a.isTower && !a.isBuilding) {
        a.x = clamp(a.x, -ARENA_HALF_WIDTH + 0.6, ARENA_HALF_WIDTH - 0.6);
        a.z = clamp(a.z, -ARENA_HALF_LENGTH + 0.6, ARENA_HALF_LENGTH - 0.6);

        if (isInRiverHazard(a.x, a.z)) {
          // Köprü kenarına mı yoksa kendi kıyı şeridine mi daha yakın?
          const distLeftBridge = Math.abs(a.x - LEFT_BRIDGE_X) - BRIDGE_HALF_WIDTH;
          const distRightBridge = Math.abs(a.x - RIGHT_BRIDGE_X) - BRIDGE_HALF_WIDTH;
          const distBank = RIVER_HALF_WIDTH - Math.abs(a.z);

          if (distLeftBridge < distBank && distLeftBridge < distRightBridge) {
            a.x = a.x < LEFT_BRIDGE_X ? LEFT_BRIDGE_X - BRIDGE_HALF_WIDTH + 0.05 : LEFT_BRIDGE_X + BRIDGE_HALF_WIDTH - 0.05;
          } else if (distRightBridge < distBank) {
            a.x = a.x < RIGHT_BRIDGE_X ? RIGHT_BRIDGE_X - BRIDGE_HALF_WIDTH + 0.05 : RIGHT_BRIDGE_X + BRIDGE_HALF_WIDTH - 0.05;
          } else {
            a.z = a.z >= 0 ? RIVER_HALF_WIDTH + 0.06 : -(RIVER_HALF_WIDTH + 0.06);
          }
        }
      }
    }
  }

  private findEntityByUid(uid: number | null): ActiveEntity | null {
    if (uid === null) return null;
    for (const e of this.entities) {
      if (e.uid === uid) return e;
    }
    return null;
  }

  public buildMatchSummary(rewards: {
    trophyDelta: number;
    goldEarned: number;
    chestEarned: MatchSummary['chestEarned'];
  }): MatchSummary {
    let mvpCardId: string | null = null;
    let mvpCardDamage = 0;
    for (const [cid, dmg] of Object.entries(this.playerDeck.cardDamageTotals)) {
      if (dmg > mvpCardDamage) {
        mvpCardDamage = dmg;
        mvpCardId = cid;
      }
    }
    if (!mvpCardId) {
      const firstPlayed = Object.keys(this.playerDeck.cardPlayCounts)[0];
      mvpCardId = firstPlayed || this.playerDeck.hand[0] || null;
    }

    return {
      winner: this.winner || 'draw',
      reason: this.winReason || 'Karşılaşma sona erdi.',
      playerCrowns: this.playerCrowns,
      enemyCrowns: this.enemyCrowns,
      durationSec: Math.round(this.totalElapsed),
      difficulty: this.difficulty,
      arenaIndex: this.arenaIndex,
      practiceMode: this.practiceMode,
      trophyDelta: rewards.trophyDelta,
      goldEarned: rewards.goldEarned,
      chestEarned: rewards.chestEarned,
      playerStats: {
        cardsPlayed: this.playerDeck.cardsPlayed,
        aetherSpent: this.playerDeck.aetherSpent,
        towerDamage: Math.round(this.playerDeck.damageDealtToTowers),
        totalDamage: Math.round(this.playerDeck.damageDealtTotal),
        unitsKilled: this.playerDeck.unitsKilled,
        mvpCardId,
        mvpCardDamage: Math.round(mvpCardDamage),
      },
      enemyStats: {
        cardsPlayed: this.enemyDeck.cardsPlayed,
        aetherSpent: this.enemyDeck.aetherSpent,
        towerDamage: Math.round(this.enemyDeck.damageDealtToTowers),
        totalDamage: Math.round(this.enemyDeck.damageDealtTotal),
      },
    };
  }
}
