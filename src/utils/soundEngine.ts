import { SoundtrackId } from "../types/meeting";

class SoundEngine {
  private ctx: AudioContext | null = null;
  private isAlarmPlaying = false;
  private alarmInterval: number | null = null;
  private customAudioElement: HTMLAudioElement | null = null;
  private onVisualizerTick?: (levels: number[]) => void;
  private visualizerInterval: number | null = null;

  private initContext(): AudioContext {
    if (!this.ctx || this.ctx.state === "closed") {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === "suspended") {
      this.ctx.resume();
    }
    return this.ctx;
  }

  public setVisualizerCallback(cb?: (levels: number[]) => void) {
    this.onVisualizerTick = cb;
  }

  private triggerVisualizerEffect(durationMs: number) {
    if (this.visualizerInterval) clearInterval(this.visualizerInterval);
    const start = Date.now();
    this.visualizerInterval = window.setInterval(() => {
      const elapsed = Date.now() - start;
      if (elapsed > durationMs && !this.isAlarmPlaying) {
        if (this.visualizerInterval) clearInterval(this.visualizerInterval);
        this.visualizerInterval = null;
        this.onVisualizerTick?.([0, 0, 0, 0, 0]);
        return;
      }
      const t = elapsed / 100;
      const levels = [
        Math.max(10, Math.sin(t * 1.2) * 50 + 50),
        Math.max(15, Math.cos(t * 1.8) * 45 + 55),
        Math.max(20, Math.sin(t * 2.4 + 1) * 40 + 60),
        Math.max(15, Math.cos(t * 1.5 + 2) * 45 + 55),
        Math.max(10, Math.sin(t * 0.9 + 3) * 50 + 50),
      ];
      this.onVisualizerTick?.(levels);
    }, 50);
  }

  public playCustomAudio(audioUrl: string, volume = 0.8, onEnded?: () => void): number {
    this.stopCustomAudio();
    const audio = new Audio(audioUrl);
    audio.volume = Math.max(0, Math.min(1, volume));
    this.customAudioElement = audio;

    let estimatedDuration = 4000;
    audio.onloadedmetadata = () => {
      if (audio.duration && !isNaN(audio.duration)) {
        estimatedDuration = audio.duration * 1000;
      }
    };

    audio.onended = () => {
      this.stopVisualizer();
      onEnded?.();
    };

    audio.play().catch(() => {
      // Fallback
    });

    this.triggerVisualizerEffect(estimatedDuration);
    return estimatedDuration;
  }

  public stopCustomAudio() {
    if (this.customAudioElement) {
      this.customAudioElement.pause();
      this.customAudioElement.currentTime = 0;
      this.customAudioElement = null;
    }
  }

  public playSoundtrack(id: SoundtrackId, volume = 0.8, customAudioUrl?: string): number {
    if (id === "custom" && customAudioUrl) {
      return this.playCustomAudio(customAudioUrl, volume);
    }

    const ctx = this.initContext();
    const now = ctx.currentTime;
    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(volume, now);
    masterGain.connect(ctx.destination);

    let durationMs = 2500;

    switch (id) {
      case "zen-chime":
        durationMs = this.playZenChime(ctx, masterGain, now);
        break;
      case "crystal-harp":
        durationMs = this.playCrystalHarp(ctx, masterGain, now);
        break;
      case "cyber-pulse":
        durationMs = this.playCyberPulse(ctx, masterGain, now);
        break;
      case "radiant-bell":
        durationMs = this.playRadiantBell(ctx, masterGain, now);
        break;
      case "executive-alert":
        durationMs = this.playExecutiveAlert(ctx, masterGain, now);
        break;
      case "morning-breeze":
        durationMs = this.playMorningBreeze(ctx, masterGain, now);
        break;
      default:
        durationMs = this.playZenChime(ctx, masterGain, now);
    }

    this.triggerVisualizerEffect(durationMs);
    return durationMs;
  }

  private playZenChime(ctx: AudioContext, destination: GainNode, now: number): number {
    const freqs = [432, 864, 1296, 216];
    const weights = [0.6, 0.25, 0.15, 0.4];

    freqs.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = i === 3 ? "triangle" : "sine";
      osc.frequency.setValueAtTime(freq, now);

      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(weights[i], now + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 2.6);

      osc.connect(gain);
      gain.connect(destination);

      osc.start(now);
      osc.stop(now + 2.7);
    });

    return 2700;
  }

  private playCrystalHarp(ctx: AudioContext, destination: GainNode, now: number): number {
    const notes = [1046.5, 1318.5, 1567.98, 1975.53, 2093.0];
    const noteDelay = 0.09;

    notes.forEach((freq, idx) => {
      const startTime = now + idx * noteDelay;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, startTime);

      gain.gain.setValueAtTime(0, startTime);
      gain.gain.linearRampToValueAtTime(0.4, startTime + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, startTime + 1.8);

      osc.connect(gain);
      gain.connect(destination);

      osc.start(startTime);
      osc.stop(startTime + 1.9);
    });

    return 2400;
  }

  private playCyberPulse(ctx: AudioContext, destination: GainNode, now: number): number {
    const notes = [587.33, 739.99, 880.0, 1174.66];
    const noteDelay = 0.12;

    notes.forEach((freq, idx) => {
      const startTime = now + idx * noteDelay;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, startTime);
      osc.frequency.exponentialRampToValueAtTime(freq * 0.97, startTime + 0.25);

      gain.gain.setValueAtTime(0, startTime);
      gain.gain.linearRampToValueAtTime(0.45, startTime + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.6);

      osc.connect(gain);
      gain.connect(destination);

      osc.start(startTime);
      osc.stop(startTime + 0.65);
    });

    return 1500;
  }

  private playRadiantBell(ctx: AudioContext, destination: GainNode, now: number): number {
    const chords = [
      { freq: 698.46, time: 0 },
      { freq: 880.0, time: 0.18 },
      { freq: 1046.5, time: 0.36 },
    ];

    chords.forEach((chord) => {
      const startTime = now + chord.time;
      [-2, 0, 2].forEach((detune) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = "sine";
        osc.frequency.setValueAtTime(chord.freq, startTime);
        osc.detune.setValueAtTime(detune * 4, startTime);

        gain.gain.setValueAtTime(0, startTime);
        gain.gain.linearRampToValueAtTime(0.25, startTime + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.0005, startTime + 2.2);

        osc.connect(gain);
        gain.connect(destination);

        osc.start(startTime);
        osc.stop(startTime + 2.3);
      });
    });

    return 2800;
  }

  private playExecutiveAlert(ctx: AudioContext, destination: GainNode, now: number): number {
    const tones = [880, 1108.73, 1318.51];
    tones.forEach((freq, idx) => {
      const startTime = now + idx * 0.08;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, startTime);

      gain.gain.setValueAtTime(0, startTime);
      gain.gain.linearRampToValueAtTime(0.35, startTime + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.9);

      osc.connect(gain);
      gain.connect(destination);

      osc.start(startTime);
      osc.stop(startTime + 1.0);
    });

    return 1400;
  }

  private playMorningBreeze(ctx: AudioContext, destination: GainNode, now: number): number {
    const notes = [783.99, 880.0, 1046.5, 1174.66, 1318.51];
    notes.forEach((freq, idx) => {
      const startTime = now + idx * 0.1;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, startTime);

      gain.gain.setValueAtTime(0, startTime);
      gain.gain.linearRampToValueAtTime(0.3, startTime + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0008, startTime + 1.8);

      osc.connect(gain);
      gain.connect(destination);

      osc.start(startTime);
      osc.stop(startTime + 1.9);
    });

    return 2600;
  }

  public playHapticClick() {
    try {
      const ctx = this.initContext();
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(320, now);
      osc.frequency.exponentialRampToValueAtTime(80, now + 0.04);

      gain.gain.setValueAtTime(0.15, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.04);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + 0.045);
    } catch {
      // Ignore click audio errors
    }
  }

  public startAlarmLoop(id: SoundtrackId, volume = 0.9, customAudioUrl?: string): () => void {
    this.stopAlarm();
    this.isAlarmPlaying = true;

    if (id === "custom" && customAudioUrl) {
      const playLoop = () => {
        if (!this.isAlarmPlaying) return;
        this.playCustomAudio(customAudioUrl, volume, () => {
          if (this.isAlarmPlaying) {
            setTimeout(playLoop, 500);
          }
        });
      };
      playLoop();
      return () => this.stopAlarm();
    }

    const duration = this.playSoundtrack(id, volume);
    const intervalMs = Math.max(duration + 400, 3000);
    this.alarmInterval = window.setInterval(() => {
      if (!this.isAlarmPlaying) return;
      this.playSoundtrack(id, volume);
    }, intervalMs);

    return () => this.stopAlarm();
  }

  private stopVisualizer() {
    if (this.visualizerInterval) {
      clearInterval(this.visualizerInterval);
      this.visualizerInterval = null;
    }
    this.onVisualizerTick?.([0, 0, 0, 0, 0]);
  }

  public stopAlarm() {
    this.isAlarmPlaying = false;
    this.stopCustomAudio();
    if (this.alarmInterval) {
      clearInterval(this.alarmInterval);
      this.alarmInterval = null;
    }
    this.stopVisualizer();
  }
}

export const soundEngine = new SoundEngine();
