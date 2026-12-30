type SoundType = 'click' | 'open' | 'reveal'

/**
 * 将自己的音频文件放到 public/sounds/，并保持以下文件名：
 * click.mp3、open.mp3、reveal.mp3。
 * 如果暂时没有对应文件，播放时会静默跳过，不影响盲盒交互。
 */
const SOUND_FILES: Record<SoundType, string> = {
  click: '/sounds/click.mp3',
  open: '/sounds/open.mp3',
  reveal: '/sounds/reveal.mp3',
}

const audioCache = new Map<SoundType, HTMLAudioElement>()

function getAudio(type: SoundType): HTMLAudioElement | null {
  if (typeof window === 'undefined' || typeof Audio === 'undefined') return null

  let audio = audioCache.get(type)
  if (!audio) {
    audio = new Audio(SOUND_FILES[type])
    audio.preload = 'auto'
    audioCache.set(type, audio)
  }

  return audio
}

/** 播放指定音效；同一音效再次触发时从头播放。 */
export function playSound(type: SoundType, volume = 0.7) {
  try {
    const audio = getAudio(type)
    if (!audio) return

    audio.pause()
    audio.currentTime = 0
    audio.volume = Math.max(0, Math.min(1, volume))

    const playPromise = audio.play()
    if (playPromise) {
      void playPromise.catch((error: unknown) => {
        // 音频文件尚未放入 public/sounds，或浏览器阻止播放时，不影响主流程。
        console.warn(`音效播放失败（${type}）：`, error)
      })
    }
  } catch (error) {
    console.warn(`音效初始化失败（${type}）：`, error)
  }
}
