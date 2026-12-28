import { ARENAS } from '../data/arenas';
import {
  CARD_MAP,
  CARDS,
  DEFAULT_STARTER_DECK,
  getUpgradeRequirements,
  PRESET_DECK_2,
  PRESET_DECK_3,
  STARTER_UNLOCKED_CARD_IDS,
} from '../data/cards';
import {
  ChestInstance,
  ChestRewardResult,
  ChestTier,
  MatchSummary,
  OwnedCardState,
  PlayerSaveData,
} from '../types/game';

const STORAGE_KEY = 'arkan_kuleleri_eter_savaslari_v1';

export function createChest(tier: ChestTier, arenaIndex: number): ChestInstance {
  const uid = `chest_${Date.now()}_${Math.floor(Math.random() * 100000)}`;
  const arenaBonus = 1 + arenaIndex * 0.25;
  switch (tier) {
    case 'wooden':
      return {
        id: uid,
        tier,
        name: 'Ahşap Muhafız Sandığı',
        arenaIndex,
        goldMin: Math.round(90 * arenaBonus),
        goldMax: Math.round(140 * arenaBonus),
        cardCount: 6,
        guaranteedRare: 1,
        guaranteedEpic: 0,
      };
    case 'arcane':
      return {
        id: uid,
        tier,
        name: 'Arkan Kristal Sandığı',
        arenaIndex,
        goldMin: Math.round(180 * arenaBonus),
        goldMax: Math.round(260 * arenaBonus),
        cardCount: 10,
        guaranteedRare: 2,
        guaranteedEpic: 1,
      };
    case 'obsidian':
      return {
        id: uid,
        tier,
        name: 'Obsidyen Savaş Sandığı',
        arenaIndex,
        goldMin: Math.round(320 * arenaBonus),
        goldMax: Math.round(450 * arenaBonus),
        cardCount: 15,
        guaranteedRare: 4,
        guaranteedEpic: 2,
      };
    case 'royal_aether':
      return {
        id: uid,
        tier,
        name: 'Kraliyet Eter Sandığı',
        arenaIndex,
        goldMin: Math.round(520 * arenaBonus),
        goldMax: Math.round(720 * arenaBonus),
        cardCount: 22,
        guaranteedRare: 6,
        guaranteedEpic: 3,
      };
  }
}

export function createInitialSaveData(): PlayerSaveData {
  const collection: Record<string, OwnedCardState> = {};
  const starterSet = new Set(STARTER_UNLOCKED_CARD_IDS);

  for (const card of CARDS) {
    const unlocked = starterSet.has(card.id);
    collection[card.id] = {
      level: 1,
      copies: unlocked ? (card.rarity === 'common' ? 3 : card.rarity === 'rare' ? 2 : 1) : 0,
      unlocked,
    };
  }

  return {
    version: 1,
    playerName: 'Komutan',
    trophies: 0,
    gold: 650,
    selectedArenaIndex: 0,
    practiceMode: false,
    activeDeckIndex: 0,
    decks: [
      { id: 'deck_1', name: 'Deste 1: Dengeli Kuşatma', cardIds: [...DEFAULT_STARTER_DECK] },
      { id: 'deck_2', name: 'Deste 2: Hızlı Hücum', cardIds: [...PRESET_DECK_2] },
      { id: 'deck_3', name: 'Deste 3: Gölge & Kontrol', cardIds: [...PRESET_DECK_3] },
      { id: 'deck_4', name: 'Deste 4: Özel Deste', cardIds: [...DEFAULT_STARTER_DECK] },
    ],
    collection,
    chests: [createChest('arcane', 0)],
    stats: {
      matchesPlayed: 0,
      wins: 0,
      losses: 0,
      draws: 0,
      threeCrownWins: 0,
      towersDestroyed: 0,
      totalCardsPlayed: 0,
      totalAetherSpent: 0,
      highestTrophies: 0,
      chestsOpened: 0,
      cardUsageCounts: {},
    },
    settings: {
      masterVolume: 0.8,
      sfxVolume: 0.85,
      musicVolume: 0.45,
      muted: false,
      quality: 'high',
      showDamageNumbers: true,
      difficulty: 'normal',
    },
  };
}

export function loadSaveData(): PlayerSaveData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const fresh = createInitialSaveData();
      saveData(fresh);
      return fresh;
    }
    const parsed = JSON.parse(raw) as PlayerSaveData;
    const base = createInitialSaveData();

    // Yeni eklenen kartlar varsa koleksiyonu güvenli şekilde tamamla
    const mergedCollection: Record<string, OwnedCardState> = { ...base.collection };
    if (parsed.collection) {
      for (const [cardId, state] of Object.entries(parsed.collection)) {
        if (CARD_MAP[cardId]) {
          mergedCollection[cardId] = {
            level: Math.max(1, Math.min(10, state.level || 1)),
            copies: Math.max(0, state.copies || 0),
            unlocked: Boolean(state.unlocked),
          };
        }
      }
    }

    const validDecks = (parsed.decks && parsed.decks.length >= 3 ? parsed.decks : base.decks).map(
      (d, idx) => {
        const cleanIds = (d.cardIds || []).filter((id) => CARD_MAP[id] && mergedCollection[id]?.unlocked);
        if (cleanIds.length === 8 && new Set(cleanIds).size === 8) {
          return { id: d.id || `deck_${idx + 1}`, name: d.name || `Deste ${idx + 1}`, cardIds: cleanIds };
        }
        return base.decks[idx] || base.decks[0];
      }
    );

    return {
      ...base,
      ...parsed,
      collection: mergedCollection,
      decks: validDecks,
      activeDeckIndex: Math.max(0, Math.min(validDecks.length - 1, parsed.activeDeckIndex || 0)),
      stats: { ...base.stats, ...(parsed.stats || {}) },
      settings: { ...base.settings, ...(parsed.settings || {}) },
      chests: Array.isArray(parsed.chests) ? parsed.chests.slice(0, 4) : base.chests,
    };
  } catch {
    const fallback = createInitialSaveData();
    saveData(fallback);
    return fallback;
  }
}

export function saveData(data: PlayerSaveData): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // Depolama kotası veya gizli sekme hatasında sessizce devam et
  }
}

export function resetSaveData(): PlayerSaveData {
  const fresh = createInitialSaveData();
  saveData(fresh);
  return fresh;
}

export function getHighestUnlockedArenaIndex(trophies: number): number {
  let highest = 0;
  for (const arena of ARENAS) {
    if (trophies >= arena.requiredTrophies) {
      highest = Math.max(highest, arena.index);
    }
  }
  return highest;
}

export function getAverageDeckCost(cardIds: string[]): number {
  if (cardIds.length === 0) return 0;
  const sum = cardIds.reduce((acc, id) => acc + (CARD_MAP[id]?.cost ?? 0), 0);
  return Math.round((sum / cardIds.length) * 10) / 10;
}

export function canUpgradeCard(data: PlayerSaveData, cardId: string): boolean {
  const def = CARD_MAP[cardId];
  const owned = data.collection[cardId];
  if (!def || !owned || !owned.unlocked) return false;
  const req = getUpgradeRequirements(owned.level, def.rarity);
  if (!req) return false;
  return owned.copies >= req.copies && data.gold >= req.gold;
}

export function upgradeCard(
  data: PlayerSaveData,
  cardId: string
): { ok: boolean; message: string; newLevel?: number } {
  const def = CARD_MAP[cardId];
  const owned = data.collection[cardId];
  if (!def || !owned || !owned.unlocked) {
    return { ok: false, message: 'Bu kart henüz açılmadı.' };
  }
  const req = getUpgradeRequirements(owned.level, def.rarity);
  if (!req) {
    return { ok: false, message: 'Kart maksimum seviyeye ulaştı!' };
  }
  if (owned.copies < req.copies) {
    return { ok: false, message: `Yetersiz kart kopyası (${owned.copies}/${req.copies}).` };
  }
  if (data.gold < req.gold) {
    return { ok: false, message: `Yetersiz altın (${data.gold}/${req.gold}).` };
  }

  owned.copies -= req.copies;
  data.gold -= req.gold;
  owned.level += 1;
  saveData(data);

  return {
    ok: true,
    message: `${def.name} Seviye ${owned.level} oldu!`,
    newLevel: owned.level,
  };
}

export function openChest(data: PlayerSaveData, chestId: string): ChestRewardResult | null {
  const idx = data.chests.findIndex((c) => c.id === chestId);
  if (idx === -1) return null;
  const chest = data.chests[idx];
  data.chests.splice(idx, 1);

  const goldEarned =
    chest.goldMin + Math.floor(Math.random() * (chest.goldMax - chest.goldMin + 1));
  data.gold += goldEarned;

  // Arena seviyesine kadar açılabilir kart havuzu (veya sürpriz üst arena şansı)
  const unlockedArena = Math.max(chest.arenaIndex, getHighestUnlockedArenaIndex(data.trophies));
  const eligibleCards = CARDS.filter((c) => c.unlockArena <= unlockedArena);

  // Öncelikle henüz kilidi açılmamış kartlara yüksek şans tanıyalım ki ilerleme çok tatmin edici olsun!
  const lockedEligible = eligibleCards.filter((c) => !data.collection[c.id]?.unlocked);

  const pullsMap = new Map<string, { count: number; isNewUnlock: boolean }>();
  let remainingCards = chest.cardCount;
  const stacksCount = Math.min(4, Math.max(3, Math.ceil(chest.cardCount / 3)));

  for (let s = 0; s < stacksCount && remainingCards > 0; s++) {
    const isLast = s === stacksCount - 1;
    const count = isLast
      ? remainingCards
      : Math.max(1, Math.round(remainingCards / (stacksCount - s)));

    let chosen = eligibleCards[Math.floor(Math.random() * eligibleCards.length)];

    if (s === 0 && lockedEligible.length > 0) {
      // İlk destede yeni bir kart açma şansı yüksek!
      chosen = lockedEligible[Math.floor(Math.random() * lockedEligible.length)];
    } else if (s === 1 && chest.guaranteedEpic > 0) {
      const epics = eligibleCards.filter(
        (c) => (c.rarity === 'epic' || c.rarity === 'legendary') && !pullsMap.has(c.id)
      );
      if (epics.length > 0) {
        chosen = epics[Math.floor(Math.random() * epics.length)];
      }
    } else if (s === 2 && chest.guaranteedRare > 0) {
      const rares = eligibleCards.filter((c) => c.rarity === 'rare' && !pullsMap.has(c.id));
      if (rares.length > 0) {
        chosen = rares[Math.floor(Math.random() * rares.length)];
      }
    } else {
      const unused = eligibleCards.filter((c) => !pullsMap.has(c.id));
      if (unused.length > 0) {
        chosen = unused[Math.floor(Math.random() * unused.length)];
      }
    }

    const owned = data.collection[chosen.id] || { level: 1, copies: 0, unlocked: false };
    const wasLocked = !owned.unlocked;
    owned.unlocked = true;
    owned.copies += count;
    data.collection[chosen.id] = owned;

    const prev = pullsMap.get(chosen.id);
    if (prev) {
      prev.count += count;
    } else {
      pullsMap.set(chosen.id, { count, isNewUnlock: wasLocked });
    }
    remainingCards -= count;
  }

  data.stats.chestsOpened += 1;
  saveData(data);

  return {
    chest,
    goldEarned,
    cards: Array.from(pullsMap.entries()).map(([cardId, info]) => ({
      cardId,
      count: info.count,
      isNewUnlock: info.isNewUnlock,
    })),
  };
}

export function applyMatchOutcome(
  data: PlayerSaveData,
  winner: 'player' | 'enemy' | 'draw',
  playerCrowns: number,
  enemyCrowns: number,
  practiceMode: boolean,
  arenaIndex: number,
  difficulty: PlayerSaveData['settings']['difficulty'],
  playerStats: MatchSummary['playerStats'],
  cardPlayCounts: Record<string, number>
): { trophyDelta: number; goldEarned: number; chestEarned: ChestInstance | null } {
  data.stats.matchesPlayed += 1;
  data.stats.towersDestroyed += playerCrowns;
  data.stats.totalCardsPlayed += playerStats.cardsPlayed;
  data.stats.totalAetherSpent += playerStats.aetherSpent;

  for (const [cardId, cnt] of Object.entries(cardPlayCounts)) {
    data.stats.cardUsageCounts[cardId] = (data.stats.cardUsageCounts[cardId] || 0) + cnt;
  }

  let trophyDelta = 0;
  let goldEarned = 0;
  let chestEarned: ChestInstance | null = null;

  const diffMult = difficulty === 'hard' ? 1.3 : difficulty === 'normal' ? 1.0 : 0.8;

  if (winner === 'player') {
    data.stats.wins += 1;
    if (playerCrowns >= 3) {
      data.stats.threeCrownWins += 1;
    }
    if (!practiceMode) {
      trophyDelta = Math.round((36 + playerCrowns * 6) * diffMult);
      data.trophies += trophyDelta;
      if (data.trophies > data.stats.highestTrophies) {
        data.stats.highestTrophies = data.trophies;
      }
      // Yeni arena açıldıysa otomatik olarak en yüksek açılan arenaya geçir
      const unlockedIdx = getHighestUnlockedArenaIndex(data.trophies);
      if (unlockedIdx > data.selectedArenaIndex) {
        data.selectedArenaIndex = unlockedIdx;
      }
    }

    goldEarned = Math.round((75 + playerCrowns * 25) * diffMult);
    data.gold += goldEarned;

    // Sandık slotunda yer varsa (maks 4) zafer sandığı kazandır
    if (data.chests.length < 4) {
      const roll = Math.random();
      let tier: ChestTier = 'wooden';
      if (playerCrowns === 3 && roll > 0.55) {
        tier = 'royal_aether';
      } else if (roll > 0.72) {
        tier = 'obsidian';
      } else if (roll > 0.32) {
        tier = 'arcane';
      }
      chestEarned = createChest(tier, arenaIndex);
      data.chests.push(chestEarned);
    }
  } else if (winner === 'enemy') {
    data.stats.losses += 1;
    if (!practiceMode && data.trophies > 0) {
      const loss = Math.round(18 * (difficulty === 'easy' ? 1.1 : difficulty === 'hard' ? 0.75 : 1.0));
      trophyDelta = -Math.min(data.trophies, loss);
      data.trophies += trophyDelta;
    }
    goldEarned = 20 + playerCrowns * 10;
    data.gold += goldEarned;
  } else {
    data.stats.draws += 1;
    goldEarned = 35 + playerCrowns * 12;
    data.gold += goldEarned;
  }

  saveData(data);
  return { trophyDelta, goldEarned, chestEarned };
}
