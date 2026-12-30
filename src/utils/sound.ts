type SoundType = 'click' | 'open' | 'reveal'

let audioContext: AudioContext | null = null

function getAudioContext() {
  if (typeof window === 'undefined') return null
  const AudioContextConstructor = window.AudioContext
  if (!AudioContextConstructor) return null

  if (!audioContext) audioContext = new AudioContextConstructor()
  if (audioContext.state === 'suspended') {
    void audioContext.resume().catch(() => undefined)
  }
  return audioContext
}

function playTone(
  context: AudioContext,
  frequency: number,
  startAt: number,
  duration: number,
  volume: number,
  type: OscillatorType = 'sine',
  endFrequency = frequency,
) {
  const oscillator = context.createOscillator()
  const gain = context.createGain()
  oscillator.type = type
  oscillator.frequency.setValueAtTime(frequency, startAt)
  oscillator.frequency.exponentialRampToValueAtTime(Math.max(1, endFrequency), startAt + duration)

  gain.gain.setValueAtTime(0.0001, startAt)
  gain.gain.exponentialRampToValueAtTime(volume, startAt + 0.015)
  gain.gain.exponentialRampToValueAtTime(0.0001, startAt + duration)

  oscillator.connect(gain)
  gain.connect(context.destination)
  oscillator.start(startAt)
  oscillator.stop(startAt + duration + 0.03)
}

function playClick(context: AudioContext, now: number) {
  playTone(context, 880, now, 0.16, 0.12, 'sine', 1320)
  playTone(context, 1320, now + 0.025, 0.2, 0.045, 'sine', 1760)
}

function playOpen(context: AudioContext, now: number) {
  playTone(context, 180, now, 0.72, 0.11, 'sine', 520)
  playTone(context, 360, now + 0.12, 0.82, 0.055, 'triangle', 920)
  playTone(context, 720, now + 0.48, 0.42, 0.035, 'sine', 1080)
}

function playReveal(context: AudioContext, now: number) {
  playTone(context, 1046.5, now, 0.72, 0.11, 'sine', 1568)
  playTone(context, 1318.5, now + 0.08, 0.78, 0.085, 'sine', 1976)
  playTone(context, 1760, now + 0.2, 0.9, 0.055, 'triangle', 2093)
}

export function playSound(type: SoundType) {
  try {
    const context = getAudioContext()
    if (!context) return
    const now = context.currentTime + 0.02

    if (type === 'click') playClick(context, now)
    if (type === 'open') playOpen(context, now)
    if (type === 'reveal') playReveal(context, now)
  } catch {
    // 音频不可用时不影响盲盒交互和动画。
  }
}
