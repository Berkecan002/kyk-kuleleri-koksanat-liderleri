import { GameSettings } from '../types/game';

class SoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private sfxGain: GainNode | null = null;
  private musicGain: GainNode | null = null;
  private ambientNodes: Array<{ osc: OscillatorNode; gain: GainNode }> = [];
  private currentAmbientArena = -1;
  private settings: GameSettings = {
    masterVolume: 0.8,
    sfxVolume: 0.85,
    musicVolume: 0.45,
    muted: false,
    quality: 'high',
    showDamageNumbers: true,
    difficulty: 'normal',
  };
  private lastPlayedMap: Record<string, number> = {};

  public applySettings(settings: GameSettings): void {
    this.settings = { ...settings };
    if (this.ctx && this.masterGain && this.sfxGain && this.musicGain) {
      const now = this.ctx.currentTime;
      const master = settings.muted ? 0 : settings.masterVolume;
      this.masterGain.gain.setTargetAtTime(master, now, 0.04);
      this.sfxGain.gain.setTargetAtTime(settings.sfxVolume, now, 0.04);
      this.musicGain.gain.setTargetAtTime(settings.musicVolume, now, 0.06);
    }
  }

  private ensureContext(): AudioContext | null {
    if (this.settings.muted) return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.sfxGain = this.ctx.createGain();
      this.musicGain = this.ctx.createGain();

      this.sfxGain.connect(this.masterGain);
      this.musicGain.connect(this.masterGain);
      this.masterGain.connect(this.ctx.destination);

      this.masterGain.gain.value = this.settings.muted ? 0 : this.settings.masterVolume;
      this.sfxGain.gain.value = this.settings.sfxVolume;
      this.musicGain.gain.value = this.settings.musicVolume;
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  private throttle(key: string, minIntervalMs: number): boolean {
    const now = performance.now();
    const prev = this.lastPlayedMap[key] || 0;
    if (now - prev < minIntervalMs) return false;
    this.lastPlayedMap[key] = now;
    return true;
  }

  private playTone(
    freqStart: number,
    freqEnd: number,
    duration: number,
    type: OscillatorType,
    volume: number,
    delay = 0
  ): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain) return;
    const t0 = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(Math.max(20, freqStart), t0);
    if (freqEnd !== freqStart) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, freqEnd), t0 + duration);
    }
    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.linearRampToValueAtTime(volume, t0 + Math.min(0.015, duration * 0.25));
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);
    osc.connect(gain);
    gain.connect(this.sfxGain);
    osc.start(t0);
    osc.stop(t0 + duration + 0.02);
  }

  private playNoise(duration: number, filterFreq: number, volume: number, delay = 0): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain) return;
    const t0 = ctx.currentTime + delay;
    const bufferSize = Math.max(256, Math.floor(ctx.sampleRate * duration));
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / bufferSize, 1.4);
    }

    const src = ctx.createBufferSource();
    src.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(filterFreq, t0);
    filter.Q.value = 1.2;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(volume, t0);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(this.sfxGain);
    src.start(t0);
  }

  public startArenaAmbience(arenaIndex: number): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.musicGain) return;
    if (this.currentAmbientArena === arenaIndex && this.ambientNodes.length > 0) return;

    this.stopArenaAmbience();
    this.currentAmbientArena = arenaIndex;

    // Arena temasına uygun atmosferik akor dronu
    const chords: Record<number, number[]> = {
      0: [130.81, 196.0, 246.94, 293.66], // Zümrüt Geçidi: Cmaj9 sıcak mistik
      1: [98.0, 146.83, 174.61, 233.08], // Obsidyen Ocakları: Gm derin demirhane
      2: [146.83, 220.0, 261.63, 329.63], // Buzul Gökadası: Dm9 kristal kutup
    };
    const freqs = chords[arenaIndex] || chords[0];
    const now = ctx.currentTime;

    for (let i = 0; i < freqs.length; i++) {
      const osc = ctx.createOscillator();
      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      const gain = ctx.createGain();

      osc.type = i === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(freqs[i], now);

      lfo.type = 'sine';
      lfo.frequency.setValueAtTime(0.12 + i * 0.05, now);
      lfoGain.gain.setValueAtTime(0.015, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(i === 0 ? 0.08 : 0.035, now + 1.5);

      lfo.connect(lfoGain);
      lfoGain.connect(gain.gain);
      osc.connect(gain);
      gain.connect(this.musicGain);

      osc.start(now);
      lfo.start(now);
      this.ambientNodes.push({ osc, gain });
    }
  }

  public stopArenaAmbience(): void {
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    for (const node of this.ambientNodes) {
      try {
        node.gain.gain.setTargetAtTime(0.0001, now, 0.15);
        node.osc.stop(now + 0.5);
      } catch {
        // ignore
      }
    }
    this.ambientNodes = [];
    this.currentAmbientArena = -1;
  }

  public play(soundId: string): void {
    switch (soundId) {
      case 'ui_click':
        this.playTone(520, 680, 0.06, 'sine', 0.14);
        break;
      case 'card_select':
        this.playTone(440, 660, 0.09, 'triangle', 0.2);
        this.playTone(660, 880, 0.08, 'sine', 0.12, 0.04);
        break;
      case 'card_cancel':
        this.playTone(380, 240, 0.09, 'triangle', 0.16);
        break;
      case 'card_error':
        if (!this.throttle('err', 150)) return;
        this.playTone(170, 130, 0.14, 'sawtooth', 0.18);
        break;
      case 'deploy_troop':
        this.playTone(180, 95, 0.16, 'sine', 0.28);
        this.playTone(480, 720, 0.15, 'triangle', 0.16, 0.03);
        this.playNoise(0.11, 900, 0.14);
        break;
      case 'deploy_heavy':
        this.playTone(120, 48, 0.34, 'sawtooth', 0.34);
        this.playNoise(0.28, 350, 0.3);
        break;
      case 'deploy_building':
        this.playTone(210, 140, 0.18, 'square', 0.18);
        this.playTone(320, 420, 0.14, 'triangle', 0.18, 0.08);
        this.playNoise(0.15, 700, 0.2);
        break;
      case 'sword_hit':
        if (!this.throttle('sword', 55)) return;
        this.playNoise(0.08, 2400, 0.16);
        this.playTone(720, 320, 0.07, 'triangle', 0.14);
        break;
      case 'heavy_slam':
        if (!this.throttle('slam', 90)) return;
        this.playTone(135, 52, 0.22, 'sine', 0.3);
        this.playNoise(0.18, 420, 0.26);
        break;
      case 'bow_shoot':
        if (!this.throttle('bow', 65)) return;
        this.playTone(620, 280, 0.09, 'triangle', 0.13);
        this.playNoise(0.06, 3200, 0.1);
        break;
      case 'gun_shoot':
        if (!this.throttle('gun', 80)) return;
        this.playNoise(0.14, 1600, 0.26);
        this.playTone(260, 80, 0.14, 'sawtooth', 0.22);
        break;
      case 'frost_cast':
        if (!this.throttle('frost', 80)) return;
        this.playTone(980, 1480, 0.16, 'sine', 0.14);
        this.playNoise(0.12, 4200, 0.12);
        break;
      case 'fire_blast':
        if (!this.throttle('fire', 80)) return;
        this.playNoise(0.24, 650, 0.26);
        this.playTone(220, 75, 0.22, 'sawtooth', 0.2);
        break;
      case 'laser_tick':
        if (!this.throttle('laser', 130)) return;
        this.playTone(420, 580, 0.11, 'sawtooth', 0.1);
        break;
      case 'heal_chime':
        if (!this.throttle('heal', 160)) return;
        this.playTone(587, 880, 0.2, 'sine', 0.13);
        this.playTone(880, 1174, 0.22, 'sine', 0.1, 0.06);
        break;
      case 'tower_shoot':
        if (!this.throttle('tshoot', 70)) return;
        this.playTone(540, 260, 0.1, 'triangle', 0.15);
        break;
      case 'tower_awake':
        this.playTone(196, 392, 0.35, 'sawtooth', 0.25);
        this.playTone(293, 587, 0.4, 'triangle', 0.22, 0.12);
        break;
      case 'tower_destroy':
        this.playTone(150, 38, 0.65, 'sawtooth', 0.38);
        this.playNoise(0.6, 380, 0.42);
        this.playTone(523, 659, 0.35, 'triangle', 0.24, 0.25);
        break;
      case 'spell_meteor':
        this.playTone(420, 110, 0.42, 'sawtooth', 0.26);
        this.playNoise(0.45, 480, 0.38, 0.18);
        this.playTone(130, 42, 0.45, 'sine', 0.36, 0.2);
        break;
      case 'spell_zap':
        this.playNoise(0.18, 3600, 0.32);
        this.playTone(1350, 220, 0.18, 'sawtooth', 0.28);
        break;
      case 'spell_haste':
        this.playTone(392, 587, 0.25, 'triangle', 0.22);
        this.playTone(587, 784, 0.32, 'sine', 0.2, 0.09);
        break;
      case 'spell_freeze':
        this.playTone(1200, 620, 0.35, 'sine', 0.24);
        this.playTone(1650, 2100, 0.28, 'triangle', 0.18, 0.05);
        this.playNoise(0.28, 4600, 0.22);
        break;
      case 'match_start':
        this.playTone(261.6, 261.6, 0.18, 'sawtooth', 0.22, 0);
        this.playTone(329.6, 329.6, 0.18, 'sawtooth', 0.22, 0.16);
        this.playTone(392.0, 392.0, 0.22, 'sawtooth', 0.24, 0.32);
        this.playTone(523.25, 523.25, 0.48, 'sawtooth', 0.28, 0.5);
        break;
      case 'phase_up':
        this.playTone(330, 660, 0.35, 'triangle', 0.24);
        this.playTone(495, 990, 0.4, 'sine', 0.2, 0.12);
        break;
      case 'victory':
        this.playTone(392, 392, 0.18, 'triangle', 0.28, 0);
        this.playTone(523.25, 523.25, 0.18, 'triangle', 0.28, 0.18);
        this.playTone(659.25, 659.25, 0.2, 'triangle', 0.28, 0.36);
        this.playTone(783.99, 783.99, 0.65, 'sawtooth', 0.26, 0.56);
        break;
      case 'defeat':
        this.playTone(392, 370, 0.28, 'sawtooth', 0.22, 0);
        this.playTone(349.2, 329.6, 0.28, 'sawtooth', 0.22, 0.28);
        this.playTone(311.1, 261.6, 0.65, 'sawtooth', 0.24, 0.56);
        break;
      case 'chest_open':
        this.playNoise(0.2, 1200, 0.22);
        this.playTone(329.6, 440, 0.18, 'triangle', 0.24, 0.08);
        this.playTone(440, 554.37, 0.18, 'triangle', 0.24, 0.22);
        this.playTone(554.37, 659.25, 0.22, 'triangle', 0.26, 0.36);
        this.playTone(880, 880, 0.5, 'sine', 0.28, 0.52);
        break;
      case 'upgrade':
        this.playTone(440, 587.3, 0.15, 'triangle', 0.24, 0);
        this.playTone(587.3, 880, 0.32, 'sine', 0.28, 0.14);
        break;
    }
  }
}

export const soundEngine = new SoundEngine();
