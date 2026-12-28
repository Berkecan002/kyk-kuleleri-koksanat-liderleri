import * as THREE from 'three';
import { soundEngine } from '../core/audio';
import { clampToArena, levelStatScale, TOWER_POSITIONS } from '../core/math';
import {
  applyMatchOutcome,
  canUpgradeCard,
  getAverageDeckCost,
  getHighestUnlockedArenaIndex,
  loadSaveData,
  openChest,
  resetSaveData,
  saveData,
  upgradeCard,
} from '../core/storage';
import { ARENAS } from '../data/arenas';
import {
  CARD_MAP,
  CARDS,
  CATEGORY_NAMES_TR,
  getUpgradeRequirements,
  RARITY_NAMES_TR,
} from '../data/cards';
import { updateModelRigAnimation } from '../rendering/animations';
import { Arena3DScene } from '../rendering/arenas3d';
import { buildCardModel, buildTowerModel, UnitModelRig } from '../rendering/models';
import { generateAllCardPortraits, getCardPortrait } from '../rendering/portraits';
import { VFXManager } from '../rendering/vfx';
import { BattleEngine } from '../simulation/battleEngine';
import { buildOpponentDeck, OpponentAI } from '../simulation/opponentAI';
import {
  ActiveEntity,
  BattleEvent,
  CardCategory,
  ChestRewardResult,
  Difficulty,
  MatchSummary,
  PlayerSaveData,
} from '../types/game';

type ScreenId = 'home' | 'collection' | 'arenas' | 'battle';

interface HandSlotDOM {
  root: HTMLDivElement;
  inner: HTMLDivElement;
  cardId: string;
}

export class GameApp {
  private save: PlayerSaveData;
  private arena3d: Arena3DScene;
  private vfx: VFXManager;
  private entitiesGroup: THREE.Group;
  private menuShowcaseTowersGroup: THREE.Group;
  private entityRigs = new Map<number, UnitModelRig>();
  private entityBars = new Map<number, { root: HTMLDivElement; hpFill: HTMLDivElement; shieldTrack: HTMLDivElement; shieldFill: HTMLDivElement; numEl: HTMLDivElement | null }>();

  private uiRoot: HTMLElement;
  private worldOverlay: HTMLElement;
  private screen: ScreenId = 'home';

  // Koleksiyon & Deste Durumu
  private activeCategoryFilter: CardCategory | 'all' = 'all';
  private pendingSwapCardId: string | null = null;

  // Savaş Durumu
  private engine: BattleEngine | null = null;
  private opponentAI: OpponentAI | null = null;
  private paused = false;
  private selectedHandSlot: number | null = null;
  private pointerWorldPos: { x: number; z: number } = { x: 0, z: 6 };
  private isDraggingCard = false;
  private dragSlotIndex: number | null = null;
  private dragStartPos = { x: 0, y: 0 };
  private dragGhostEl: HTMLDivElement | null = null;

  // Savaş HUD Kalıcı Elemanları
  private hudRefs: {
    clockBox: HTMLElement;
    clockTime: HTMLElement;
    clockPhase: HTMLElement;
    banner: HTMLElement;
    aetherOrb: HTMLElement;
    aetherFill: HTMLElement;
    handSlots: HandSlotDOM[];
    nextCardContainer: HTMLElement;
    lastNextCardId: string;
    playerCrowns: HTMLElement[];
    enemyCrowns: HTMLElement[];
  } | null = null;
  private bannerTimeout: number | null = null;

  // Modal Katmanı
  private modalEl: HTMLElement | null = null;

  private lastFrameTime = performance.now();
  private totalAppElapsed = 0;

  constructor(appContainer: HTMLElement) {
    this.save = loadSaveData();
    soundEngine.applySettings(this.save.settings);

    appContainer.innerHTML = `
      <div id="canvas-container"></div>
      <div id="world-overlay"></div>
      <div id="ui-root"></div>
    `;

    const canvasContainer = document.getElementById('canvas-container')!;
    this.worldOverlay = document.getElementById('world-overlay')!;
    this.uiRoot = document.getElementById('ui-root')!;

    this.arena3d = new Arena3DScene(canvasContainer);
    this.arena3d.setShadowQuality(this.save.settings.quality);
    this.vfx = new VFXManager(this.arena3d.scene);

    this.entitiesGroup = new THREE.Group();
    this.arena3d.scene.add(this.entitiesGroup);

    this.menuShowcaseTowersGroup = new THREE.Group();
    this.arena3d.scene.add(this.menuShowcaseTowersGroup);

    // 33 Kartın tamamı için 3D stüdyo portrelerini hazırla
    generateAllCardPortraits();

    this.loadShowcaseArena(this.save.selectedArenaIndex);
    this.bindGlobalInputs();
    this.renderScreen('home');

    window.addEventListener('resize', () => {
      this.arena3d.resize(window.innerWidth, window.innerHeight);
    });

    requestAnimationFrame((t) => this.loop(t));
  }

  private loadShowcaseArena(arenaIndex: number): void {
    this.arena3d.loadArena(arenaIndex);
    while (this.menuShowcaseTowersGroup.children.length > 0) {
      this.menuShowcaseTowersGroup.remove(this.menuShowcaseTowersGroup.children[0]);
    }
    this.menuShowcaseTowersGroup.visible = true;

    for (const team of ['player', 'enemy'] as const) {
      const pos = TOWER_POSITIONS[team];
      const rot = team === 'player' ? Math.PI : 0;
      for (const side of ['left', 'right'] as const) {
        const t = buildTowerModel(team, false);
        t.root.position.set(pos[side].x, 0, pos[side].z);
        t.root.rotation.y = rot;
        this.menuShowcaseTowersGroup.add(t.root);
      }
      const k = buildTowerModel(team, true);
      k.root.position.set(pos.king.x, 0, pos.king.z);
      k.root.rotation.y = rot;
      this.menuShowcaseTowersGroup.add(k.root);
    }
  }

  private bindGlobalInputs(): void {
    // Klavye kısayolları: 1, 2, 3, 4 kart seçimi; ESC duraklatma
    window.addEventListener('keydown', (e) => {
      if (this.screen !== 'battle' || !this.engine) return;

      if (e.key === 'Escape') {
        e.preventDefault();
        if (this.engine.phase !== 'ended') {
          this.togglePauseMenu();
        }
        return;
      }

      if (this.paused || this.engine.phase === 'ended') return;

      if (e.key === '1' || e.key === '2' || e.key === '3' || e.key === '4') {
        const slot = Number(e.key) - 1;
        this.selectHandSlot(this.selectedHandSlot === slot ? null : slot);
      }
    });

    // Sağ tık ile kart seçimini iptal et
    window.addEventListener('contextmenu', (e) => {
      if (this.screen === 'battle') {
        e.preventDefault();
        if (this.selectedHandSlot !== null || this.isDraggingCard) {
          this.cancelDragAndSelection(true);
        }
      }
    });

    // Fare hareketi: 3D savaş alanı üzerinde yerleştirme önizlemesi ve sürükle-bırak takibi
    window.addEventListener('pointermove', (e) => {
      if (this.screen !== 'battle' || !this.engine || this.paused) return;

      const world = this.arena3d.screenToWorld(e.clientX, e.clientY);
      if (world) {
        this.pointerWorldPos = clampToArena(world.x, world.z, 0.8);
      }

      if (this.dragSlotIndex !== null) {
        const dist = Math.hypot(e.clientX - this.dragStartPos.x, e.clientY - this.dragStartPos.y);
        if (!this.isDraggingCard && dist > 9) {
          this.isDraggingCard = true;
          this.selectedHandSlot = this.dragSlotIndex;
          this.createDragGhost(this.engine.playerDeck.hand[this.dragSlotIndex]);
        }
        if (this.isDraggingCard && this.dragGhostEl) {
          this.dragGhostEl.style.left = `${e.clientX}px`;
          this.dragGhostEl.style.top = `${e.clientY}px`;
        }
      }
    });

    // Sürükle-bırak tamamlandığında
    window.addEventListener('pointerup', (e) => {
      if (this.screen !== 'battle' || !this.engine || this.paused) return;

      if (this.dragSlotIndex !== null) {
        const slot = this.dragSlotIndex;
        const wasDragging = this.isDraggingCard;
        this.dragSlotIndex = null;
        this.isDraggingCard = false;
        this.removeDragGhost();

        if (wasDragging) {
          // Alt HUD panelinin üstüne geri bırakıldıysa iptal et, sahaya bırakıldıysa yerleştir
          const overDock = (e.target as HTMLElement | null)?.closest('.battle-bottom-dock');
          if (!overDock) {
            const world = this.arena3d.screenToWorld(e.clientX, e.clientY);
            if (world) {
              const clamped = clampToArena(world.x, world.z, 0.8);
              this.tryDeploySlotAt(slot, clamped.x, clamped.z);
            }
          }
          return;
        }
      }
    });

    // Savaş alanı 3D canvas üzerine tıklayarak seçili kartı yerleştirme
    this.arena3d.renderer.domElement.addEventListener('pointerdown', (e) => {
      if (this.screen !== 'battle' || !this.engine || this.paused) return;
      if (e.button === 2) {
        this.cancelDragAndSelection(true);
        return;
      }
      if (e.button !== 0) return;

      if (this.selectedHandSlot !== null) {
        const world = this.arena3d.screenToWorld(e.clientX, e.clientY);
        if (world) {
          const clamped = clampToArena(world.x, world.z, 0.8);
          this.tryDeploySlotAt(this.selectedHandSlot, clamped.x, clamped.z);
        }
      }
    });
  }

  private createDragGhost(cardId: string): void {
    this.removeDragGhost();
    const card = CARD_MAP[cardId];
    if (!card) return;
    const div = document.createElement('div');
    div.className = `game-card rarity-${card.rarity} drag-card-ghost`;
    div.innerHTML = `
      <div class="card-cost-gem"><span>${card.cost}</span></div>
      <img class="card-portrait" src="${getCardPortrait(card.id)}" alt="${card.name}" />
      <div class="card-footer"><div class="card-title">${card.name}</div></div>
    `;
    document.body.appendChild(div);
    this.dragGhostEl = div;
  }

  private removeDragGhost(): void {
    if (this.dragGhostEl) {
      this.dragGhostEl.remove();
      this.dragGhostEl = null;
    }
  }

  private selectHandSlot(slot: number | null): void {
    this.selectedHandSlot = slot;
    if (slot !== null) {
      soundEngine.play('card_select');
    }
  }

  private cancelDragAndSelection(playSound = false): void {
    this.selectedHandSlot = null;
    this.dragSlotIndex = null;
    this.isDraggingCard = false;
    this.removeDragGhost();
    this.arena3d.updatePlacementPreview(null, 0, 0, false, false, false);
    if (playSound) soundEngine.play('card_cancel');
  }

  private tryDeploySlotAt(slot: number, x: number, z: number): void {
    if (!this.engine) return;
    const cardId = this.engine.playerDeck.hand[slot];
    const card = CARD_MAP[cardId];
    if (!card) return;

    if (this.engine.playerDeck.aether < card.cost) {
      soundEngine.play('card_error');
      this.spawnFloatingScreenToast(x, 0.8, z, 'YETERSİZ ÖZ!', '#f43f5e');
      return;
    }

    const ok = this.engine.playCard('player', slot, x, z);
    if (ok) {
      this.selectedHandSlot = null;
      this.arena3d.updatePlacementPreview(null, 0, 0, false, false, false);
    } else {
      soundEngine.play('card_error');
      this.spawnFloatingScreenToast(x, 0.8, z, 'GEÇERSİZ BÖLGE!', '#f43f5e');
    }
  }

  private spawnFloatingScreenToast(worldX: number, worldY: number, worldZ: number, text: string, color: string): void {
    const pt = this.arena3d.worldToScreen(worldX, worldY, worldZ);
    if (!pt.visible) return;
    const el = document.createElement('div');
    el.className = 'floating-combat-text';
    el.style.left = `${pt.x}px`;
    el.style.top = `${pt.y}px`;
    el.style.color = color;
    el.textContent = text;
    this.worldOverlay.appendChild(el);
    window.setTimeout(() => el.remove(), 880);
  }

  // ==================== EKRAN YÖNETİMİ ====================
  public renderScreen(next: ScreenId): void {
    this.screen = next;
    this.closeModal();
    this.hudRefs = null;
    this.clearWorldBars();

    if (next !== 'battle') {
      soundEngine.stopArenaAmbience();
      this.menuShowcaseTowersGroup.visible = true;
      // Menü kamerası açısı
      this.arena3d.updatePlacementPreview(null, 0, 0, false, false, false);
    }

    if (next === 'home') {
      this.renderHomeScreen();
    } else if (next === 'collection') {
      this.renderCollectionScreen();
    } else if (next === 'arenas') {
      this.renderArenasScreen();
    } else if (next === 'battle') {
      this.renderBattleHUD();
    }
  }

  private renderTopBar(activeTab: 'home' | 'collection' | 'arenas'): string {
    return `
      <header class="top-bar">
        <div class="brand-block">
          <div class="brand-crest">KYK</div>
          <div>
            <h1 class="brand-title">KYK KULELERİ: Köksanat Liderleri</h1>
            <div class="brand-sub">3D Gerçek Zamanlı Strateji ve Kule Savunması</div>
          </div>
        </div>

        <nav class="nav-tabs">
          <button class="nav-tab ${activeTab === 'home' ? 'active' : ''}" data-nav="home">Savaş Meydanı</button>
          <button class="nav-tab ${activeTab === 'collection' ? 'active' : ''}" data-nav="collection">Deste & Koleksiyon</button>
          <button class="nav-tab ${activeTab === 'arenas' ? 'active' : ''}" data-nav="arenas">Arenalar</button>
        </nav>

        <div class="currency-strip">
          <div class="stat-pill trophy" title="Kupa Puanı">🏆 <span>${this.save.trophies}</span></div>
          <div class="stat-pill gold" title="Oyun İçi Altın">🪙 <span>${this.save.gold}</span></div>
          <button class="btn" id="btn-open-stats" title="Oyuncu İstatistikleri">📊 İstatistik</button>
          <button class="btn" id="btn-open-settings" title="Ayarlar">⚙️ Ayarlar</button>
        </div>
      </header>
    `;
  }

  private bindTopBarEvents(): void {
    this.uiRoot.querySelectorAll<HTMLElement>('[data-nav]').forEach((btn) => {
      btn.addEventListener('click', () => {
        soundEngine.play('ui_click');
        const target = btn.dataset.nav as ScreenId;
        this.pendingSwapCardId = null;
        this.renderScreen(target);
      });
    });

    document.getElementById('btn-open-stats')?.addEventListener('click', () => {
      soundEngine.play('ui_click');
      this.openStatsModal();
    });

    document.getElementById('btn-open-settings')?.addEventListener('click', () => {
      soundEngine.play('ui_click');
      this.openSettingsModal();
    });
  }

  private renderCardTileHTML(cardId: string, opts?: { showUpgradeBar?: boolean; highlightSwap?: boolean }): string {
    const card = CARD_MAP[cardId];
    if (!card) return '';
    const owned = this.save.collection[cardId] || { level: 1, copies: 0, unlocked: false };
    const req = getUpgradeRequirements(owned.level, card.rarity);
    const upgradable = canUpgradeCard(this.save, cardId);
    const copyPct = req ? Math.min(100, Math.round((owned.copies / req.copies) * 100)) : 100;

    return `
      <div class="game-card rarity-${card.rarity} ${!owned.unlocked ? 'locked' : ''} ${opts?.highlightSwap ? 'swap-highlight' : ''}" data-card-id="${card.id}">
        <div class="card-cost-gem"><span>${card.cost}</span></div>
        <div class="card-level-tag">${owned.unlocked ? `Sv.${owned.level}` : 'Kilitli'}</div>
        <img class="card-portrait" src="${getCardPortrait(card.id)}" alt="${card.name}" />
        <div class="card-footer">
          <div class="card-title">${card.name}</div>
          ${
            opts?.showUpgradeBar && owned.unlocked
              ? `<div class="card-upgrade-bar"><div class="card-upgrade-fill ${upgradable ? 'ready' : ''}" style="width:${copyPct}%"></div></div>`
              : ''
          }
        </div>
      </div>
    `;
  }

  // ==================== 1. ANA MENÜ ====================
  private renderHomeScreen(): void {
    const activeDeck = this.save.decks[this.save.activeDeckIndex] || this.save.decks[0];
    const avgCost = getAverageDeckCost(activeDeck.cardIds);
    const arena = ARENAS[this.save.selectedArenaIndex] || ARENAS[0];
    const diff = this.save.settings.difficulty;

    const chestSlotsHTML = [0, 1, 2, 3]
      .map((i) => {
        const chest = this.save.chests[i];
        if (!chest) {
          return `
            <div class="chest-slot">
              <div style="font-size:1.3rem;opacity:0.35">🔒</div>
              <div style="font-size:0.78rem;color:var(--text-muted)">Boş Sandık Yuvası</div>
              <div style="font-size:0.7rem;opacity:0.6">Zafer kazanarak doldur</div>
            </div>
          `;
        }
        return `
          <div class="chest-slot filled" data-chest-id="${chest.id}">
            <div class="chest-visual-box ${chest.tier}"></div>
            <div style="font-size:0.82rem;font-weight:800;color:#fef08a">${chest.name}</div>
            <div style="font-size:0.72rem;color:#4ade80;font-weight:800">Hemen Aç! (${chest.cardCount} Kart)</div>
          </div>
        `;
      })
      .join('');

    const unlockedCount = Object.values(this.save.collection).filter((c) => c.unlocked).length;

    this.uiRoot.innerHTML = `
      <div class="menu-shell">
        ${this.renderTopBar('home')}

        <div class="home-grid">
          <!-- Sol Panel: Aktif Savaş Destesi -->
          <section class="glass-panel">
            <h2 class="panel-heading">
              <span>Aktif Savaş Destesi</span>
              <span style="color:#fde047">Ort. ${avgCost} Öz</span>
            </h2>
            <div class="deck-slots-tabs">
              ${this.save.decks
                .map(
                  (d, idx) =>
                    `<button class="deck-slot-btn ${idx === this.save.activeDeckIndex ? 'active' : ''}" data-quick-deck="${idx}">Deste ${idx + 1}</button>`
                )
                .join('')}
            </div>
            <div class="mini-deck-grid" style="margin-bottom:14px">
              ${activeDeck.cardIds.map((id) => this.renderCardTileHTML(id, { showUpgradeBar: true })).join('')}
            </div>
            <div style="margin-top:auto;display:flex;justify-content:space-between;align-items:center;gap:10px">
              <span style="font-size:0.8rem;color:var(--text-muted)">Koleksiyon: <b>${unlockedCount}/${CARDS.length}</b> Kart</span>
              <button class="btn btn-cyan" id="btn-goto-deck">Desteyi Düzenle</button>
            </div>
          </section>

          <!-- Merkez Panel: Arena & Savaş Başlatma -->
          <section class="center-stage">
            <div class="arena-banner-card" id="btn-change-arena">
              <div class="arena-tag">${this.save.practiceMode ? 'ANTRENMAN MODU (KUPASIZ)' : `ARENA ${arena.index + 1} • KUPA SAVAŞI`}</div>
              <div class="arena-name-lg">${arena.name}</div>
              <div style="font-size:0.84rem;color:var(--text-muted)">${arena.subtitle} — Değiştirmek için tıkla</div>
            </div>

            <div style="display:flex;flex-direction:column;align-items:center;gap:14px;margin:auto 0">
              <div style="font-size:0.82rem;font-weight:800;color:#cbd5e1;letter-spacing:0.05em">RAKİP YAPAY ZEKÂ ZORLUĞU</div>
              <div class="difficulty-selector">
                <button class="diff-btn easy ${diff === 'easy' ? 'active' : ''}" data-diff="easy">Kolay</button>
                <button class="diff-btn normal ${diff === 'normal' ? 'active' : ''}" data-diff="normal">Normal</button>
                <button class="diff-btn hard ${diff === 'hard' ? 'active' : ''}" data-diff="hard">Zor</button>
              </div>
              <div style="font-size:0.78rem;color:var(--text-muted);max-width:420px">
                ${
                  diff === 'easy'
                    ? 'Temel mekanikleri öğrenmek için daha sakin tepki veren rakip komutan.'
                    : diff === 'normal'
                    ? 'Tehditleri analiz eden, karşı hamle ve tank kombinasyonları kuran dengeli stratejist.'
                    : 'Merkez savunma çekişleri, büyü zamanlaması ve zayıf kule baskısı uygulayan usta yapay zekâ!'
                }
              </div>

              <button class="btn btn-primary btn-battle" id="btn-start-battle">⚔️ Savaşa Başla!</button>
            </div>

            <div style="font-size:0.78rem;color:var(--text-muted)">
              Normal Süre: <b>3:00</b> • Son Dakika: <b>2x Öz Akışı</b> • Beraberlikte: <b>Ani Ölüm Uzatması</b>
            </div>
          </section>

          <!-- Sağ Panel: Savaş Sandıkları -->
          <section class="glass-panel">
            <h2 class="panel-heading">
              <span>Ganimet Sandıkları</span>
              <span>${this.save.chests.length}/4</span>
            </h2>
            <div class="chest-slots">
              ${chestSlotsHTML}
            </div>
            <div style="margin-top:12px;font-size:0.78rem;color:var(--text-muted);line-height:1.4">
              Maç kazanarak yeni sandıklar, altın ve kupa elde et. Sandıkları bekleme süresi olmadan hemen açabilirsin!
            </div>
          </section>
        </div>
      </div>
    `;

    this.bindTopBarEvents();

    this.uiRoot.querySelectorAll<HTMLElement>('[data-quick-deck]').forEach((btn) => {
      btn.addEventListener('click', () => {
        soundEngine.play('ui_click');
        this.save.activeDeckIndex = Number(btn.dataset.quickDeck);
        saveData(this.save);
        this.renderHomeScreen();
      });
    });

    this.uiRoot.querySelectorAll<HTMLElement>('.mini-deck-grid [data-card-id]').forEach((el) => {
      el.addEventListener('click', () => {
        soundEngine.play('ui_click');
        this.openCardDetailModal(el.dataset.cardId!);
      });
    });

    document.getElementById('btn-goto-deck')?.addEventListener('click', () => {
      soundEngine.play('ui_click');
      this.renderScreen('collection');
    });

    document.getElementById('btn-change-arena')?.addEventListener('click', () => {
      soundEngine.play('ui_click');
      this.renderScreen('arenas');
    });

    this.uiRoot.querySelectorAll<HTMLElement>('[data-diff]').forEach((btn) => {
      btn.addEventListener('click', () => {
        soundEngine.play('ui_click');
        this.save.settings.difficulty = btn.dataset.diff as Difficulty;
        saveData(this.save);
        this.renderHomeScreen();
      });
    });

    this.uiRoot.querySelectorAll<HTMLElement>('[data-chest-id]').forEach((slotEl) => {
      slotEl.addEventListener('click', () => {
        const chestId = slotEl.dataset.chestId!;
        const reward = openChest(this.save, chestId);
        if (reward) {
          soundEngine.play('chest_open');
          this.renderHomeScreen();
          this.openChestRewardModal(reward);
        }
      });
    });

    document.getElementById('btn-start-battle')?.addEventListener('click', () => {
      soundEngine.play('match_start');
      this.startMatch();
    });
  }

  // ==================== 2. KART KOLEKSİYONU & DESTE OLUŞTURMA EKRANI ====================
  private renderCollectionScreen(): void {
    const activeDeck = this.save.decks[this.save.activeDeckIndex] || this.save.decks[0];
    const avgCost = getAverageDeckCost(activeDeck.cardIds);
    const inDeckSet = new Set(activeDeck.cardIds);

    const categories: Array<{ id: CardCategory | 'all'; label: string }> = [
      { id: 'all', label: `Tümü (${CARDS.length})` },
      { id: 'melee', label: 'Yakın Dövüş' },
      { id: 'ranged', label: 'Uzak Mesafe' },
      { id: 'air', label: 'Hava' },
      { id: 'tank', label: 'Tank' },
      { id: 'swarm', label: 'Sürü' },
      { id: 'support', label: 'Destek & Şifa' },
      { id: 'splash', label: 'Alan Hasarı' },
      { id: 'building', label: 'Savunma Yapısı' },
      { id: 'spell', label: 'Büyü' },
      { id: 'special', label: 'Özel Yetenek' },
    ];

    const filteredCards = CARDS.filter((c) =>
      this.activeCategoryFilter === 'all' ? true : c.category === this.activeCategoryFilter
    ).sort((a, b) => {
      const ua = this.save.collection[a.id]?.unlocked ? 0 : 1;
      const ub = this.save.collection[b.id]?.unlocked ? 0 : 1;
      if (ua !== ub) return ua - ub;
      return a.cost - b.cost;
    });

    this.uiRoot.innerHTML = `
      <div class="menu-shell">
        ${this.renderTopBar('collection')}

        <div class="collection-layout">
          <!-- Sol: 8 Kartlık Savaş Destesi Düzenleyici -->
          <section class="glass-panel">
            <h2 class="panel-heading">
              <span>Savaş Destesi (8 Kart)</span>
              <span style="color:#fde047">Ort. Maliyet: ${avgCost} Öz</span>
            </h2>

            <div class="deck-slots-tabs">
              ${this.save.decks
                .map(
                  (d, idx) =>
                    `<button class="deck-slot-btn ${idx === this.save.activeDeckIndex ? 'active' : ''}" data-deck-slot="${idx}">Deste ${idx + 1}</button>`
                )
                .join('')}
            </div>

            ${
              this.pendingSwapCardId
                ? `
                  <div class="swap-banner">
                    <span><b>${CARD_MAP[this.pendingSwapCardId]?.name}</b> için değiştirilecek yuvaya tıkla:</span>
                    <button class="btn" style="padding:4px 10px;font-size:0.76rem" id="btn-cancel-swap">İptal</button>
                  </div>
                `
                : `<div style="font-size:0.78rem;color:var(--text-muted);margin-bottom:6px">İncelemek, yükseltmek veya destene eklemek için herhangi bir karta tıkla.</div>`
            }

            <div class="active-deck-grid">
              ${activeDeck.cardIds
                .map((id) =>
                  this.renderCardTileHTML(id, {
                    showUpgradeBar: true,
                    highlightSwap: Boolean(this.pendingSwapCardId),
                  })
                )
                .join('')}
            </div>

            <div style="margin-top:auto;display:flex;gap:10px">
              <button class="btn btn-primary" style="flex:1" id="btn-battle-from-deck">⚔️ Bu Desteyle Savaş</button>
            </div>
          </section>

          <!-- Sağ: Tüm Kart Koleksiyonu -->
          <section class="glass-panel" style="min-height:0">
            <div class="filter-bar">
              ${categories
                .map(
                  (cat) =>
                    `<button class="filter-chip ${this.activeCategoryFilter === cat.id ? 'active' : ''}" data-filter="${cat.id}">${cat.label}</button>`
                )
                .join('')}
            </div>

            <div class="collection-scroll">
              ${filteredCards
                .map((c) => {
                  const badge = inDeckSet.has(c.id)
                    ? `<div style="font-size:0.68rem;color:#38bdf8;font-weight:800;text-align:center;margin-top:2px">✓ Destede</div>`
                    : '';
                  return `<div>${this.renderCardTileHTML(c.id, { showUpgradeBar: true })}${badge}</div>`;
                })
                .join('')}
            </div>
          </section>
        </div>
      </div>
    `;

    this.bindTopBarEvents();

    this.uiRoot.querySelectorAll<HTMLElement>('[data-deck-slot]').forEach((btn) => {
      btn.addEventListener('click', () => {
        soundEngine.play('ui_click');
        this.save.activeDeckIndex = Number(btn.dataset.deckSlot);
        this.pendingSwapCardId = null;
        saveData(this.save);
        this.renderCollectionScreen();
      });
    });

    document.getElementById('btn-cancel-swap')?.addEventListener('click', () => {
      soundEngine.play('card_cancel');
      this.pendingSwapCardId = null;
      this.renderCollectionScreen();
    });

    this.uiRoot.querySelectorAll<HTMLElement>('[data-filter]').forEach((chip) => {
      chip.addEventListener('click', () => {
        soundEngine.play('ui_click');
        this.activeCategoryFilter = chip.dataset.filter as CardCategory | 'all';
        this.renderCollectionScreen();
      });
    });

    // Aktif destedeki bir karta tıklandığında: Swap modundaysak değiştir, değilsek detay aç!
    this.uiRoot.querySelectorAll<HTMLElement>('.active-deck-grid [data-card-id]').forEach((el, slotIdx) => {
      el.addEventListener('click', () => {
        const clickedId = el.dataset.cardId!;
        if (this.pendingSwapCardId) {
          if (!activeDeck.cardIds.includes(this.pendingSwapCardId)) {
            activeDeck.cardIds[slotIdx] = this.pendingSwapCardId;
            saveData(this.save);
            soundEngine.play('card_select');
          }
          this.pendingSwapCardId = null;
          this.renderCollectionScreen();
        } else {
          soundEngine.play('ui_click');
          this.openCardDetailModal(clickedId);
        }
      });
    });

    // Koleksiyon listesindeki kartlara tıklandığında detay & yükseltme modalı aç
    this.uiRoot.querySelectorAll<HTMLElement>('.collection-scroll [data-card-id]').forEach((el) => {
      el.addEventListener('click', () => {
        soundEngine.play('ui_click');
        this.openCardDetailModal(el.dataset.cardId!);
      });
    });

    document.getElementById('btn-battle-from-deck')?.addEventListener('click', () => {
      soundEngine.play('match_start');
      this.startMatch();
    });
  }

  // ==================== 3. ARENA SEÇİM EKRANI ====================
  private renderArenasScreen(): void {
    const highestUnlocked = getHighestUnlockedArenaIndex(this.save.trophies);

    this.uiRoot.innerHTML = `
      <div class="menu-shell">
        ${this.renderTopBar('arenas')}

        <div class="arenas-grid">
          ${ARENAS.map((a) => {
            const isUnlocked = a.index <= highestUnlocked;
            const isSelected = this.save.selectedArenaIndex === a.index;
            const swatchBg =
              a.index === 0
                ? 'linear-gradient(135deg, #15803d, #0d9488, #1e3a8a)'
                : a.index === 1
                ? 'linear-gradient(135deg, #451a03, #ea580c, #1c1917)'
                : 'linear-gradient(135deg, #1e3a8a, #38bdf8, #312e81)';

            const arenaCards = CARDS.filter((c) => c.unlockArena === a.index)
              .slice(0, 4)
              .map((c) => c.name)
              .join(', ');

            return `
              <div class="arena-select-card ${isSelected ? 'selected' : ''}">
                <div>
                  <div class="arena-preview-swatch" style="background:${swatchBg}">
                    <span>ARENA ${a.index + 1} • ${a.requiredTrophies}+ KUPA</span>
                  </div>
                  <div style="display:flex;justify-content:space-between;align-items:center">
                    <h2 style="margin:0;font-size:1.35rem">${a.name}</h2>
                    <span style="font-size:0.78rem;font-weight:800;color:${isUnlocked ? '#4ade80' : '#fb7185'}">
                      ${isUnlocked ? '✓ AÇIK' : `🔒 ${a.requiredTrophies} Kupa Gerekli`}
                    </span>
                  </div>
                  <div style="color:var(--gold);font-size:0.84rem;font-weight:700;margin:4px 0 10px 0">${a.subtitle}</div>
                  <p style="font-size:0.86rem;color:var(--text-muted);line-height:1.45">${a.description}</p>
                  <div style="font-size:0.78rem;color:#cbd5e1;background:rgba(15,23,42,0.7);padding:8px 10px;border-radius:10px;margin-top:10px">
                    <b>Bu Arenanın Öne Çıkan Kartları:</b><br/>${arenaCards}...
                  </div>
                </div>

                <div style="display:flex;flex-direction:column;gap:8px;margin-top:16px">
                  <button class="btn ${isSelected && !this.save.practiceMode ? 'btn-primary' : 'btn-cyan'}"
                    data-select-ranked="${a.index}" ${!isUnlocked ? 'disabled' : ''}>
                    ${isSelected && !this.save.practiceMode ? '✓ Kupa Savaşı İçin Seçili' : 'Kupa Savaşı İçin Seç'}
                  </button>
                  <button class="btn" data-select-practice="${a.index}">
                    ${isSelected && this.save.practiceMode ? '✓ Antrenman Arenası Seçili' : 'Antrenman Modunda Önizle / Oyna'}
                  </button>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;

    this.bindTopBarEvents();

    this.uiRoot.querySelectorAll<HTMLElement>('[data-select-ranked]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.selectRanked);
        soundEngine.play('ui_click');
        this.save.selectedArenaIndex = idx;
        this.save.practiceMode = false;
        saveData(this.save);
        this.loadShowcaseArena(idx);
        this.renderArenasScreen();
      });
    });

    this.uiRoot.querySelectorAll<HTMLElement>('[data-select-practice]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.selectPractice);
        soundEngine.play('ui_click');
        this.save.selectedArenaIndex = idx;
        this.save.practiceMode = true;
        saveData(this.save);
        this.loadShowcaseArena(idx);
        this.renderArenasScreen();
      });
    });
  }

  // ==================== 4. KART DETAYLARI & GELİŞTİRME MODALI ====================
  private openCardDetailModal(cardId: string): void {
    const card = CARD_MAP[cardId];
    if (!card) return;
    const owned = this.save.collection[cardId] || { level: 1, copies: 0, unlocked: false };
    const lvl = owned.level;
    const scale = levelStatScale(lvl);
    const nextScale = levelStatScale(lvl + 1);
    const req = getUpgradeRequirements(lvl, card.rarity);
    const canUp = canUpgradeCard(this.save, cardId);
    const activeDeck = this.save.decks[this.save.activeDeckIndex] || this.save.decks[0];
    const alreadyInDeck = activeDeck.cardIds.includes(cardId);

    const hpVal = Math.round(card.hp * scale);
    const hpDelta = req && card.hp > 0 ? Math.round(card.hp * nextScale) - hpVal : 0;
    const dmgVal = Math.round(card.damage * scale);
    const dmgDelta = req && card.damage > 0 ? Math.round(card.damage * nextScale) - dmgVal : 0;
    const shieldVal = card.shieldHp ? Math.round(card.shieldHp * scale) : 0;
    const dpsVal =
      card.attackInterval > 0 && card.type !== 'spell'
        ? Math.round(dmgVal / card.attackInterval)
        : 0;

    this.showModal(`
      <div class="modal-card">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px">
          <div style="display:flex;align-items:center;gap:10px">
            <span class="stat-pill" style="font-size:0.8rem">${RARITY_NAMES_TR[card.rarity]}</span>
            <span class="stat-pill" style="font-size:0.8rem;color:#7dd3fc">${CATEGORY_NAMES_TR[card.category]}</span>
            <span class="stat-pill" style="font-size:0.8rem;color:#fde047">${owned.unlocked ? `Seviye ${lvl}` : `Arena ${card.unlockArena + 1}'de Açılır`}</span>
          </div>
          <button class="btn" id="btn-close-modal">✕ Kapat</button>
        </div>

        <div class="card-detail-grid">
          <div>
            <div style="width:195px">${this.renderCardTileHTML(card.id, { showUpgradeBar: false })}</div>
            ${
              owned.unlocked && req
                ? `<div style="margin-top:10px;text-align:center;font-size:0.82rem;color:#cbd5e1">
                    Kart Kopyası: <b>${owned.copies} / ${req.copies}</b>
                  </div>`
                : ''
            }
          </div>

          <div>
            <h2 style="margin:0;font-size:1.55rem">${card.name}</h2>
            <div style="color:var(--gold);font-weight:700;font-size:0.9rem;margin-bottom:8px">${card.subtitle}</div>
            <p style="margin:0 0 10px 0;font-size:0.9rem;color:#cbd5e1;line-height:1.45">${card.description}</p>

            <div class="ability-callout">
              <div style="font-weight:900;color:#e879f9;font-size:0.86rem">✨ ÖZEL YETENEK: ${card.abilityTitle}</div>
              <div style="font-size:0.84rem;color:#f1f5f9;margin-top:3px">${card.abilityDesc}</div>
            </div>

            <div class="stats-table">
              <div class="stat-box">
                <div class="stat-label">Öz Maliyeti</div>
                <div class="stat-val" style="color:#38bdf8">💧 ${card.cost} Öz</div>
              </div>
              <div class="stat-box">
                <div class="stat-label">Hedef Türü</div>
                <div class="stat-val">${card.targetLabel}</div>
              </div>
              ${
                card.hp > 0
                  ? `<div class="stat-box">
                      <div class="stat-label">Sağlık (HP)</div>
                      <div class="stat-val">❤️ ${hpVal} ${hpDelta > 0 ? `<span class="stat-delta">+${hpDelta}</span>` : ''}</div>
                    </div>`
                  : ''
              }
              ${
                shieldVal > 0
                  ? `<div class="stat-box">
                      <div class="stat-label">Kalkan Dayanıklılığı</div>
                      <div class="stat-val">🛡️ ${shieldVal}</div>
                    </div>`
                  : ''
              }
              <div class="stat-box">
                <div class="stat-label">${card.specialAbility === 'spell_haste_dome' ? 'Saniyelik Şifa' : 'Saldırı / Büyü Gücü'}</div>
                <div class="stat-val">⚔️ ${dmgVal} ${dmgDelta > 0 ? `<span class="stat-delta">+${dmgDelta}</span>` : ''}</div>
              </div>
              ${
                dpsVal > 0
                  ? `<div class="stat-box">
                      <div class="stat-label">Saniye Başına Hasar / Hız</div>
                      <div class="stat-val">${dpsVal} DPS (${card.attackInterval}sn)</div>
                    </div>`
                  : ''
              }
              ${
                card.type === 'troop'
                  ? `<div class="stat-box">
                      <div class="stat-label">Hareket Hızı</div>
                      <div class="stat-val">${card.moveSpeedLabel}</div>
                    </div>`
                  : ''
              }
              ${
                card.range > 0
                  ? `<div class="stat-box">
                      <div class="stat-label">Saldırı Menzili</div>
                      <div class="stat-val">${card.minRange ? `${card.minRange}m - ${card.range}m` : card.range <= 1.7 ? 'Yakın Dövüş' : `${card.range}m`}</div>
                    </div>`
                  : ''
              }
              ${
                card.spawnCount > 1
                  ? `<div class="stat-box">
                      <div class="stat-label">Birim Sayısı</div>
                      <div class="stat-val">x${card.spawnCount} Birlik</div>
                    </div>`
                  : ''
              }
              ${
                card.lifetime
                  ? `<div class="stat-box">
                      <div class="stat-label">Yaşam Süresi</div>
                      <div class="stat-val">⏱️ ${card.lifetime} Saniye</div>
                    </div>`
                  : ''
              }
              ${
                card.spellRadius
                  ? `<div class="stat-box">
                      <div class="stat-label">Etki Yarıçapı</div>
                      <div class="stat-val">🎯 ${card.spellRadius}m${card.spellDuration ? ` (${card.spellDuration}sn)` : ''}</div>
                    </div>`
                  : ''
              }
            </div>

            <div style="display:flex;gap:12px;margin-top:16px;flex-wrap:wrap">
              ${
                owned.unlocked && req
                  ? `<button class="btn ${canUp ? 'btn-emerald' : ''}" id="btn-upgrade-card" ${!canUp ? 'disabled' : ''}>
                      ⬆️ Seviye Yükselt (${req.gold} 🪙 • ${owned.copies}/${req.copies} Kart)
                    </button>`
                  : owned.unlocked
                  ? `<span class="stat-pill" style="color:#4ade80">★ Maksimum Seviye (10)</span>`
                  : ''
              }
              ${
                owned.unlocked && !alreadyInDeck
                  ? `<button class="btn btn-primary" id="btn-equip-card">🃏 Destede Kullan</button>`
                  : alreadyInDeck
                  ? `<span class="stat-pill" style="color:#7dd3fc">✓ Aktif Destede</span>`
                  : ''
              }
            </div>
          </div>
        </div>
      </div>
    `);

    document.getElementById('btn-close-modal')?.addEventListener('click', () => {
      soundEngine.play('ui_click');
      this.closeModal();
    });

    document.getElementById('btn-upgrade-card')?.addEventListener('click', () => {
      const res = upgradeCard(this.save, card.id);
      if (res.ok) {
        soundEngine.play('upgrade');
        if (this.screen === 'home') this.renderHomeScreen();
        if (this.screen === 'collection') this.renderCollectionScreen();
        this.openCardDetailModal(card.id);
      }
    });

    document.getElementById('btn-equip-card')?.addEventListener('click', () => {
      soundEngine.play('card_select');
      this.pendingSwapCardId = card.id;
      this.closeModal();
      this.renderScreen('collection');
    });
  }

  // ==================== 5. SANDIK AÇMA EKRANI ====================
  private openChestRewardModal(reward: ChestRewardResult): void {
    this.showModal(`
      <div class="modal-card" style="text-align:center">
        <div style="font-size:0.82rem;font-weight:800;color:var(--gold);letter-spacing:0.08em">GANİMET SANDIĞI AÇILDI!</div>
        <h2 style="margin:6px 0 12px 0;font-size:1.75rem">${reward.chest.name}</h2>

        <div class="stat-pill gold" style="display:inline-flex;font-size:1.2rem;padding:10px 24px;margin-bottom:8px">
          🪙 +${reward.goldEarned} Altın Kazanıldı!
        </div>

        <div class="chest-rewards-grid">
          ${reward.cards
            .map(
              (pull, idx) => `
              <div class="chest-pull-item" style="animation-delay:${idx * 0.12}s">
                ${pull.isNewUnlock ? `<div class="new-badge">★ YENİ KART!</div>` : `<div style="height:22px"></div>`}
                ${this.renderCardTileHTML(pull.cardId)}
                <div style="margin-top:6px;font-weight:900;color:#fde047">x${pull.count} Kopya</div>
              </div>
            `
            )
            .join('')}
        </div>

        <button class="btn btn-primary" style="padding:12px 34px;font-size:1.05rem" id="btn-claim-chest">Harika! Koleksiyona Ekle</button>
      </div>
    `);

    document.getElementById('btn-claim-chest')?.addEventListener('click', () => {
      soundEngine.play('ui_click');
      this.closeModal();
      if (this.screen === 'home') this.renderHomeScreen();
    });
  }

  // ==================== 6. OYUNCU İSTATİSTİKLERİ & AYARLAR MODALLARI ====================
  private openStatsModal(): void {
    const s = this.save.stats;
    const winRate = s.matchesPlayed > 0 ? Math.round((s.wins / s.matchesPlayed) * 100) : 0;
    let favCardName = 'Henüz Yok';
    let maxPlays = 0;
    for (const [cid, cnt] of Object.entries(s.cardUsageCounts)) {
      if (cnt > maxPlays && CARD_MAP[cid]) {
        maxPlays = cnt;
        favCardName = `${CARD_MAP[cid].name} (${cnt} kez)`;
      }
    }
    const unlockedCount = Object.values(this.save.collection).filter((c) => c.unlocked).length;

    this.showModal(`
      <div class="modal-card">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px">
          <h2 style="margin:0">📊 Komutan İstatistikleri</h2>
          <button class="btn" id="btn-close-modal">✕ Kapat</button>
        </div>

        <div class="stats-table">
          <div class="stat-box"><div class="stat-label">Mevcut / En Yüksek Kupa</div><div class="stat-val" style="color:#fde047">🏆 ${this.save.trophies} / ${s.highestTrophies}</div></div>
          <div class="stat-box"><div class="stat-label">Kazanma Oranı</div><div class="stat-val" style="color:#4ade80">%${winRate} (${s.wins}G - ${s.losses}M - ${s.draws}B)</div></div>
          <div class="stat-box"><div class="stat-label">Toplam Karşılaşma</div><div class="stat-val">${s.matchesPlayed}</div></div>
          <div class="stat-box"><div class="stat-label">3 Kule (Ana Üs) Zaferi</div><div class="stat-val">👑 ${s.threeCrownWins}</div></div>
          <div class="stat-box"><div class="stat-label">Yıkılan Düşman Kulesi</div><div class="stat-val">🏰 ${s.towersDestroyed}</div></div>
          <div class="stat-box"><div class="stat-label">Açılan Sandık Sayısı</div><div class="stat-val">📦 ${s.chestsOpened}</div></div>
          <div class="stat-box"><div class="stat-label">Oynanan Kart / Harcanan Öz</div><div class="stat-val">${s.totalCardsPlayed} Kart • ${s.totalAetherSpent} Öz</div></div>
          <div class="stat-box"><div class="stat-label">Açılan Koleksiyon</div><div class="stat-val">${unlockedCount} / ${CARDS.length} Kart</div></div>
          <div class="stat-box" style="grid-column:span 2"><div class="stat-label">En Çok Tercih Edilen Kart</div><div class="stat-val" style="color:#7dd3fc">${favCardName}</div></div>
        </div>
      </div>
    `);

    document.getElementById('btn-close-modal')?.addEventListener('click', () => {
      soundEngine.play('ui_click');
      this.closeModal();
    });
  }

  private openSettingsModal(inBattle = false): void {
    const st = this.save.settings;
    this.showModal(`
      <div class="modal-card" style="max-width:540px">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px">
          <h2 style="margin:0">${inBattle ? '⏸️ Oyun Duraklatıldı' : '⚙️ Oyun Ayarları'}</h2>
          <button class="btn" id="btn-close-modal">✕ ${inBattle ? 'Devam Et' : 'Kapat'}</button>
        </div>

        <div class="slider-row">
          <span>Genel Ses Seviyesi</span>
          <input type="range" id="rng-master" min="0" max="100" value="${Math.round(st.masterVolume * 100)}" />
        </div>
        <div class="slider-row">
          <span>Savaş ve Efekt Sesleri</span>
          <input type="range" id="rng-sfx" min="0" max="100" value="${Math.round(st.sfxVolume * 100)}" />
        </div>
        <div class="slider-row">
          <span>Arena Atmosfer Müziği</span>
          <input type="range" id="rng-music" min="0" max="100" value="${Math.round(st.musicVolume * 100)}" />
        </div>
        <div class="slider-row">
          <span>Tüm Sesleri Sustur</span>
          <input type="checkbox" id="chk-mute" ${st.muted ? 'checked' : ''} style="transform:scale(1.3)" />
        </div>
        <div class="slider-row">
          <span>Hasar Sayılarını Göster</span>
          <input type="checkbox" id="chk-dmg" ${st.showDamageNumbers ? 'checked' : ''} style="transform:scale(1.3)" />
        </div>
        <div class="slider-row">
          <span>Grafik Kalitesi</span>
          <button class="btn" id="btn-quality">${st.quality === 'high' ? 'Yüksek (Tam Gölge & 2x DPI)' : 'Orta (Performans)'}</button>
        </div>

        <div style="display:flex;justify-content:space-between;gap:12px;margin-top:22px;padding-top:14px;border-top:1px solid rgba(255,255,255,0.12)">
          ${
            inBattle
              ? `
                <button class="btn btn-primary" style="flex:1" id="btn-resume-battle">▶️ Savaşa Devam Et</button>
                <button class="btn btn-danger" id="btn-surrender">🏳️ Maçtan Çekil</button>
              `
              : `
                <button class="btn btn-danger" id="btn-reset-save">🗑️ İlerlemeyi Sıfırla</button>
                <button class="btn btn-primary" id="btn-save-settings">Tamam</button>
              `
          }
        </div>
      </div>
    `);

    const syncSettings = () => {
      st.masterVolume = Number((document.getElementById('rng-master') as HTMLInputElement).value) / 100;
      st.sfxVolume = Number((document.getElementById('rng-sfx') as HTMLInputElement).value) / 100;
      st.musicVolume = Number((document.getElementById('rng-music') as HTMLInputElement).value) / 100;
      st.muted = (document.getElementById('chk-mute') as HTMLInputElement).checked;
      st.showDamageNumbers = (document.getElementById('chk-dmg') as HTMLInputElement).checked;
      soundEngine.applySettings(st);
      saveData(this.save);
    };

    ['rng-master', 'rng-sfx', 'rng-music', 'chk-mute', 'chk-dmg'].forEach((id) => {
      document.getElementById(id)?.addEventListener('input', syncSettings);
    });

    document.getElementById('btn-quality')?.addEventListener('click', (ev) => {
      st.quality = st.quality === 'high' ? 'medium' : 'high';
      (ev.currentTarget as HTMLButtonElement).textContent =
        st.quality === 'high' ? 'Yüksek (Tam Gölge & 2x DPI)' : 'Orta (Performans)';
      this.arena3d.setShadowQuality(st.quality);
      saveData(this.save);
    });

    const closeAndResume = () => {
      soundEngine.play('ui_click');
      this.paused = false;
      this.closeModal();
    };

    document.getElementById('btn-close-modal')?.addEventListener('click', closeAndResume);
    document.getElementById('btn-save-settings')?.addEventListener('click', closeAndResume);
    document.getElementById('btn-resume-battle')?.addEventListener('click', closeAndResume);

    document.getElementById('btn-surrender')?.addEventListener('click', () => {
      soundEngine.play('defeat');
      this.paused = false;
      this.closeModal();
      this.cleanupBattleScene();
      this.loadShowcaseArena(this.save.selectedArenaIndex);
      this.renderScreen('home');
    });

    document.getElementById('btn-reset-save')?.addEventListener('click', (ev) => {
      const btn = ev.currentTarget as HTMLButtonElement;
      if (btn.dataset.confirm !== 'yes') {
        btn.dataset.confirm = 'yes';
        btn.textContent = '⚠️ Emin misin? Tekrar Tıkla';
        return;
      }
      this.save = resetSaveData();
      soundEngine.applySettings(this.save.settings);
      this.closeModal();
      this.loadShowcaseArena(0);
      this.renderScreen('home');
    });
  }

  private togglePauseMenu(): void {
    if (this.paused) {
      this.paused = false;
      this.closeModal();
    } else {
      this.paused = true;
      this.cancelDragAndSelection(false);
      this.openSettingsModal(true);
    }
  }

  private showModal(html: string): void {
    this.closeModal();
    const wrapper = document.createElement('div');
    wrapper.className = 'modal-backdrop';
    wrapper.innerHTML = html;
    wrapper.addEventListener('click', (e) => {
      if (e.target === wrapper) {
        if (this.paused) this.paused = false;
        this.closeModal();
      }
    });
    document.body.appendChild(wrapper);
    this.modalEl = wrapper;
  }

  private closeModal(): void {
    if (this.modalEl) {
      this.modalEl.remove();
      this.modalEl = null;
    }
  }

  // ==================== 7. GERÇEK ZAMANLI SAVAŞ BAŞLATMA VE HUD ====================
  private startMatch(): void {
    this.cleanupBattleScene();
    this.menuShowcaseTowersGroup.visible = false;

    const arenaIndex = this.save.selectedArenaIndex;
    this.arena3d.loadArena(arenaIndex);
    // Tüm 6 kulenin ve arka yerleştirme bölgesinin hiçbir HUD ile kapanmadan tam göründüğü 16:9 kamera açısı
    this.arena3d.camera.position.set(0, 34.5, 22.8);
    this.arena3d.camera.lookAt(0, 0, 0.1);

    const activeDeck = this.save.decks[this.save.activeDeckIndex] || this.save.decks[0];
    const playerLevels: Record<string, number> = {};
    let lvlSum = 0;
    for (const [cid, st] of Object.entries(this.save.collection)) {
      playerLevels[cid] = st.level;
    }
    for (const cid of activeDeck.cardIds) {
      lvlSum += playerLevels[cid] || 1;
    }
    const avgPlayerLvl = Math.max(1, Math.round(lvlSum / activeDeck.cardIds.length));

    const difficulty = this.save.settings.difficulty;
    const oppSetup = buildOpponentDeck(difficulty, arenaIndex, avgPlayerLvl);

    this.engine = new BattleEngine({
      playerDeckIds: activeDeck.cardIds,
      enemyDeckIds: oppSetup.deckIds,
      playerCardLevels: playerLevels,
      enemyCardLevels: oppSetup.cardLevels,
      arenaIndex,
      difficulty,
      practiceMode: this.save.practiceMode,
    });
    this.opponentAI = new OpponentAI(difficulty);
    this.paused = false;
    this.selectedHandSlot = null;

    soundEngine.startArenaAmbience(arenaIndex);
    this.renderScreen('battle');
    this.showBattleBanner(`${ARENAS[arenaIndex].name.toUpperCase()} — SAVAŞ BAŞLADI!`);
  }

  private renderBattleHUD(): void {
    const diffNames: Record<Difficulty, string> = {
      easy: 'Kolay YZ',
      normal: 'Normal YZ',
      hard: 'Usta YZ',
    };
    const diff = this.save.settings.difficulty;

    this.uiRoot.innerHTML = `
      <div class="battle-hud">
        <!-- Sol Taktik Kanat: Süre ve Skor Tablosu (Kulelerin üstünü kapatmaz!) -->
        <div class="battle-left-wing">
          <div class="clock-box" id="battle-clock-box">
            <div>
              <div class="clock-phase" id="battle-clock-phase">Normal Süre</div>
              <div style="font-size:0.7rem;color:var(--text-muted)">${ARENAS[this.save.selectedArenaIndex].name}</div>
            </div>
            <div class="clock-time" id="battle-clock-time">03:00</div>
          </div>

          <div class="combatant-badge enemy">
            <div>
              <div style="font-size:0.68rem;color:#fda4af;font-weight:800">RAKİP (${diffNames[diff]})</div>
              <div style="font-weight:900;font-size:0.88rem">Kızıl Köksanat Muhafızı</div>
            </div>
            <div class="crown-pips" id="enemy-crowns">
              <div class="crown-pip">♛</div>
              <div class="crown-pip">♛</div>
              <div class="crown-pip">♛</div>
            </div>
          </div>

          <div class="combatant-badge player">
            <div>
              <div style="font-size:0.68rem;color:#7dd3fc;font-weight:800">SAFİR KOMUTAN</div>
              <div style="font-weight:900;font-size:0.88rem">${this.save.playerName}</div>
            </div>
            <div class="crown-pips" id="player-crowns">
              <div class="crown-pip">♛</div>
              <div class="crown-pip">♛</div>
              <div class="crown-pip">♛</div>
            </div>
          </div>
        </div>

        <!-- Sağ Üst: Duraklatma -->
        <div class="battle-top-right">
          <button class="btn interactive" id="btn-pause-battle" title="Duraklat (ESC)">⏸️ Duraklat (ESC)</button>
        </div>

        <!-- Orta Duyuru Şeridi -->
        <div class="battle-banner" id="battle-banner" style="opacity:0"></div>

        <!-- Sağ Taktik Komuta Paneli: Öz Barı, 4 El Kartı ve Sıradaki Kart -->
        <div class="battle-bottom-dock">
          <div class="dock-header-row">
            <div>
              <div style="font-size:0.74rem;font-weight:900;color:#7dd3fc;letter-spacing:0.05em">SAVAŞ DESTESİ</div>
              <div style="font-size:0.68rem;color:var(--text-muted)">1-4 Tuşu veya Fareyle Seç</div>
            </div>
            <div class="next-card-box">
              <div class="next-label">Sıradaki</div>
              <div class="next-card-mini" id="next-card-slot"></div>
            </div>
          </div>

          <div class="aether-bar-row">
            <div class="aether-count-orb" id="aether-orb">5</div>
            <div class="aether-track">
              <div class="aether-fill" id="aether-fill"></div>
              <div class="aether-ticks">
                <div></div><div></div><div></div><div></div><div></div>
                <div></div><div></div><div></div><div></div><div></div>
              </div>
            </div>
          </div>

          <div class="hand-row">
            <div class="hand-slot-wrap" data-slot="0"></div>
            <div class="hand-slot-wrap" data-slot="1"></div>
            <div class="hand-slot-wrap" data-slot="2"></div>
            <div class="hand-slot-wrap" data-slot="3"></div>
          </div>

          <div class="controls-hint" style="text-align:center">
            Sol Tık / Sürükle: Yerleştir • <b>Sağ Tık</b>: İptal
          </div>
        </div>
      </div>
    `;

    document.getElementById('btn-pause-battle')?.addEventListener('click', () => {
      this.togglePauseMenu();
    });

    const handSlots: HandSlotDOM[] = [];
    this.uiRoot.querySelectorAll<HTMLDivElement>('.hand-slot-wrap').forEach((wrap, idx) => {
      const inner = document.createElement('div');
      wrap.appendChild(inner);
      handSlots.push({ root: wrap, inner, cardId: '' });

      wrap.addEventListener('pointerdown', (e) => {
        if (e.button === 2) {
          this.cancelDragAndSelection(true);
          return;
        }
        if (e.button !== 0 || this.paused || !this.engine) return;
        e.stopPropagation();

        this.dragSlotIndex = idx;
        this.dragStartPos = { x: e.clientX, y: e.clientY };

        // Tıklayarak kart seçme / seçimi kaldırma
        if (this.selectedHandSlot === idx) {
          this.selectHandSlot(null);
        } else {
          this.selectHandSlot(idx);
        }
      });
    });

    this.hudRefs = {
      clockBox: document.getElementById('battle-clock-box')!,
      clockTime: document.getElementById('battle-clock-time')!,
      clockPhase: document.getElementById('battle-clock-phase')!,
      banner: document.getElementById('battle-banner')!,
      aetherOrb: document.getElementById('aether-orb')!,
      aetherFill: document.getElementById('aether-fill')!,
      handSlots,
      nextCardContainer: document.getElementById('next-card-slot')!,
      lastNextCardId: '',
      playerCrowns: Array.from(document.querySelectorAll('#player-crowns .crown-pip')),
      enemyCrowns: Array.from(document.querySelectorAll('#enemy-crowns .crown-pip')),
    };

    this.updateBattleHUDDOM();
  }

  private showBattleBanner(text: string): void {
    if (!this.hudRefs) return;
    this.hudRefs.banner.textContent = text;
    this.hudRefs.banner.style.opacity = '1';
    if (this.bannerTimeout !== null) {
      window.clearTimeout(this.bannerTimeout);
    }
    this.bannerTimeout = window.setTimeout(() => {
      if (this.hudRefs) this.hudRefs.banner.style.opacity = '0';
    }, 2400);
  }

  private updateBattleHUDDOM(): void {
    if (!this.engine || !this.hudRefs) return;
    const eng = this.engine;
    const refs = this.hudRefs;

    // Süre & Faz
    const secs = Math.max(0, Math.ceil(eng.timeRemaining));
    const mm = String(Math.floor(secs / 60)).padStart(2, '0');
    const ss = String(secs % 60).padStart(2, '0');
    refs.clockTime.textContent = `${mm}:${ss}`;

    if (eng.phase === 'overtime') {
      refs.clockBox.classList.add('overtime');
      refs.clockPhase.textContent = eng.timeRemaining <= 30 ? 'UZATMA • 3x ÖZ!' : 'UZATMA • ANİ ÖLÜM';
    } else if (eng.phase === 'double_aether') {
      refs.clockBox.classList.remove('overtime');
      refs.clockPhase.textContent = '2x ÖZ AKIŞI';
    } else {
      refs.clockBox.classList.remove('overtime');
      refs.clockPhase.textContent = 'Normal Süre';
    }

    // Kule (Taç) Sayaçları
    refs.playerCrowns.forEach((pip, i) => pip.classList.toggle('earned', i < eng.playerCrowns));
    refs.enemyCrowns.forEach((pip, i) => pip.classList.toggle('earned', i < eng.enemyCrowns));

    // Öz Göstergesi
    const aether = eng.playerDeck.aether;
    refs.aetherOrb.textContent = String(Math.floor(aether));
    refs.aetherFill.style.width = `${Math.min(100, aether * 10)}%`;

    // Eldeki 4 Kart
    for (let i = 0; i < 4; i++) {
      const cid = eng.playerDeck.hand[i];
      const slotRef = refs.handSlots[i];
      if (!cid || !CARD_MAP[cid]) continue;
      const card = CARD_MAP[cid];
      const lvl = eng.playerCardLevels[cid] || 1;

      if (slotRef.cardId !== cid) {
        slotRef.cardId = cid;
        slotRef.inner.className = `game-card hand-card rarity-${card.rarity}`;
        slotRef.inner.innerHTML = `
          <div class="card-cost-gem"><span>${card.cost}</span></div>
          <div class="card-level-tag">Sv.${lvl}</div>
          <div class="hotkey-pill">${i + 1}</div>
          <img class="card-portrait" src="${getCardPortrait(card.id)}" alt="${card.name}" />
          <div class="card-footer"><div class="card-title">${card.name}</div></div>
        `;
      }

      slotRef.inner.classList.toggle('selected', this.selectedHandSlot === i);
      slotRef.inner.classList.toggle('unaffordable', aether < card.cost);
    }

    // Sıradaki Kart Önizlemesi
    const nextId = eng.playerDeck.drawQueue[0];
    if (nextId && refs.lastNextCardId !== nextId && CARD_MAP[nextId]) {
      refs.lastNextCardId = nextId;
      const nc = CARD_MAP[nextId];
      refs.nextCardContainer.innerHTML = `
        <div class="game-card rarity-${nc.rarity}" style="width:100%;height:100%;pointer-events:none">
          <div class="card-cost-gem" style="transform:rotate(-45deg) scale(0.75);top:1px;left:1px"><span>${nc.cost}</span></div>
          <img class="card-portrait" style="height:100%" src="${getCardPortrait(nc.id)}" alt="${nc.name}" />
        </div>
      `;
    }
  }

  // ==================== 8. MAÇ SONU ZAFER / YENİLGİ VE İSTATİSTİK EKRANI ====================
  private handleMatchFinished(): void {
    if (!this.engine) return;
    const eng = this.engine;
    this.cancelDragAndSelection(false);

    const tempSummary = eng.buildMatchSummary({ trophyDelta: 0, goldEarned: 0, chestEarned: null });
    const rewards = applyMatchOutcome(
      this.save,
      eng.winner || 'draw',
      eng.playerCrowns,
      eng.enemyCrowns,
      eng.practiceMode,
      eng.arenaIndex,
      eng.difficulty,
      tempSummary.playerStats,
      eng.playerDeck.cardPlayCounts
    );
    const summary: MatchSummary = eng.buildMatchSummary(rewards);

    const titleText =
      summary.winner === 'player'
        ? '🏆 ZAFER!'
        : summary.winner === 'enemy'
        ? '⚔️ YENİLGİ'
        : '⚖️ BERABERLİK';
    const titleColor =
      summary.winner === 'player'
        ? '#fde047'
        : summary.winner === 'enemy'
        ? '#fb7185'
        : '#7dd3fc';

    const mvpCard = summary.playerStats.mvpCardId ? CARD_MAP[summary.playerStats.mvpCardId] : null;

    this.showModal(`
      <div class="modal-card" style="max-width:680px;text-align:center">
        <h1 style="margin:0;font-size:2.3rem;color:${titleColor}">${titleText}</h1>
        <div style="color:#cbd5e1;font-size:0.95rem;margin:6px 0 14px 0">${summary.reason}</div>

        <!-- Kule Skoru -->
        <div style="display:flex;justify-content:center;align-items:center;gap:26px;margin-bottom:16px">
          <div>
            <div style="font-size:0.75rem;color:#7dd3fc;font-weight:800">SEN</div>
            <div style="font-size:2rem;font-weight:900">👑 ${summary.playerCrowns}</div>
          </div>
          <div style="font-size:1.4rem;color:var(--text-muted);font-weight:900">—</div>
          <div>
            <div style="font-size:0.75rem;color:#fda4af;font-weight:800">RAKİP</div>
            <div style="font-size:2rem;font-weight:900">${summary.enemyCrowns} 👑</div>
          </div>
        </div>

        <!-- Kazanılan Ödüller -->
        <div style="display:flex;justify-content:center;gap:12px;flex-wrap:wrap;margin-bottom:14px">
          <div class="stat-pill trophy">
            🏆 ${
              summary.practiceMode
                ? 'Antrenman (0 Kupa)'
                : summary.trophyDelta >= 0
                ? `+${summary.trophyDelta} Kupa`
                : `${summary.trophyDelta} Kupa`
            }
          </div>
          <div class="stat-pill gold">🪙 +${summary.goldEarned} Altın</div>
          ${
            summary.chestEarned
              ? `<div class="stat-pill" style="border-color:#4ade80;color:#4ade80">📦 ${summary.chestEarned.name} Kazanıldı!</div>`
              : ''
          }
        </div>

        <!-- Detaylı Maç Sonu İstatistikleri -->
        <div class="match-stats-compare">
          <div style="font-weight:900;color:#38bdf8">${summary.playerStats.towerDamage}</div>
          <div style="font-size:0.8rem;color:var(--text-muted)">Kulelere Verilen Hasar</div>
          <div style="font-weight:900;color:#fb7185">${summary.enemyStats.towerDamage}</div>

          <div style="font-weight:900;color:#38bdf8">${summary.playerStats.totalDamage}</div>
          <div style="font-size:0.8rem;color:var(--text-muted)">Toplam Savaş Hasarı</div>
          <div style="font-weight:900;color:#fb7185">${summary.enemyStats.totalDamage}</div>

          <div style="font-weight:900;color:#38bdf8">${summary.playerStats.cardsPlayed} Kart (${summary.playerStats.aetherSpent} Öz)</div>
          <div style="font-size:0.8rem;color:var(--text-muted)">Kullanılan Kart & Öz</div>
          <div style="font-weight:900;color:#fb7185">${summary.enemyStats.cardsPlayed} Kart (${summary.enemyStats.aetherSpent} Öz)</div>

          <div style="font-weight:900;color:#38bdf8">${summary.playerStats.unitsKilled}</div>
          <div style="font-size:0.8rem;color:var(--text-muted)">Yok Edilen Birlik</div>
          <div style="font-weight:900;color:#fb7185">${Math.floor(summary.durationSec / 60)}dk ${summary.durationSec % 60}sn</div>
        </div>

        ${
          mvpCard
            ? `
              <div style="display:flex;align-items:center;justify-content:center;gap:12px;margin-bottom:18px;background:rgba(15,23,42,0.6);padding:8px 14px;border-radius:12px">
                <img src="${getCardPortrait(mvpCard.id)}" style="width:44px;height:48px;border-radius:8px;border:1.5px solid #fde047;object-fit:cover" />
                <div style="text-align:left">
                  <div style="font-size:0.74rem;color:var(--gold);font-weight:800">★ MAÇIN EN ETKİLİ KARTI</div>
                  <div style="font-weight:800;font-size:0.92rem">${mvpCard.name} (${summary.playerStats.mvpCardDamage} Hasar)</div>
                </div>
              </div>
            `
            : ''
        }

        <div style="display:flex;justify-content:center;gap:12px;flex-wrap:wrap">
          ${
            summary.chestEarned
              ? `<button class="btn btn-emerald" id="btn-open-earned-chest">📦 Kazanılan Sandığı Aç!</button>`
              : ''
          }
          <button class="btn btn-primary" id="btn-rematch">⚔️ Tekrar Savaş</button>
          <button class="btn" id="btn-back-home">🏠 Ana Menüye Dön</button>
        </div>
      </div>
    `);

    document.getElementById('btn-open-earned-chest')?.addEventListener('click', () => {
      if (!summary.chestEarned) return;
      const res = openChest(this.save, summary.chestEarned.id);
      this.cleanupBattleScene();
      this.loadShowcaseArena(this.save.selectedArenaIndex);
      this.renderScreen('home');
      if (res) {
        soundEngine.play('chest_open');
        this.openChestRewardModal(res);
      }
    });

    document.getElementById('btn-rematch')?.addEventListener('click', () => {
      this.closeModal();
      soundEngine.play('match_start');
      this.startMatch();
    });

    document.getElementById('btn-back-home')?.addEventListener('click', () => {
      soundEngine.play('ui_click');
      this.closeModal();
      this.cleanupBattleScene();
      this.loadShowcaseArena(this.save.selectedArenaIndex);
      this.renderScreen('home');
    });
  }

  // ==================== 9. 3D SAHNE & DÜNYA ARAYÜZÜ SENKRONİZASYONU ====================
  private syncBattle3DEntities(dt: number): void {
    if (!this.engine) return;
    const activeIds = new Set<number>();

    for (const ent of this.engine.entities) {
      activeIds.add(ent.uid);
      let rig = this.entityRigs.get(ent.uid);
      if (!rig) {
        rig = ent.isTower
          ? buildTowerModel(ent.team, ent.isKingTower)
          : buildCardModel(ent.cardId, ent.team, !ent.isBuilding);
        rig.root.position.set(ent.x, 0, ent.z);
        rig.root.rotation.y = ent.facing;
        this.entityRigs.set(ent.uid, rig);
        this.entitiesGroup.add(rig.root);
      }
      updateModelRigAnimation(rig, ent, dt);
      this.syncEntityHealthBar(ent);
    }

    // Ölen ve silinen varlıkların 3D modellerini ve sağlık barlarını temizle
    for (const [uid, rig] of this.entityRigs.entries()) {
      if (!activeIds.has(uid)) {
        this.entitiesGroup.remove(rig.root);
        this.entityRigs.delete(uid);
      }
    }
    for (const [uid, bar] of this.entityBars.entries()) {
      if (!activeIds.has(uid)) {
        bar.root.remove();
        this.entityBars.delete(uid);
      }
    }
  }

  private syncEntityHealthBar(ent: ActiveEntity): void {
    if (ent.dead || ent.isBomb) {
      const existing = this.entityBars.get(ent.uid);
      if (existing) {
        existing.root.remove();
        this.entityBars.delete(ent.uid);
      }
      return;
    }

    let bar = this.entityBars.get(ent.uid);

    if (!bar) {
      const isSwarmUnit = !ent.isTower && !ent.isBuilding && ent.maxHp <= 220;
      const root = document.createElement('div');
      root.className = `world-hp-bar ${ent.isTower ? 'tower' : isSwarmUnit ? 'swarm' : ''}`;

      // Kule dışındaki tüm karakter ve binaların üstünde karakter adı etiketi göster
      if (!ent.isTower) {
        const nameEl = document.createElement('div');
        nameEl.className = `unit-name-label ${ent.team === 'enemy' ? 'enemy' : ''}`;
        nameEl.textContent = ent.name;
        root.appendChild(nameEl);
      }

      const numEl = ent.isTower ? document.createElement('div') : null;
      if (numEl) {
        numEl.className = 'tower-hp-num';
        root.appendChild(numEl);
      }
      const shieldTrack = document.createElement('div');
      shieldTrack.className = 'shield-track';
      const shieldFill = document.createElement('div');
      shieldFill.className = 'shield-fill';
      shieldTrack.appendChild(shieldFill);
      root.appendChild(shieldTrack);

      const hpTrack = document.createElement('div');
      hpTrack.className = 'hp-track';
      const hpFill = document.createElement('div');
      hpFill.className = `hp-fill ${ent.team === 'enemy' ? 'enemy' : ''}`;
      hpTrack.appendChild(hpFill);
      root.appendChild(hpTrack);

      this.worldOverlay.appendChild(root);
      bar = { root, hpFill, shieldTrack, shieldFill, numEl };
      this.entityBars.set(ent.uid, bar);
    }

    const headY = ent.isTower
      ? ent.isKingTower
        ? 4.35
        : 3.65
      : ent.isFlying
      ? 3.3
      : ent.mass >= 4.2
      ? 2.55
      : !ent.isBuilding && ent.maxHp <= 220
      ? 1.65
      : 2.22;
    const screen = this.arena3d.worldToScreen(ent.x, headY, ent.z);
    if (!screen.visible) {
      bar.root.style.display = 'none';
      return;
    }

    bar.root.style.display = 'flex';
    bar.root.style.left = `${screen.x}px`;
    bar.root.style.top = `${screen.y}px`;
    bar.hpFill.style.width = `${Math.max(0, Math.min(100, (ent.hp / ent.maxHp) * 100))}%`;

    if (ent.maxShieldHp > 0 && ent.shieldHp > 0) {
      bar.shieldTrack.style.display = 'block';
      bar.shieldFill.style.width = `${Math.max(0, Math.min(100, (ent.shieldHp / ent.maxShieldHp) * 100))}%`;
    } else {
      bar.shieldTrack.style.display = 'none';
    }

    if (bar.numEl) {
      bar.numEl.textContent = `${Math.ceil(ent.hp)}`;
    }
  }

  private processBattleEvents(events: BattleEvent[]): void {
    this.vfx.handleBattleEvents(events);

    for (const ev of events) {
      if (ev.soundId) {
        soundEngine.play(ev.soundId);
      }
      if (ev.type === 'phase_change' || ev.type === 'tower_awake') {
        if (ev.text) this.showBattleBanner(ev.text);
      } else if (ev.type === 'floating_text' && ev.text) {
        this.spawnFloatingScreenToast(ev.x, ev.y, ev.z, ev.text, ev.color || '#fde047');
      } else if (ev.type === 'hit' && this.save.settings.showDamageNumbers && ev.value && ev.value >= 45) {
        this.spawnFloatingScreenToast(
          ev.x + (Math.random() - 0.5) * 0.4,
          ev.y,
          ev.z,
          `-${ev.value}`,
          ev.team === 'player' ? '#fef08a' : '#fda4af'
        );
      } else if (ev.type === 'match_end') {
        window.setTimeout(() => this.handleMatchFinished(), 450);
      }
    }
  }

  private clearWorldBars(): void {
    this.worldOverlay.innerHTML = '';
    this.entityBars.clear();
  }

  private cleanupBattleScene(): void {
    this.engine = null;
    this.opponentAI = null;
    while (this.entitiesGroup.children.length > 0) {
      this.entitiesGroup.remove(this.entitiesGroup.children[0]);
    }
    this.entityRigs.clear();
    this.clearWorldBars();
    this.vfx.clearAll();
    this.arena3d.updatePlacementPreview(null, 0, 0, false, false, false);
  }

  // ==================== ANA OYUN DÖNGÜSÜ (60 FPS) ====================
  private loop(now: number): void {
    const dt = Math.min(0.05, Math.max(0.001, (now - this.lastFrameTime) / 1000));
    this.lastFrameTime = now;
    this.totalAppElapsed += dt;

    if (this.screen === 'battle' && this.engine) {
      if (!this.paused) {
        if (this.opponentAI && this.engine.phase !== 'ended') {
          this.opponentAI.update(this.engine, dt);
        }
        const events = this.engine.step(dt);
        if (events.length > 0) {
          this.processBattleEvents(events);
        }
        this.syncBattle3DEntities(dt);
        this.vfx.syncSimulation(this.engine.entities, this.engine.projectiles, this.engine.zones, dt);
        this.updateBattleHUDDOM();

        // Kart seçiliyse veya sürükleniyorsa 3D yerleştirme önizlemesini güncelle
        const activeCardId =
          this.selectedHandSlot !== null ? this.engine.playerDeck.hand[this.selectedHandSlot] : null;
        if (activeCardId && this.engine.phase !== 'ended') {
          const valid = this.engine.canDeployCard(
            'player',
            activeCardId,
            this.pointerWorldPos.x,
            this.pointerWorldPos.z
          );
          this.arena3d.updatePlacementPreview(
            activeCardId,
            this.pointerWorldPos.x,
            this.pointerWorldPos.z,
            valid,
            this.engine.isTowerDown('enemy', 'left'),
            this.engine.isTowerDown('enemy', 'right')
          );
        } else {
          this.arena3d.updatePlacementPreview(null, 0, 0, false, false, false);
        }
      }
    } else {
      // Menü ekranlarındayken 3D arena üzerinde yumuşak sinematik kamera salınımı
      const sway = Math.sin(this.totalAppElapsed * 0.22) * 4.5;
      this.arena3d.camera.position.set(sway, 26.5, 22.5);
      this.arena3d.camera.lookAt(0, 0.5, 0);
    }

    this.arena3d.updateEnvironment(dt, this.totalAppElapsed);
    this.arena3d.render();

    requestAnimationFrame((t) => this.loop(t));
  }
}
