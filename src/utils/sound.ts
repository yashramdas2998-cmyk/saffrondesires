// 🔊 Synthesized Tactile Web Audio UI Feedback (Zero External Assets Required)
class SoundManager {
  private ctx: AudioContext | null = null;
  // Sound is opt-in: motion can autoplay, audio should not.
  private isMuted: boolean = true;
  private typingAudio: HTMLAudioElement | null = null;

  private init() {
    if (!this.ctx && typeof window !== "undefined") {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === "suspended") {
      this.ctx.resume();
    }
  }

  public toggleMute(): boolean {
    this.isMuted = !this.isMuted;
    if (this.isMuted) this.stopTypingLoop();
    return this.isMuted;
  }

  public getMuted(): boolean {
    return this.isMuted;
  }

  private getTypingAudio(): HTMLAudioElement | null {
    if (typeof window === "undefined") return null;
    if (!this.typingAudio) {
      this.typingAudio = new Audio("/audio/keyboard-typing.mp3");
      this.typingAudio.loop = true;
      this.typingAudio.preload = "auto";
      this.typingAudio.volume = 0.16;
    }
    return this.typingAudio;
  }

  public startTypingLoop() {
    if (this.isMuted) return;
    const audio = this.getTypingAudio();
    if (!audio || !audio.paused) return;

    audio.currentTime = 0;
    void audio.play().catch(() => {
      // Initial autoplay may be blocked; Replay starts it after user interaction.
    });
  }

  public stopTypingLoop() {
    if (!this.typingAudio) return;
    this.typingAudio.pause();
    this.typingAudio.currentTime = 0;
  }

  // Soft, Organic Mechanical Keyboard Keystroke Click ("Thock")
  public playKeyClick() {
    if (this.isMuted) return;
    this.init();
    if (!this.ctx) return;

    try {
      const now = this.ctx.currentTime;
      const microPitch = (Math.random() - 0.5) * 60; // Natural micro-variation per key

      // 1. Soft acoustic key-cap click (Low-passed noise burst)
      const bufferSize = Math.floor(this.ctx.sampleRate * 0.008); // 8ms transient
      const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1;
      }

      const noise = this.ctx.createBufferSource();
      noise.buffer = buffer;

      const noiseFilter = this.ctx.createBiquadFilter();
      noiseFilter.type = "bandpass";
      noiseFilter.frequency.setValueAtTime(1100 + microPitch, now);
      noiseFilter.Q.setValueAtTime(1.8, now);

      const noiseGain = this.ctx.createGain();
      noiseGain.gain.setValueAtTime(0.025, now);
      noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 0.008);

      noise.connect(noiseFilter);
      noiseFilter.connect(noiseGain);
      noiseGain.connect(this.ctx.destination);
      noise.start(now);

      // 2. Deep key-switch bottom-out body thud
      const bodyOsc = this.ctx.createOscillator();
      const bodyGain = this.ctx.createGain();

      bodyOsc.type = "sine";
      bodyOsc.frequency.setValueAtTime(220 + microPitch * 0.5, now);
      bodyOsc.frequency.exponentialRampToValueAtTime(70, now + 0.018);

      bodyGain.gain.setValueAtTime(0.035, now);
      bodyGain.gain.exponentialRampToValueAtTime(0.001, now + 0.018);

      bodyOsc.connect(bodyGain);
      bodyGain.connect(this.ctx.destination);
      bodyOsc.start(now);
      bodyOsc.stop(now + 0.018);
    } catch {
      // Gracefully handle autoplay policies
    }
  }

  // Soft Mechanical Backspace Key Thump
  public playKeyBackspace() {
    if (this.isMuted) return;
    this.init();
    if (!this.ctx) return;

    try {
      const now = this.ctx.currentTime;
      const microPitch = (Math.random() - 0.5) * 30;

      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(160 + microPitch, now);
      osc.frequency.exponentialRampToValueAtTime(55, now + 0.022);

      gain.gain.setValueAtTime(0.04, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.022);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(now);
      osc.stop(now + 0.022);
    } catch {
      // Ignore
    }
  }

  // Crisp UI selection click sound
  public playClick() {
    if (this.isMuted) return;
    this.init();
    if (!this.ctx) return;

    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(600, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(180, this.ctx.currentTime + 0.03);

      gain.gain.setValueAtTime(0.05, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.03);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start();
      osc.stop(this.ctx.currentTime + 0.03);
    } catch {
      // Gracefully handle browser autoplay policies
    }
  }

  // Subtle hover tick sound
  public playHover() {
    if (this.isMuted) return;
    this.init();
    if (!this.ctx) return;

    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = "triangle";
      osc.frequency.setValueAtTime(320, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(100, this.ctx.currentTime + 0.015);

      gain.gain.setValueAtTime(0.015, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.015);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start();
      osc.stop(this.ctx.currentTime + 0.015);
    } catch {
      // Ignore
    }
  }

  // Upward tab snap sound
  public playSnap() {
    if (this.isMuted) return;
    this.init();
    if (!this.ctx) return;

    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(300, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(800, this.ctx.currentTime + 0.04);

      gain.gain.setValueAtTime(0.04, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.04);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start();
      osc.stop(this.ctx.currentTime + 0.04);
    } catch {
      // Ignore
    }
  }
}

export const soundManager = new SoundManager();
