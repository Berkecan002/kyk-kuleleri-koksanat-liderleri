export type Team = 'player' | 'enemy';

export type Rarity = 'common' | 'rare' | 'epic' | 'legendary';

export type CardCategory =
  | 'melee'
  | 'ranged'
  | 'air'
  | 'tank'
  | 'swarm'
  | 'support'
  | 'splash'
  | 'building'
  | 'spell'
  | 'special';

export type CardType = 'troop' | 'building' | 'spell';

export type TargetPreference =
  | 'ground'
  | 'air_ground'
  | 'buildings'
  | 'allies'
  | 'area_any';

export type Difficulty = 'easy' | 'normal' | 'hard';

export type SpecialAbilityId =
  | 'first_hit_guard'      // Demir Muhafız: ilk darbe %35 hasar azaltma
  | 'shadow_blink'         // Gölge Suikastçı: hedefe gölge sıçraması + 2.2x kritik vuruş
  | 'lance_charge'         // Mızraklı Süvari: koşunca hızlanır ve çift hasar + itme vurur
  | 'blood_rage'           // Vahşi Berserker: %50 altı canda yüksek saldırı/hareket hızı
  | 'frost_slow'           // Buzul Büyücüsü: alanı yavaşlatan buz darbesi
  | 'cannon_recoil'        // Arkan Topçusu: ağır gülle + geri tepme
  | 'death_bomb'           // Fırtına Zeplini: yıkılınca saatli bomba bırakır
  | 'phoenix_rebirth'      // Anka Kuşu: ölünce yumurtadan yeniden doğar
  | 'golem_split'          // Kadim Kaya Golemi: ölünce patlar ve 2 Kaya Golemcik çıkarır
  | 'leap_slam'            // Obsidyen Şövalye: iniş şoku + uzaktaki hedefe sıçrayıp ezme
  | 'armor_shield'         // Kalkanlı Muhafız Dev & Kraliyet Mızrakçıları: ayrı kalkan katmanı
  | 'holy_heal_aura'       // Işık Rahibesi: vuruşta ve çevresinde dostları iyileştirir
  | 'bard_haste_aura'      // Savaş Ozanı: yakındaki dostlara hız halesi verir
  | 'necro_summon'         // Ruh Çağıran: periyodik Kemik Savaşçısı çağırır
  | 'whirlwind_360'        // Kasırga Baltacısı: 360 derece dairesel alan vuruşu
  | 'rolling_boulder'      // Kaya Atıcı Trol: doğrusal yuvarlanan ve iten kaya
  | 'ramp_laser'           // Güneş Dikilitaşı: hedef üzerinde katlanan yakıcı ışın
  | 'siege_mortar'         // Havan Bataryası: çok uzun menzil + yakın kör nokta
  | 'ember_spawner'        // Mekanik Kovan: periyodik Kor Böceği üretir
  | 'kamikaze_blast'       // Kor Böceği (üretilen): hedefe atılıp patlar
  | 'spell_meteor'         // Göktaşı Yağmuru: yüksek alan hasarı + geri savurma
  | 'spell_zap'            // Yıldırım Darbesi: anlık hasar + 0.8sn sersemletme
  | 'spell_haste_dome'     // Zaman ve Öfke Mührü: dostlara hız + yenilenme alanı
  | 'spell_freeze'         // Buzul Hapsi: düşman birlik ve kuleleri 3.8sn dondurur
  | 'none';

export interface CardDefinition {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  abilityTitle: string;
  abilityDesc: string;
  category: CardCategory;
  categoryLabel: string;
  type: CardType;
  rarity: Rarity;
  cost: number; // Öz maliyeti (1..10)
  hp: number; // Seviye 1 baz can (büyülerde 0)
  shieldHp?: number; // Kalkan canı varsa
  damage: number; // Seviye 1 baz hasar (veya büyü hasarı)
  crownTowerDamageRatio?: number; // Büyülerde kule hasar çarpanı
  attackSpeed: number; // Saniyede vuruş veya vuruş aralığı: saniyede vuruş (attacks per sec) değil, attackInterval (saniye) kullanalım veya ikisini netleştirelim -> attackIntervalSec
  attackInterval: number; // İki saldırı arası süre (sn)
  moveSpeed: number; // Birim/sn (0 = bina/büyü)
  moveSpeedLabel: 'Yok' | 'Yavaş' | 'Orta' | 'Hızlı' | 'Çok Hızlı';
  range: number; // Saldırı menzili (metre)
  minRange?: number; // Havan gibi kör noktalı birimler için minimum menzil
  splashRadius: number; // 0 = tek hedef, >0 = alan yarıçapı
  spellRadius?: number; // Büyü etki yarıçapı
  spellDuration?: number; // Alan büyüsü süresi
  lifetime?: number; // Binalar için yaşam süresi (sn)
  spawnCount: number; // Kart oynandığında çıkan birim adedi
  spawnSpread?: number; // Çoklu birim yayılım yarıçapı
  isFlying: boolean;
  targetPref: TargetPreference;
  targetLabel: string;
  mass: number; // Çarpışma ağırlığı
  radius: number; // Fiziksel yarıçap
  projectileType?: 'arrow' | 'bullet' | 'frost' | 'cannon' | 'fireball' | 'holy' | 'sonic' | 'dark' | 'boulder' | 'mortar' | 'bomb' | 'emerald_fire' | 'laser';
  projectileSpeed?: number;
  specialAbility: SpecialAbilityId;
  visualTheme: {
    primary: string;
    secondary: string;
    accent: string;
    glow: string;
  };
  unlockArena: number; // 0 = başlangıç, 1 = Arena 2, 2 = Arena 3
}

export interface ArenaDefinition {
  id: string;
  index: number;
  name: string;
  subtitle: string;
  description: string;
  requiredTrophies: number;
  skyTopColor: string;
  skyBottomColor: string;
  fogColor: string;
  groundPlayerColor: string;
  groundEnemyColor: string;
  pathColor: string;
  riverType: 'aether_water' | 'molten_lava' | 'aurora_ice';
  ambientColor: string;
  ambientIntensity: number;
  sunColor: string;
  sunIntensity: number;
  accentColor: string;
}

export type ChestTier = 'wooden' | 'arcane' | 'obsidian' | 'royal_aether';

export interface ChestInstance {
  id: string;
  tier: ChestTier;
  name: string;
  arenaIndex: number;
  goldMin: number;
  goldMax: number;
  cardCount: number;
  guaranteedRare: number;
  guaranteedEpic: number;
}

export interface ChestRewardResult {
  chest: ChestInstance;
  goldEarned: number;
  cards: Array<{
    cardId: string;
    count: number;
    isNewUnlock: boolean;
  }>;
}

export interface OwnedCardState {
  level: number; // 1..10
  copies: number; // Yükseltme için biriken kart kopyası
  unlocked: boolean;
}

export interface SavedDeck {
  id: string;
  name: string;
  cardIds: string[]; // Tam 8 kart
}

export interface PlayerStats {
  matchesPlayed: number;
  wins: number;
  losses: number;
  draws: number;
  threeCrownWins: number;
  towersDestroyed: number;
  totalCardsPlayed: number;
  totalAetherSpent: number;
  highestTrophies: number;
  chestsOpened: number;
  cardUsageCounts: Record<string, number>;
}

export interface GameSettings {
  masterVolume: number; // 0..1
  sfxVolume: number; // 0..1
  musicVolume: number; // 0..1
  muted: boolean;
  quality: 'high' | 'medium';
  showDamageNumbers: boolean;
  difficulty: Difficulty;
}

export interface PlayerSaveData {
  version: number;
  playerName: string;
  trophies: number;
  gold: number;
  selectedArenaIndex: number;
  practiceMode: boolean;
  activeDeckIndex: number;
  decks: SavedDeck[];
  collection: Record<string, OwnedCardState>;
  chests: ChestInstance[];
  stats: PlayerStats;
  settings: GameSettings;
}

export interface ActiveEntity {
  uid: number;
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
  y: number;
  vx: number;
  vz: number;
  facing: number; // Radyan açı
  radius: number;
  mass: number;

  hp: number;
  maxHp: number;
  shieldHp: number;
  maxShieldHp: number;
  damage: number;
  attackInterval: number;
  baseMoveSpeed: number;
  range: number;
  minRange: number;
  splashRadius: number;
  targetPref: TargetPreference;
  specialAbility: SpecialAbilityId;
  projectileType?: CardDefinition['projectileType'];
  projectileSpeed: number;

  // Durum değişkenleri
  attackCooldown: number;
  windupTimer: number;
  pendingTargetUid: number | null;
  targetUid: number | null;
  retargetTimer: number;

  // Özel yetenek sayaçları
  firstHitGuardActive: boolean;
  shadowBlinkReady: boolean;
  chargeRunTime: number;
  isCharged: boolean;
  leapCooldown: number;
  isLeaping: boolean;
  leapStartX: number;
  leapStartZ: number;
  leapTargetX: number;
  leapTargetZ: number;
  leapProgress: number;
  phoenixRebornUsed: boolean;
  summonTimer: number;
  rampTargetUid: number | null;
  rampDuration: number;
  lifetimeRemaining: number;
  maxLifetime: number;

  // Güçlendirme / Zayıflatma (Buff / Debuff)
  stunTimer: number;
  freezeTimer: number;
  slowTimer: number;
  hasteTimer: number;
  bardAuraTimer: number;
  hitFlashTimer: number;

  // Animasyon durumları
  animState: 'idle' | 'walk' | 'attack' | 'cast' | 'leap' | 'stunned' | 'dying';
  animTime: number;
  attackAnimProgress: number;
  dead: boolean;
  deathTimer: number;
}

export interface ActiveProjectile {
  uid: number;
  team: Team;
  sourceUid: number;
  sourceCardId: string;
  type: NonNullable<CardDefinition['projectileType']> | 'tower_bolt' | 'king_bolt' | 'meteor';
  x: number;
  y: number;
  z: number;
  startX: number;
  startY: number;
  startZ: number;
  targetX: number;
  targetY: number;
  targetZ: number;
  targetUid: number | null;
  speed: number;
  arcHeight: number;
  progress: number;
  totalDist: number;
  damage: number;
  crownTowerDamageRatio: number;
  splashRadius: number;
  appliesSlow: boolean;
  appliesHealPulse: boolean;
  isRollingBoulder: boolean;
  dirX: number;
  dirZ: number;
  traveledDist: number;
  maxTravelDist: number;
  hitSet: Set<number>;
  done: boolean;
}

export interface ActiveZone {
  uid: number;
  team: Team;
  type: 'haste_dome' | 'freeze_zone';
  x: number;
  z: number;
  radius: number;
  remaining: number;
  duration: number;
  healTickTimer: number;
}

export interface BattleEvent {
  type:
    | 'deploy'
    | 'attack'
    | 'hit'
    | 'kill'
    | 'tower_awake'
    | 'tower_destroyed'
    | 'spell_cast'
    | 'floating_text'
    | 'explosion'
    | 'heal_pulse'
    | 'phase_change'
    | 'match_end';
  team?: Team;
  x: number;
  y: number;
  z: number;
  radius?: number;
  text?: string;
  color?: string;
  cardId?: string;
  soundId?: string;
  value?: number;
}

export interface SideDeckRuntime {
  aether: number;
  hand: string[]; // 4 aktif kart
  drawQueue: string[]; // Kalan 4 kart kuyruğu
  cardsPlayed: number;
  aetherSpent: number;
  damageDealtToTowers: number;
  damageDealtTotal: number;
  unitsLost: number;
  unitsKilled: number;
  cardPlayCounts: Record<string, number>;
  cardDamageTotals: Record<string, number>;
}

export type MatchPhase = 'countdown' | 'normal' | 'double_aether' | 'overtime' | 'tiebreaker' | 'ended';

export interface MatchSummary {
  winner: Team | 'draw';
  reason: string;
  playerCrowns: number;
  enemyCrowns: number;
  durationSec: number;
  difficulty: Difficulty;
  arenaIndex: number;
  practiceMode: boolean;
  trophyDelta: number;
  goldEarned: number;
  chestEarned: ChestInstance | null;
  playerStats: {
    cardsPlayed: number;
    aetherSpent: number;
    towerDamage: number;
    totalDamage: number;
    unitsKilled: number;
    mvpCardId: string | null;
    mvpCardDamage: number;
  };
  enemyStats: {
    cardsPlayed: number;
    aetherSpent: number;
    towerDamage: number;
    totalDamage: number;
  };
}
