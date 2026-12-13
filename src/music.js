// Original eight-bar compositions. Each has its own voicing, tempo, rhythm and lead.
export const tracks = [
  {
    name: 'Midnight Coding',
    bpm: 78,
    beats: [0, 5],
    swing: 0.54,
    notes: [0, 3, 4, 7],
    chords: [
      [41, 57, 60, 64, 67],
      [43, 55, 59, 62, 69],
      [40, 55, 59, 62, 67],
      [45, 57, 60, 64, 71],
      [41, 57, 60, 64, 67],
      [43, 55, 60, 62, 69],
      [40, 56, 59, 62, 64],
      [45, 55, 59, 60, 64],
    ],
    melody: [
      [76, 0, 72, 0],
      [71, 69, 0, 67],
      [0, 71, 74, 0],
      [72, 0, 0, 67],
      [69, 72, 0, 76],
      [74, 0, 69, 0],
      [71, 68, 0, 64],
      [67, 69, 0, 0],
    ],
  },
  {
    name: 'Rainy Night',
    bpm: 65,
    beats: [0],
    swing: 0.5,
    notes: [1, 3, 6],
    chords: [
      [38, 53, 57, 60, 64],
      [34, 53, 57, 60, 65],
      [41, 52, 55, 57, 60],
      [36, 52, 55, 62, 64],
      [38, 53, 57, 60, 67],
      [34, 53, 57, 62, 65],
      [43, 53, 58, 62, 65],
      [33, 52, 55, 58, 61],
    ],
    melody: [
      [69, 65, 64],
      [62, 0, 65],
      [64, 60, 0],
      [62, 64, 67],
      [69, 72, 0],
      [70, 69, 65],
      [67, 70, 0],
      [64, 61, 0],
    ],
  },
  {
    name: 'Sakura Sunset',
    bpm: 84,
    beats: [0, 6],
    swing: 0.515,
    notes: [0, 1, 3, 5, 6],
    chords: [
      [42, 58, 61, 65, 68],
      [44, 56, 60, 63, 70],
      [41, 56, 60, 63, 68],
      [46, 56, 61, 65, 68],
      [39, 55, 58, 61, 65],
      [44, 54, 60, 63, 68],
      [37, 53, 56, 60, 63],
      [37, 55, 58, 61, 65],
    ],
    melody: [
      [77, 0, 80, 82, 0],
      [80, 77, 75, 0, 73],
      [72, 73, 77, 0, 80],
      [82, 0, 85, 80, 0],
      [75, 77, 78, 0, 82],
      [80, 0, 75, 72, 0],
      [73, 0, 77, 75, 0],
      [73, 0, 70, 73, 0],
    ],
  },
  {
    name: 'Coffee Break',
    bpm: 94,
    beats: [0, 3, 6],
    swing: 0.585,
    notes: [0, 2, 3, 5, 7],
    chords: [
      [43, 54, 57, 59, 62],
      [40, 56, 59, 62, 65],
      [45, 55, 60, 64, 67],
      [38, 54, 60, 64, 69],
      [47, 57, 62, 66, 69],
      [40, 56, 59, 62, 65],
      [45, 55, 60, 64, 67],
      [38, 54, 57, 60, 64],
    ],
    melody: [
      [71, 0, 74, 78, 0],
      [76, 74, 0, 71, 68],
      [69, 0, 72, 76, 79],
      [78, 0, 74, 72, 0],
      [71, 74, 0, 78, 81],
      [80, 76, 74, 0, 71],
      [72, 0, 76, 67, 0],
      [69, 72, 0, 74, 0],
    ],
  },
]
function wire(ctx, output, kind, freq, q) {
  const f = ctx.createBiquadFilter()
  f.type = kind
  f.frequency.value = freq
  f.Q.value = q
  f.connect(output)
  return f
}
function gain(ctx, out, n) {
  const node = ctx.createGain()
  node.gain.value = n
  node.connect(out)
  return node
}
export function createPlayer() {
  const ctx = new (window.AudioContext || window.webkitAudioContext)()
  const out = gain(ctx, ctx.destination, 0.55)
  const meter = ctx.createAnalyser()
  meter.fftSize = 1024
  meter.smoothingTimeConstant = 0.7
  meter.connect(out)
  const values = new Uint8Array(meter.frequencyBinCount)
  let timer = null,
    step = 0,
    next = 0,
    song,
    bus,
    echo,
    weather,
    active = -1,
    closed = false
  const noise = ctx.createBuffer(2, ctx.sampleRate * 6, ctx.sampleRate)
  for (let side = 0; side < 2; side++) {
    const channel = noise.getChannelData(side)
    for (let i = 0; i < channel.length; i++) channel[i] = Math.random() * 2 - 1
  }
  function envelope(node, at, len, level, attack, delay = false) {
    const amp = gain(ctx, bus, 0)
    amp.gain.setValueAtTime(0, at)
    amp.gain.linearRampToValueAtTime(level, at + attack)
    amp.gain.exponentialRampToValueAtTime(0.0001, at + len)
    if (delay) amp.connect(echo)
    node.connect(amp)
    node.start(at)
    node.stop(at + len + 0.02)
  }
  function key(note, t, len, volume, lead = false) {
    const root = 440 * 2 ** ((note - 69) / 12)
    const coefficients = [
      [1, 0.14, 0.04],
      [1, 0.09, 0.035],
      [1, 0.24, 0.1],
      [1, 0.19, 0.04],
    ][active]
    coefficients.forEach((v, i) => {
      const tone = ctx.createOscillator()
      tone.frequency.value = root * (1 + i) * (1 + i * 0.00055)
      envelope(tone, t, len / Math.sqrt(i + 1), v * volume, active === 1 ? 0.055 : 0.014, lead)
    })
  }
  function tick(t) {
    const bar = Math.floor(step / 8),
      i = step % 8
    const [bass, ...notes] = song.chords[bar]
    if (song.beats.includes(i)) {
      notes.forEach((n, j) =>
        key(
          n,
          t + j * [0.014, 0.132, 0.059, 0.009][active],
          i ? 1.25 : active === 1 ? 5 : 3.25,
          i ? 0.047 : 0.091,
        ),
      )
      key(bass, t, active === 3 ? 1.1 : 2.6, i ? 0.105 : 0.18)
      if (active !== 1) {
        const kick = ctx.createOscillator()
        kick.frequency.setValueAtTime(120, t)
        kick.frequency.exponentialRampToValueAtTime(47, t + 0.122)
        envelope(kick, t, 0.33, 0.301, 0.006)
      }
    }
    const n = song.melody[bar][song.notes.indexOf(i)]
    if (n) key(n, t + 0.045, [2.4, 3.75, 2.05, 1.34][active], active === 2 ? 0.061 : 0.086, true)
    if (active !== 1) {
      const hat = ctx.createBufferSource()
      hat.buffer = noise
      const snare = i % 4 === 2
      envelope(hat, t + 0.013, snare ? 0.2 : 0.06, snare ? 0.041 : 0.012, 0.004)
    }
  }
  function schedule() {
    if (active < 0 || ctx.state !== 'running') return
    next = Math.max(ctx.currentTime + 0.022, next)
    while (next < ctx.currentTime + 0.24) {
      tick(next)
      next += (60 / song.bpm) * (step % 2 ? 1 - song.swing : song.swing)
      step = (step + 1) % 64
    }
  }
  let lastTrack = -1,
    resumeStep = 0,
    standby
  function setTrack(id) {
    if (active === id) return
    clearInterval(timer)
    if (bus) {
      const old = bus
      old.gain.setTargetAtTime(0, ctx.currentTime, 0.028)
      setTimeout(() => old.disconnect(), 200)
      bus = null
    }
    if (active >= 0) {
      lastTrack = active
      resumeStep = step
    }
    active = id
    if (id < 0) return
    song = tracks[id]
    step = id === lastTrack ? resumeStep : 0
    next = 0
    bus = gain(ctx, meter, 0.68)
    echo = ctx.createDelay()
    echo.delayTime.value = 45 / song.bpm
    echo.connect(gain(ctx, bus, id === 1 ? 0.29 : 0.17))
    schedule()
    timer = setInterval(schedule, 78)
  }
  function setRain(enabled) {
    if (enabled === Boolean(weather)) return
    if (!enabled) {
      const old = weather
      old.level.gain.setTargetAtTime(0, ctx.currentTime, 0.09)
      old.noise.stop(ctx.currentTime + 0.55)
      old.wind.stop(ctx.currentTime + 0.55)
      setTimeout(() => old.level.disconnect(), 650)
      weather = null
      return
    }
    const source = ctx.createBufferSource()
    source.buffer = noise
    source.loop = true
    const level = gain(ctx, out, 0)
    source.connect(wire(ctx, gain(ctx, level, 0.55), 'lowpass', 980, 0.45))
    source.connect(wire(ctx, gain(ctx, level, 0.25), 'bandpass', 3800, 0.92))
    const wind = ctx.createOscillator()
    wind.frequency.value = 0.145
    wind.connect(gain(ctx, level.gain, 0.012))
    wind.start()
    source.start()
    level.gain.setTargetAtTime(0.165, ctx.currentTime, 0.16)
    weather = { noise: source, wind, level }
  }
  return {
    change(id, rain, volume) {
      if (closed) return
      out.gain.setTargetAtTime(volume / 100, ctx.currentTime, 0.025)
      setTrack(id)
      setRain(rain)
      clearTimeout(standby)
      if (id !== -1 || rain) return ctx.resume().then(schedule)
      standby = setTimeout(() => {
        if (!closed) ctx.suspend()
      }, 720)
      return Promise.resolve()
    },
    level(value) {
      out.gain.setTargetAtTime(value / 100, ctx.currentTime, 0.025)
    },
    sample() {
      meter.getByteFrequencyData(values)
      return [2, 3, 4, 5, 6, 8, 10, 13, 17].map((bin) => Math.max(0.15, (values[bin] - 40) / 155))
    },
    close() {
      closed = true
      clearTimeout(standby)
      clearInterval(timer)
      ctx.close()
    },
  }
}
