import { dist2D, LEFT_BRIDGE_X, RIGHT_BRIDGE_X } from '../core/math';
import { CARD_MAP, CARDS } from '../data/cards';
import { ActiveEntity, CardDefinition, Difficulty } from '../types/game';
import { BattleEngine } from './battleEngine';

/**
 * Zorluk ve Arena Seviyesine Göre Rakip Yapay Zekâ Destesi Oluşturucu:
 * Dengeli, sinerjik 8 kartlık desteler üretir (Tank + Anti-Hava + Alan Hasarı + Sürü + Bina + Büyü).
 */
export function buildOpponentDeck(
  difficulty: Difficulty,
  arenaIndex: number,
  playerAverageLevel: number
): { deckIds: string[]; cardLevels: Record<string, number> } {
  const archetypes: string[][] = [
    // Arketip 1: Golem / Dev Ağır Kuşatma
    [
      arenaIndex >= 1 ? 'ancient_golem' : 'steam_colossus',
      'flame_lord',
      'light_priestess',
      'sky_gargoyles',
      'bone_legion',
      'crossbow_bastion',
      'meteor_rain',
      'lightning_strike',
    ],
    // Arketip 2: Hızlı Süvari & Hava Baskını
    [
      'aether_lancer',
      arenaIndex >= 1 ? 'storm_zeppelin' : 'emerald_wyvern',
      'frost_magus',
      'cyclone_axeman',
      'clockwork_spiders',
      'rune_archers',
      arenaIndex >= 1 ? 'sun_obelisk' : 'ember_hive',
      'chrono_rage_seal',
    ],
    // Arketip 3: Kontrol & Karşı Saldırı
    [
      arenaIndex >= 2 ? 'obsidian_juggernaut' : 'bastion_giant',
      'aether_sniper',
      arenaIndex >= 1 ? 'soul_caller' : 'emerald_wyvern',
      'shadow_blade',
      arenaIndex >= 1 ? 'royal_halberdiers' : 'bone_legion',
      arenaIndex >= 1 ? 'siege_mortar' : 'crossbow_bastion',
      'meteor_rain',
      arenaIndex >= 2 ? 'glacial_prison' : 'lightning_strike',
    ],
  ];

  const chosen = [...archetypes[Math.floor(Math.random() * archetypes.length)]];

  // Seviye dengesi: Yapay zekâ haksız kaynak avantajı almaz; kart seviyeleri oyuncuya adil ölçeklenir
  const baseLvl =
    difficulty === 'easy'
      ? Math.max(1, playerAverageLevel - 1)
      : difficulty === 'normal'
      ? playerAverageLevel
      : Math.min(10, playerAverageLevel + (arenaIndex >= 1 ? 1 : 0));

  const cardLevels: Record<string, number> = {};
  for (const c of CARDS) {
    cardLevels[c.id] = baseLvl;
  }

  return { deckIds: chosen, cardLevels };
}

interface LaneThreat {
  lane: 'left' | 'right';
  laneX: number;
  totalThreat: number;
  airThreat: number;
  swarmCount: number;
  heavyTank: ActiveEntity | null;
  closestEnemyToTower: ActiveEntity | null;
  closestZ: number;
}

/**
 * Stratejik Rakip Yapay Zekâsı:
 * - Yalnızca kendi elindeki 4 kartı, kendi adil Öz miktarını ve sahadaki GÖRÜNÜR birlikleri okur.
 * - Oyuncunun gizli elindeki kartları ASLA okumaz!
 * - Tehdit analizi, karşı hamle seçimi, merkez bina çekişi (kill-zone pull), arka hattan tank + destek
 *   kombinasyonu, zayıf kule cezalandırma ve süre/skor adaptasyonu yapar.
 */
export class OpponentAI {
  private decisionTimer = 1.4;
  private difficulty: Difficulty;
  private plannedComboLane: 'left' | 'right' | null = null;

  constructor(difficulty: Difficulty) {
    this.difficulty = difficulty;
    this.decisionTimer = difficulty === 'hard' ? 0.9 : difficulty === 'normal' ? 1.5 : 2.3;
  }

  public update(engine: BattleEngine, dt: number): void {
    if (engine.phase === 'ended') return;

    this.decisionTimer -= dt;
    if (this.decisionTimer > 0) return;

    // Bir sonraki düşünme aralığı (Zor daha çevik tepki verir, Kolay daha yavaş düşünür)
    this.decisionTimer =
      this.difficulty === 'hard'
        ? 0.55 + Math.random() * 0.35
        : this.difficulty === 'normal'
        ? 1.05 + Math.random() * 0.5
        : 1.85 + Math.random() * 0.85;

    const hand = engine.enemyDeck.hand;
    const aether = engine.enemyDeck.aether;

    // 1. Savaş Alanı Durum ve Tehdit Analizi
    const leftThreat = this.analyzeLane(engine, 'left');
    const rightThreat = this.analyzeLane(engine, 'right');
    const urgentLane = leftThreat.totalThreat >= rightThreat.totalThreat ? leftThreat : rightThreat;

    // 2. ACİL BÜYÜ FIRSATI (Kule bitirme veya yüksek değerli küme vurma)
    if (this.trySmartSpellCast(engine, hand, aether)) {
      return;
    }

    // 3. SAVUNMA KARŞI HAMLESİ (Rakip kendi yarı sahamıza yaklaştıysa veya büyük tehdit kurduysa)
    const defenseThreshold = this.difficulty === 'easy' ? 3.2 : 1.8;
    if (urgentLane.totalThreat >= defenseThreshold && urgentLane.closestEnemyToTower) {
      if (this.tryDefensiveCounter(engine, hand, aether, urgentLane)) {
        return;
      }
    }

    // 4. AKTİF DOST TANKINA DESTEK EKLEME (Sahada ilerleyen dost tank varsa arkasına menzilli/şifacı/büyü ekle!)
    const friendlyTank = this.findAdvancingFriendlyTank(engine);
    if (friendlyTank) {
      if (this.trySupportFriendlyTank(engine, hand, aether, friendlyTank)) {
        return;
      }
    }

    // 5. KAYNAK BİRİKTİREREK STRATEJİK SALDIRI BAŞLATMA (Skor ve süreye göre adaptif!)
    const trailingInLateGame =
      (engine.enemyCrowns < engine.playerCrowns && engine.timeRemaining < 55) ||
      engine.phase === 'overtime';
    const leadingLateGame =
      engine.enemyCrowns > engine.playerCrowns && engine.timeRemaining < 30 && engine.phase !== 'overtime';

    // Öndeyken son 30 saniyede Öz taşmadıkça gereksiz saldırı yapma, savunmada bekle!
    const pushAetherThreshold = leadingLateGame
      ? 9.5
      : trailingInLateGame
      ? 5.8
      : this.difficulty === 'hard'
      ? 8.6
      : this.difficulty === 'normal'
      ? 8.0
      : 6.5;

    if (aether >= pushAetherThreshold) {
      this.launchStrategicPush(engine, hand, aether);
    }
  }

  private analyzeLane(engine: BattleEngine, lane: 'left' | 'right'): LaneThreat {
    const laneX = lane === 'left' ? LEFT_BRIDGE_X : RIGHT_BRIDGE_X;
    let totalThreat = 0;
    let airThreat = 0;
    let swarmCount = 0;
    let heavyTank: ActiveEntity | null = null;
    let closestEnemyToTower: ActiveEntity | null = null;
    let closestZ = 99;

    for (const e of engine.entities) {
      if (e.dead || e.team !== 'player' || e.isTower || e.isBomb) continue;
      const inThisLane = lane === 'left' ? e.x < 0.2 : e.x >= -0.2;
      if (!inThisLane) continue;

      // Sadece köprüye yaklaşan veya rakip yarı sahaya (z < 3.5) geçen tehditleri ağırlıklandır
      if (e.z > 4.5 && !e.isBuilding) continue;
      if (e.isBuilding && e.cardId !== 'siege_mortar') continue; // Nehir ötesi Havan tehdittir!

      const proximityFactor = e.z < 0 ? 1.85 : 1.0;
      const unitPower = ((e.hp + e.shieldHp) / 450 + e.damage / 110) * proximityFactor;
      totalThreat += unitPower;

      if (e.isFlying) airThreat += unitPower;
      if (e.maxHp <= 320) swarmCount += 1;
      if (e.maxHp >= 1500 && (!heavyTank || e.hp > heavyTank.hp)) {
        heavyTank = e;
      }
      if (e.z < closestZ) {
        closestZ = e.z;
        closestEnemyToTower = e;
      }
    }

    return {
      lane,
      laneX,
      totalThreat,
      airThreat,
      swarmCount,
      heavyTank,
      closestEnemyToTower,
      closestZ,
    };
  }

  private trySmartSpellCast(engine: BattleEngine, hand: string[], aether: number): boolean {
    for (let slot = 0; slot < hand.length; slot++) {
      const card = CARD_MAP[hand[slot]];
      if (!card || card.type !== 'spell' || aether < card.cost) continue;

      // 1) Göktaşı veya Yıldırım ile çok düşük canlı oyuncu kulesini bitirme! (Normal & Zor)
      if (
        this.difficulty !== 'easy' &&
        (card.specialAbility === 'spell_meteor' || card.specialAbility === 'spell_zap')
      ) {
        const lvl = engine.enemyCardLevels[card.id] || 1;
        const towerDmg = Math.round(card.damage * Math.pow(1.09, lvl - 1) * (card.crownTowerDamageRatio || 0.35));
        for (const t of engine.entities) {
          if (!t.dead && t.isTower && t.team === 'player' && t.hp <= towerDmg) {
            return engine.playCard('enemy', slot, t.x, t.z);
          }
        }
      }

      // 2) Göktaşı Yağmuru: 3+ düşman birliği veya kule yanındaki destek birliği kümesini vur!
      if (card.specialAbility === 'spell_meteor') {
        const cluster = this.findBestEnemyCluster(engine, card.spellRadius || 2.5, 4.2);
        if (cluster) {
          return engine.playCard('enemy', slot, cluster.x, cluster.z);
        }
      }

      // 3) Yıldırım Darbesi: Sürü temizleme veya Güneş Dikilitaşı / Süvari hücumu sıfırlama!
      if (card.specialAbility === 'spell_zap') {
        for (const e of engine.entities) {
          if (e.dead || e.team !== 'player') continue;
          if (
            (e.specialAbility === 'ramp_laser' && e.rampDuration >= 1.2) ||
            (e.isCharged && e.z < -2.5)
          ) {
            return engine.playCard('enemy', slot, e.x, e.z);
          }
        }
        const swarmCluster = this.findBestEnemyCluster(engine, card.spellRadius || 2.2, 3.4, true);
        if (swarmCluster) {
          return engine.playCard('enemy', slot, swarmCluster.x, swarmCluster.z);
        }
      }

      // 4) Buzul Hapsi: Rakip kuleye ulaşmış dost birlik varsa kuleyi + savunmayı dondur!
      if (card.specialAbility === 'spell_freeze' && this.difficulty !== 'easy') {
        for (const pTower of engine.entities) {
          if (pTower.dead || !pTower.isTower || pTower.team !== 'player' || pTower.freezeTimer > 0.5) continue;
          const allyAttackers = engine.entities.filter(
            (a) =>
              !a.dead &&
              a.team === 'enemy' &&
              !a.isTower &&
              dist2D(a.x, a.z, pTower.x, pTower.z) <= 4.2 &&
              a.hp > 180
          );
          if (allyAttackers.length >= 1) {
            return engine.playCard('enemy', slot, pTower.x, pTower.z);
          }
        }
      }

      // 5) Zaman ve Öfke Mührü: Köprüyü geçen güçlü dost ordusunu hızlandır!
      if (card.specialAbility === 'spell_haste_dome') {
        const allyCluster = this.findBestAllyPushCluster(engine, card.spellRadius || 3.5);
        if (allyCluster) {
          return engine.playCard('enemy', slot, allyCluster.x, allyCluster.z);
        }
      }
    }
    return false;
  }

  private tryDefensiveCounter(
    engine: BattleEngine,
    hand: string[],
    aether: number,
    threat: LaneThreat
  ): boolean {
    const enemy = threat.closestEnemyToTower!;
    let bestSlot = -1;
    let bestScore = -999;

    for (let slot = 0; slot < hand.length; slot++) {
      const card = CARD_MAP[hand[slot]];
      if (!card || card.type === 'spell' || aether < card.cost) continue;

      let score = 0;

      // Hava tehdidine karşı karaya vuran kart seçme hatasından kaçın!
      if (threat.airThreat > 1.2 && threat.airThreat >= threat.totalThreat * 0.6) {
        if (card.targetPref === 'air_ground') {
          score += 55;
        } else if (card.type === 'building') {
          score += 18; // Bina en azından oyalayabilir
        } else {
          score -= 80; // Hava birliğine vuramayan yakın dövüşçüyü boşa harcama!
        }
      }

      // Sürü tehdidine karşı alan hasarı veren birlikler
      if (threat.swarmCount >= 3) {
        if (card.splashRadius >= 1.2) score += 50;
        if (card.spawnCount >= 4) score += 10;
        if (card.cost >= 6 && card.targetPref === 'buildings') score -= 45;
      }

      // Ağır tank tehdidine karşı Savunma Yapısı (ortaya çekmek için!) veya yüksek DPS sürü/yakın dövüş
      if (threat.heavyTank) {
        if (card.type === 'building') score += 48;
        if (card.specialAbility === 'ramp_laser') score += 35;
        if (card.category === 'swarm' || card.id === 'wild_berserker') score += 38;
        if (card.targetPref === 'buildings' && card.type === 'troop') score -= 40;
      }

      // Genel savunma uyumu
      if (card.category === 'melee' || card.category === 'ranged' || card.category === 'splash') {
        score += 16;
      }

      // Kolay zorlukta karar kalitesine biraz rastgelelik ekle
      if (this.difficulty === 'easy') {
        score += (Math.random() - 0.5) * 45;
      }

      if (score > bestScore) {
        bestScore = score;
        bestSlot = slot;
      }
    }

    if (bestSlot === -1 || bestScore < 0) return false;
    const chosen = CARD_MAP[hand[bestSlot]];

    // Stratejik Konumlandırma!
    let deployX = threat.laneX;
    let deployZ = -6.5;

    if (chosen.type === 'building') {
      if (chosen.specialAbility === 'siege_mortar') {
        deployX = threat.laneX;
        deployZ = -3.2;
      } else if (this.difficulty !== 'easy') {
        // Normal & Zor AI: Binayı tam merkeze ("Kill-Zone") koyar ki rakip tank her iki muhafız kulesinin menziline çekilsin!
        deployX = threat.lane === 'left' ? -0.9 : 0.9;
        deployZ = -5.6;
      } else {
        deployX = threat.laneX;
        deployZ = -6.8;
      }
    } else if (chosen.range >= 3.8) {
      // Menzilli savunmacıyı düşmanın tam üstüne değil, güvenli kule yanına/arkasına koy!
      deployX = threat.laneX + (this.difficulty === 'hard' ? (threat.lane === 'left' ? -1.1 : 1.1) : 0);
      deployZ = Math.min(-4.2, enemy.z - Math.min(4.2, chosen.range * 0.8));
      deployZ = Math.max(-11.2, deployZ);
    } else {
      // Yakın dövüşçüyü veya Kasırga Baltacısını tehdidin hemen önüne indir
      deployX = enemy.x;
      deployZ = Math.min(-2.3, enemy.z - 1.1);
      deployZ = Math.max(-10.8, deployZ);
    }

    return this.playWithFallbackOffsets(engine, bestSlot, deployX, deployZ);
  }

  private findAdvancingFriendlyTank(engine: BattleEngine): ActiveEntity | null {
    let best: ActiveEntity | null = null;
    for (const e of engine.entities) {
      if (e.dead || e.team !== 'enemy' || e.isTower || e.isBuilding) continue;
      if (e.maxHp >= 1100 && e.hp >= e.maxHp * 0.38 && e.z < 4.5) {
        if (!best || e.hp > best.hp) best = e;
      }
    }
    return best;
  }

  private trySupportFriendlyTank(
    engine: BattleEngine,
    hand: string[],
    aether: number,
    tank: ActiveEntity
  ): boolean {
    // Tankın arkasına menzilli, alan hasarlı veya şifacı destek koy
    for (let slot = 0; slot < hand.length; slot++) {
      const card = CARD_MAP[hand[slot]];
      if (!card || aether < card.cost) continue;
      if (
        card.category === 'ranged' ||
        card.category === 'support' ||
        card.category === 'splash' ||
        card.category === 'air'
      ) {
        const behindZ = Math.max(-12.5, Math.min(-2.3, tank.z - 2.1));
        const offsetX = tank.x + (Math.random() - 0.5) * 0.9;
        return this.playWithFallbackOffsets(engine, slot, offsetX, behindZ);
      }
    }
    return false;
  }

  private launchStrategicPush(engine: BattleEngine, hand: string[], aether: number): void {
    // Zayıf kalan oyuncu savunma kulesini tespit et!
    const playerLeft = engine.entities.find(
      (e) => !e.dead && e.isTower && e.team === 'player' && e.towerSide === 'left'
    );
    const playerRight = engine.entities.find(
      (e) => !e.dead && e.isTower && e.team === 'player' && e.towerSide === 'right'
    );

    let targetLane: 'left' | 'right' = Math.random() < 0.5 ? 'left' : 'right';
    if (this.difficulty !== 'easy') {
      if (playerLeft && playerRight) {
        targetLane = playerLeft.hp <= playerRight.hp ? 'left' : 'right';
      } else if (!playerLeft && playerRight) {
        // Sol kule zaten yıkıldıysa ya sağ kuleyi al ya da sol cepten Ana Üsse baskı kur!
        targetLane = engine.timeRemaining < 45 ? 'right' : 'left';
      } else if (playerLeft && !playerRight) {
        targetLane = engine.timeRemaining < 45 ? 'left' : 'right';
      }
    }
    this.plannedComboLane = targetLane;
    const laneX = targetLane === 'left' ? LEFT_BRIDGE_X : RIGHT_BRIDGE_X;

    // 1. Öncelik: Nehir kıyısı Havan Bataryası kuşatması varsa!
    const mortarSlot = hand.findIndex((id) => id === 'siege_mortar' && aether >= CARD_MAP[id].cost);
    if (mortarSlot !== -1 && Math.random() < 0.65) {
      if (this.playWithFallbackOffsets(engine, mortarSlot, laneX, -2.5)) return;
    }

    // 2. Öncelik: Ağır Tank varsa Ana Üssün arkasından yavaşça başlat ki köprüye varana kadar Öz biriksin!
    const tankSlot = hand.findIndex((id) => {
      const c = CARD_MAP[id];
      return c && (c.category === 'tank' || c.cost >= 5) && c.type === 'troop' && aether >= c.cost;
    });
    if (tankSlot !== -1) {
      const zPos = this.difficulty === 'easy' ? -4.2 : -11.4;
      if (this.playWithFallbackOffsets(engine, tankSlot, laneX * 0.7, zPos)) return;
    }

    // 3. Öncelik: Hızlı Köprü Baskını (Süvari, Zeplin, Suikastçı) — Oyuncu kulesi yıkıldıysa ileri Cebe (Pocket) bırak!
    const pocketOpen =
      targetLane === 'left'
        ? engine.isTowerDown('player', 'left')
        : engine.isTowerDown('player', 'right');

    const bridgeSlot = hand.findIndex((id) => {
      const c = CARD_MAP[id];
      return c && c.type === 'troop' && aether >= c.cost;
    });
    if (bridgeSlot !== -1) {
      const card = CARD_MAP[hand[bridgeSlot]];
      const aggressive =
        card.id === 'aether_lancer' ||
        card.id === 'storm_zeppelin' ||
        card.id === 'shadow_blade' ||
        card.id === 'clockwork_spiders';
      const deployZ =
        pocketOpen && aggressive && this.difficulty !== 'easy'
          ? 3.2
          : aggressive
          ? -2.4
          : -8.8;
      this.playWithFallbackOffsets(engine, bridgeSlot, laneX, deployZ);
    }
  }

  private playWithFallbackOffsets(
    engine: BattleEngine,
    slot: number,
    x: number,
    z: number
  ): boolean {
    const candidates = [
      [x, z],
      [x - 1.1, z],
      [x + 1.1, z],
      [x, z - 1.2],
      [x, -6.5],
      [LEFT_BRIDGE_X, -7.2],
      [RIGHT_BRIDGE_X, -7.2],
    ];
    for (const [cx, cz] of candidates) {
      if (engine.playCard('enemy', slot, cx, cz)) {
        return true;
      }
    }
    return false;
  }

  private findBestEnemyCluster(
    engine: BattleEngine,
    radius: number,
    minValueCost: number,
    preferLowHp = false
  ): { x: number; z: number } | null {
    const enemies = engine.entities.filter((e) => !e.dead && e.team === 'player' && !e.isBomb);
    let bestPos: { x: number; z: number } | null = null;
    let bestVal = 0;

    for (const anchor of enemies) {
      if (anchor.isTower) continue;
      let val = 0;
      let count = 0;
      for (const other of enemies) {
        if (dist2D(anchor.x, anchor.z, other.x, other.z) <= radius) {
          count++;
          if (other.isTower) {
            val += 1.6;
          } else if (preferLowHp && other.hp <= 220) {
            val += 1.35;
          } else {
            val += 1.5;
          }
        }
      }
      if (count >= 2 && val >= minValueCost && val > bestVal) {
        bestVal = val;
        bestPos = { x: anchor.x, z: anchor.z };
      }
    }
    return bestPos;
  }

  private findBestAllyPushCluster(
    engine: BattleEngine,
    radius: number
  ): { x: number; z: number } | null {
    const allies = engine.entities.filter(
      (e) => !e.dead && e.team === 'enemy' && !e.isTower && !e.isBuilding && e.z > -1.5
    );
    for (const a of allies) {
      const count = allies.filter((o) => dist2D(a.x, a.z, o.x, o.z) <= radius).length;
      if (count >= 2) {
        return { x: a.x, z: a.z };
      }
    }
    return null;
  }
}
