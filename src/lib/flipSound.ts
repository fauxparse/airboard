let engine: { context: AudioContext; buffer: AudioBuffer; output: DynamicsCompressorNode } | undefined
let listeners = 0

const unlock = () => {
  if (!engine && typeof AudioContext !== 'undefined') {
    const context = new AudioContext()
    const buffer = context.createBuffer(1, Math.ceil(context.sampleRate * 0.09), context.sampleRate)
    const samples = buffer.getChannelData(0)
    const lowpass = 1 - Math.exp(-2 * Math.PI * 1800 / context.sampleRate)
    const highpass = 1 - Math.exp(-2 * Math.PI * 180 / context.sampleRate)
    let softNoise = 0
    let lowNoise = 0
    for (let i = 0; i < samples.length; i++) {
      const t = i / context.sampleRate
      softNoise += lowpass * (Math.random() * 2 - 1 - softNoise)
      lowNoise += highpass * (softNoise - lowNoise)
      const attack = 1 - Math.exp(-t / 0.005)
      const release = Math.min(1, (samples.length - 1 - i) / (context.sampleRate * 0.015))
      const flutter = 0.75 + 0.25 * Math.sin(2 * Math.PI * 38 * t)
      samples[i] = (softNoise - lowNoise) * attack * release * Math.exp(-t * 32) * flutter
    }
    const output = context.createDynamicsCompressor()
    output.threshold.value = -24
    output.knee.value = 18
    output.ratio.value = 12
    output.attack.value = 0.001
    output.release.value = 0.08
    const volume = context.createGain()
    volume.gain.value = 0.28
    output.connect(volume).connect(context.destination)
    engine = { context, buffer, output }
  }
  if (engine?.context.state === 'suspended') {
    void engine.context.resume().catch(() => {
      // A later user gesture can retry if the browser still blocks audio.
    })
  }
}

export const listenForAudioUnlock = () => {
  if (listeners++ === 0) {
    document.addEventListener('pointerdown', unlock, true)
    document.addEventListener('keydown', unlock, true)
  }
  return () => {
    if (--listeners === 0) {
      document.removeEventListener('pointerdown', unlock, true)
      document.removeEventListener('keydown', unlock, true)
    }
  }
}

export const playFlipSound = (duration: number, final: boolean): (() => void) | undefined => {
  if (!engine || engine.context.state !== 'running' || document.hidden) return
  const { context, buffer, output } = engine
  const start = context.currentTime
  // Final impacts follow the contact points in --ease-in-bounce.
  const impacts: [position: number, volume: number][] = final
    ? [[0, 0.3], [0.318, 1], [0.727, 0.45], [0.864, 0.22], [1, 0.1]]
    : [[0, 0.3], [0.8, 0.8]]
  const sources = impacts.map(([position, volume]) => {
    const source = context.createBufferSource()
    const gain = context.createGain()
    source.buffer = buffer
    source.playbackRate.value = 0.92 + Math.random() * 0.16
    gain.gain.value = volume
    source.connect(gain).connect(output)
    source.onended = () => {
      source.disconnect()
      gain.disconnect()
    }
    source.start(start + duration * position)
    return source
  })
  return () => {
    for (const source of sources) source.stop()
  }
}
