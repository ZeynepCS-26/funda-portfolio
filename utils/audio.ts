'use client';

class ProceduralAudioEngine {
  private ctx: AudioContext | null = null;
  private initialized = false;

  public init() {
    if (typeof window === 'undefined') return;
    if (!this.ctx) {
      // @ts-ignore - Vendor prefix fallback
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
    this.initialized = true;
  }

  // Generates a soft, muffled "thock" resembling a high-end mechanical keyboard or architectural relay switch
  public playHoverThock() {
    if (!this.ctx || !this.initialized) return;

    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    // Sound profile: very deep, quick sine pitch-drop
    osc.type = 'sine';
    osc.frequency.setValueAtTime(180, t); // Start mid-low
    osc.frequency.exponentialRampToValueAtTime(40, t + 0.08); // Drop abruptly

    // Envelope: sharp attack, immediate decay
    gain.gain.setValueAtTime(0, t);
    gain.gain.linearRampToValueAtTime(0.12, t + 0.01); // 0.12 prevents it from being too loud/annoying
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.08);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(t);
    osc.stop(t + 0.1);
  }

  // A slightly sharper, higher "click" for actual solid interactions
  public playClick() {
    if (!this.ctx || !this.initialized) return;

    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(300, t);
    osc.frequency.exponentialRampToValueAtTime(80, t + 0.05);

    gain.gain.setValueAtTime(0, t);
    gain.gain.linearRampToValueAtTime(0.15, t + 0.005);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.05);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(t);
    osc.stop(t + 0.06);
  }
}

export const audioEngine = new ProceduralAudioEngine();
