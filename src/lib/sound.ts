// Pure Web Audio tactile synthesis for subtle physical interface feedback (opt-in, zero external audio assets)

class TactileAudioEngine {
  private ctx: AudioContext | null = null
  private enabled = false

  public isEnabled(): boolean {
    return this.enabled
  }

  public setEnabled(next: boolean): void {
    this.enabled = next
    if (next) {
      this.playClick(640, 0.035)
    }
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined' || !this.enabled) return null
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
      if (!AudioCtx) return null
      this.ctx = new AudioCtx()
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume()
    }
    return this.ctx
  }

  public playTick(freq = 920): void {
    const ctx = this.ensureContext()
    if (!ctx) return

    const now = ctx.currentTime
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()

    osc.type = 'triangle'
    osc.frequency.setValueAtTime(freq, now)
    osc.frequency.exponentialRampToValueAtTime(280, now + 0.018)

    gain.gain.setValueAtTime(0.035, now)
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.022)

    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.start(now)
    osc.stop(now + 0.025)
  }

  public playClick(freq = 520, volume = 0.05): void {
    const ctx = this.ensureContext()
    if (!ctx) return

    const now = ctx.currentTime
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()

    osc.type = 'sine'
    osc.frequency.setValueAtTime(freq, now)
    osc.frequency.exponentialRampToValueAtTime(140, now + 0.045)

    gain.gain.setValueAtTime(volume, now)
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.05)

    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.start(now)
    osc.stop(now + 0.055)
  }
}

export const tactileSound = new TactileAudioEngine()
