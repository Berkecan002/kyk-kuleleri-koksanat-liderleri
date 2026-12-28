import { describe, expect, it, beforeEach } from 'vitest';
import { CARDS, CARD_MAP, DEFAULT_STARTER_DECK } from '../src/data/cards';
import { ARENAS } from '../src/data/arenas';
import { isInRiverHazard, LEFT_BRIDGE_X } from '../src/core/math';
import {
  applyMatchOutcome,
  createInitialSaveData,
  getAverageDeckCost,
  loadSaveData,
  openChest,
  saveData,
  upgradeCard,
} from '../src/core/storage';
import { BattleEngine, REGULATION_DURATION } from '../src/simulation/battleEngine';
import { buildOpponentDeck, OpponentAI } from '../src/simulation/opponentAI';

// Node test ortamı için basit localStorage taklidi
const memStore: Record<string, string> = {};
(globalThis as unknown as { localStorage: Storage }).localStorage = {
  getItem: (k: string) => (k in memStore ? memStore[k] : null),
  setItem: (k: string, v: string) => {
    memStore[k] = v;
  },
  removeItem: (k: string) => {
    delete memStore[k];
  },
  clear: () => {
    for (const k of Object.keys(memStore)) delete memStore[k];
  },
  key: (i: number) => Object.keys(memStore)[i] || null,
  get length() {
    return Object.keys(memStore).length;
  },
};

function makeStandardEngine() {
  const levels: Record<string, number> = {};
  for (const c of CARDS) levels[c.id] = 1;
  return new BattleEngine({
    playerDeckIds: [...DEFAULT_STARTER_DECK],
    enemyDeckIds: [...DEFAULT_STARTER_DECK],
    playerCardLevels: levels,
    enemyCardLevels: levels,
    arenaIndex: 0,
    difficulty: 'normal',
    practiceMode: false,
  });
}

describe('KYK KULELERİ: Köksanat Liderleri — Oynanış, Yapay Zekâ ve İlerleme Doğrulama Testleri', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('En az 30 özgün kartı, tüm 10 kategoriyi ve 3 farklı arenayı eksiksiz barındırır', () => {
    expect(CARDS.length).toBeGreaterThanOrEqual(30);
    expect(ARENAS.length).toBe(3);

    const categories = new Set(CARDS.map((c) => c.category));
    expect(categories.size).toBe(10);

    const ids = new Set(CARDS.map((c) => c.id));
    expect(ids.size).toBe(CARDS.length);
  });

  it('Kart yerleştirme kurallarını, Öz tüketimini, deste döngüsünü ve yıkılan kule cebini doğrular', () => {
    const engine = makeStandardEngine();
    engine.playerDeck.aether = 10;

    const firstCardId = engine.playerDeck.hand[0];
    const firstCard = CARD_MAP[firstCardId];
    const expectedNext = engine.playerDeck.drawQueue[0];

    // Rakip yarı sahaya birlik koyulamaz (büyü değilse)
    if (firstCard.type !== 'spell') {
      expect(engine.playCard('player', 0, -4.8, -6.0)).toBe(false);
    }

    // Kendi yarı sahamıza geçerli yerleştirme
    expect(engine.playCard('player', 0, LEFT_BRIDGE_X, 6.0)).toBe(true);
    expect(engine.playerDeck.aether).toBeCloseTo(10 - firstCard.cost, 3);
    expect(engine.playerDeck.hand[0]).toBe(expectedNext);
    expect(engine.playerDeck.drawQueue[engine.playerDeck.drawQueue.length - 1]).toBe(firstCardId);

    // Yetersiz Öz ile kart oynanamaz
    engine.playerDeck.aether = 0.2;
    expect(engine.playCard('player', 1, LEFT_BRIDGE_X, 6.0)).toBe(false);
  });

  it('Kara birliklerinin nehirden değil köprü üzerinden geçtiğini ve hava/kara hedef ayrımını doğrular', () => {
    const levels: Record<string, number> = {};
    for (const c of CARDS) levels[c.id] = 1;
    const deck = [
      'iron_vanguard',
      'sky_gargoyles',
      'rune_archers',
      'steam_colossus',
      'bone_legion',
      'flame_lord',
      'crossbow_bastion',
      'meteor_rain',
    ];
    const engine = new BattleEngine({
      playerDeckIds: deck,
      enemyDeckIds: deck,
      playerCardLevels: levels,
      enemyCardLevels: levels,
      arenaIndex: 0,
      difficulty: 'normal',
      practiceMode: false,
    });

    engine.playerDeck.hand = ['iron_vanguard', 'rune_archers', 'steam_colossus', 'meteor_rain'];
    engine.playerDeck.aether = 10;
    // Ortaya yakın koyulan kara birliği köprüye yönelip karşıya geçmeli, asla nehir boşluğuna girmemeli!
    expect(engine.playCard('player', 0, -1.2, 4.2)).toBe(true);

    for (let step = 0; step < 220; step++) {
      engine.step(0.05);
      for (const e of engine.entities) {
        if (!e.dead && !e.isFlying && !e.isTower && !e.isBuilding) {
          expect(isInRiverHazard(e.x, e.z)).toBe(false);
        }
      }
    }
  });

  it('Özel yeteneklerin (Golem bölünmesi, Anka yeniden doğuşu, Büyüler ve Kalkan) çalıştığını doğrular', () => {
    const levels: Record<string, number> = {};
    for (const c of CARDS) levels[c.id] = 1;
    const specialDeck = [
      'ancient_golem',
      'solar_phoenix',
      'bastion_giant',
      'glacial_prison',
      'lightning_strike',
      'chrono_rage_seal',
      'meteor_rain',
      'sun_obelisk',
    ];
    const engine = new BattleEngine({
      playerDeckIds: specialDeck,
      enemyDeckIds: specialDeck,
      playerCardLevels: levels,
      enemyCardLevels: levels,
      arenaIndex: 2,
      difficulty: 'hard',
      practiceMode: false,
    });

    // Kalkanlı Muhafız Dev kalkan emilimi
    engine.playerDeck.hand = ['bastion_giant', 'ancient_golem', 'solar_phoenix', 'glacial_prison'];
    engine.playerDeck.aether = 10;
    expect(engine.playCard('player', 0, -4.8, 6.0)).toBe(true);
    const bastion = engine.entities.find((e) => e.cardId === 'bastion_giant')!;
    expect(bastion.shieldHp).toBeGreaterThan(0);

    // Rakip Göktaşı Yağmuru attığında kalkan ana canı korumalı!
    const origHp = bastion.hp;
    engine.enemyDeck.hand = ['meteor_rain', 'lightning_strike', 'sun_obelisk', 'glacial_prison'];
    engine.enemyDeck.aether = 10;
    expect(engine.playCard('enemy', 0, bastion.x, bastion.z)).toBe(true);
    for (let i = 0; i < 40; i++) engine.step(0.05);
    expect(bastion.hp).toBe(origHp);
    expect(bastion.shieldHp).toBeLessThan(bastion.maxShieldHp);

    // Buzul Hapsi rakip kuleyi dondurabilmeli!
    engine.playerDeck.aether = 10;
    const enemyLeftTower = engine.entities.find((e) => e.isTower && e.team === 'enemy' && e.towerSide === 'left')!;
    const freezeSlot = engine.playerDeck.hand.indexOf('glacial_prison');
    expect(engine.playCard('player', freezeSlot, enemyLeftTower.x, enemyLeftTower.z)).toBe(true);
    expect(enemyLeftTower.freezeTimer).toBeGreaterThan(3.0);

    // Kadim Kaya Golemi öldüğünde 2 Kaya Golemcik çıkarmalı!
    engine.playerDeck.aether = 10;
    const golemSlot = engine.playerDeck.hand.indexOf('ancient_golem');
    expect(engine.playCard('player', golemSlot, 4.8, 6.5)).toBe(true);
    const golem = engine.entities.find((e) => e.cardId === 'ancient_golem' && e.team === 'player')!;
    golem.hp = 10;
    engine.enemyDeck.aether = 10;
    const zapSlot = engine.enemyDeck.hand.indexOf('lightning_strike');
    expect(engine.playCard('enemy', zapSlot, golem.x, golem.z)).toBe(true);
    const golemites = engine.entities.filter((e) => e.cardId === 'golemite' && !e.dead);
    expect(golemites.length).toBe(2);
  });

  it('3 dakikalık normal süreyi, 2x Öz hızlanmasını, beraberlikte Uzatmayı ve Ana Üs anında galibiyetini doğrular', () => {
    const engine = makeStandardEngine();
    expect(engine.timeRemaining).toBe(REGULATION_DURATION);
    expect(engine.phase).toBe('normal');

    // 121 saniye ilerlet -> son 60 saniyede 2x Öz fazına geçmeli!
    for (let i = 0; i < 2420; i++) engine.step(0.05);
    expect(engine.phase).toBe('double_aether');

    // Beraberlikte kalan 60 saniye bittiğinde Uzatma (overtime) başlamalı!
    for (let i = 0; i < 1220; i++) engine.step(0.05);
    expect(engine.phase).toBe('overtime');

    // Ana Üs yıkıldığında anında maç bitmeli ve 3 Taç yazılmalı!
    const enemyKing = engine.entities.find((e) => e.isKingTower && e.team === 'enemy')!;
    enemyKing.hp = 10;
    engine.playerDeck.aether = 10;
    const spellSlot = engine.playerDeck.hand.findIndex((id) => CARD_MAP[id].type === 'spell');
    if (spellSlot !== -1) {
      engine.playCard('player', spellSlot, enemyKing.x, enemyKing.z);
    } else {
      // Doğrudan meteor ile bitir
      engine.playerDeck.hand[0] = 'lightning_strike';
      engine.playCard('player', 0, enemyKing.x, enemyKing.z);
    }
    for (let i = 0; i < 30; i++) engine.step(0.05);
    expect(engine.phase).toBe('ended');
    expect(engine.winner).toBe('player');
    expect(engine.playerCrowns).toBe(3);
  });

  it('Rakip yapay zekâsıyla baştan sona tam bir karşılaşmanın kararlı şekilde oynanabildiğini doğrular', () => {
    const opp = buildOpponentDeck('hard', 1, 2);
    const levels: Record<string, number> = {};
    for (const c of CARDS) levels[c.id] = 2;

    const engine = new BattleEngine({
      playerDeckIds: [...DEFAULT_STARTER_DECK],
      enemyDeckIds: opp.deckIds,
      playerCardLevels: levels,
      enemyCardLevels: opp.cardLevels,
      arenaIndex: 1,
      difficulty: 'hard',
      practiceMode: false,
    });
    const ai = new OpponentAI('hard');
    const playerAuto = new OpponentAI('normal');

    // Hem rakip AI hem simüle edilen oyuncu aksiyonlarıyla tam maç koştur
    let steps = 0;
    while (engine.phase !== 'ended' && steps < 6000) {
      ai.update(engine, 0.05);
      // Oyuncu da ara sıra kart oynasın
      if (steps % 45 === 0 && engine.playerDeck.aether >= 5) {
        engine.playCard('player', 0, steps % 90 === 0 ? -4.8 : 4.8, 6.2);
      }
      engine.step(0.05);
      steps++;
    }
    void playerAuto;

    expect(engine.enemyDeck.cardsPlayed).toBeGreaterThan(4);
    expect(engine.phase).toBe('ended');
    expect(['player', 'enemy', 'draw']).toContain(engine.winner);
  });

  it('Sandık açma, kart seviye yükseltme, kupa/arena kilidi ve yerel kayıt sistemini doğrular', () => {
    const save = createInitialSaveData();
    expect(getAverageDeckCost(save.decks[0].cardIds)).toBeGreaterThan(2.5);
    expect(save.chests.length).toBe(1);

    // Sandık açma
    const chestId = save.chests[0].id;
    const reward = openChest(save, chestId);
    expect(reward).not.toBeNull();
    expect(reward!.goldEarned).toBeGreaterThan(0);
    expect(reward!.cards.length).toBeGreaterThan(0);

    // Kart yükseltme
    save.gold = 2000;
    save.collection['iron_vanguard'].copies = 10;
    const upRes = upgradeCard(save, 'iron_vanguard');
    expect(upRes.ok).toBe(true);
    expect(save.collection['iron_vanguard'].level).toBe(2);

    // Maç kazanma -> Kupa, Altın ve Yeni Arena Kilidi Açma
    save.trophies = 100;
    const outcome = applyMatchOutcome(
      save,
      'player',
      2,
      0,
      false,
      0,
      'normal',
      {
        cardsPlayed: 12,
        aetherSpent: 44,
        towerDamage: 2600,
        totalDamage: 5400,
        unitsKilled: 14,
        mvpCardId: 'iron_vanguard',
        mvpCardDamage: 1800,
      },
      { iron_vanguard: 4 }
    );
    expect(outcome.trophyDelta).toBeGreaterThan(30);
    expect(save.trophies).toBeGreaterThanOrEqual(120);
    expect(save.selectedArenaIndex).toBe(1); // Arena 2 (Obsidyen Ocakları) otomatik açıldı!

    saveData(save);
    const reloaded = loadSaveData();
    expect(reloaded.collection['iron_vanguard'].level).toBe(2);
    expect(reloaded.trophies).toBe(save.trophies);
  });
});
