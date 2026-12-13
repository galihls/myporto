import React, { useState, useEffect, useLayoutEffect, useRef } from 'react'
import {
  Sun,
  Sunset,
  MoonStar,
  Clock3,
  CloudRain,
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Volume1,
  VolumeX,
  Check,
  X,
  ChevronUp,
  Music2,
  Headphones,
  AudioLines,
} from 'lucide-react'
import { tracks, createPlayer } from './music'

export const moods = ['auto', 'morning', 'sunset', 'night']
const icons = [Clock3, Sun, Sunset, MoonStar]
const dictionary = {
  id: {
    theme: 'Suasana',
    names: ['Otomatis', 'Pagi', 'Senja', 'Malam'],
    local: 'Mengikuti jam perangkatmu',
    rain: 'Hujan',
    sound: 'Suara hujan',
    player: 'Pemutar lo-fi',
    prev: 'Lagu sebelumnya',
    next: 'Lagu berikutnya',
    mute: 'Bisukan',
    restore: 'Aktifkan suara',
    error: 'Audio belum bisa diputar. Ketuk putar untuk mencoba lagi.',
  },
  en: {
    theme: 'Scene',
    names: ['Automatic', 'Morning', 'Sunset', 'Night'],
    local: 'Follows your device clock',
    rain: 'Rain',
    sound: 'Rain sounds',
    player: 'Lo-fi player',
    prev: 'Previous track',
    next: 'Next track',
    mute: 'Mute',
    restore: 'Unmute',
    error: 'Audio could not start. Press play to try again.',
  },
}
function save(name, n) {
  try {
    localStorage.setItem('ag-' + name, n)
  } catch {}
}
function load(name, initial) {
  try {
    return localStorage.getItem('ag-' + name) ?? initial
  } catch {
    return initial
  }
}
function byTime() {
  const hour = new Date().getHours()
  return hour >= 6 && hour < 16 ? 'morning' : hour >= 16 && hour < 19 ? 'sunset' : 'night'
}
export function useScene() {
  const [choice, set] = useState(() => {
    const name = load('scene', 'auto')
    return moods.includes(name) ? name : 'auto'
  })
  const [actual, refresh] = useState(byTime)
  const [rain, setRain] = useState(false)
  useEffect(() => {
    const update = () => refresh(byTime())
    const timer = setInterval(update, 30000)
    document.addEventListener('visibilitychange', update)
    return () => {
      clearInterval(timer)
      document.removeEventListener('visibilitychange', update)
    }
  }, [])
  return {
    mode: choice === 'auto' ? actual : choice,
    choice,
    choose: (name) => {
      set(name)
      save('scene', name)
      refresh(byTime())
    },
    rain,
    setRain,
  }
}

function Meter({ active, engine }) {
  const ref = useRef(null)
  useEffect(() => {
    const bars = [...ref.current.children]
    if (!active || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      bars.forEach((b) => (b.style.transform = ''))
      return
    }
    let last = 0,
      raf
    function draw(t) {
      if (t - last >= 60) {
        const values = engine.current?.sample()
        if (values) bars.forEach((bar, i) => (bar.style.transform = 'scaleY(' + values[i] + ')'))
        last = t
      }
      raf = requestAnimationFrame(draw)
    }
    draw(0)
    return () => cancelAnimationFrame(raf)
  }, [active, engine])
  return (
    <span className="bars" ref={ref} aria-hidden="true">
      {[6, 14, 9, 19, 13, 6, 11, 17, 8].map((v, i) => (
        <i style={{ height: active ? 19 : v }} key={i} />
      ))}
    </span>
  )
}

export default function Studio({ scene, lang, t, paused, togglePause, failed }) {
  const { mode, choice, choose, rain, setRain } = scene
  const words = dictionary[lang],
    Icon = icons[moods.indexOf(mode)]
  const [panel, open] = useState(''),
    [idx, select] = useState(() => (tracks[load('track', '0')]?.name ? Number(load('track', '0')) : 0))
  const [volume, setVolume] = useState(() => Math.min(100, Math.max(0, Number(load('vol', '52')) || 0)))
  const [playing, setPlaying] = useState(false),
    [noise, setNoise] = useState(false),
    [error, fail] = useState(false)
  const [floating, float] = useState(false)
  const before = useRef(volume || 52),
    engine = useRef(null),
    wrap = useRef(null),
    themeButton = useRef(null),
    tunes = useRef(null)
  const control = paused ? t.playScene : t.pauseScene
  const name = playing ? t.pause : t.play
  const audio = playing || noise
  const fold = () => {
    open('')
    const opener = panel === 'mood' ? themeButton : tunes
    opener.current?.focus({ preventScroll: true })
  }
  useEffect(
    () => () => {
      engine.current?.close()
      engine.current = null
    },
    [],
  )
  useEffect(() => {
    const host = wrap.current.closest('.hero')
    function scroll() {
      float(host.getBoundingClientRect().bottom < 150)
    }
    const observer = new ResizeObserver(scroll)
    observer.observe(host)
    window.addEventListener('scroll', scroll, { passive: true })
    scroll()
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', scroll)
    }
  }, [])
  // A partially scrolled hero can have more room below the controls.
  useLayoutEffect(() => {
    if (!panel) return
    const box = wrap.current.querySelector('.popup')
    const place = () => {
      const bounds = wrap.current.getBoundingClientRect()
      const margin = document.querySelector('header').getBoundingClientRect().bottom + 12
      const before = bounds.top - margin - 12
      const after = innerHeight - bounds.bottom - 26
      const below = before < box.scrollHeight + 4 && after > before
      box.style.maxHeight = Math.max(86, below ? after : before) + 'px'
      box.style.bottom = below ? 'auto' : innerHeight - bounds.top + 12 + 'px'
      box.style.top = below ? bounds.bottom + 12 + 'px' : 'auto'
      box.style.right = Math.max(12, innerWidth - bounds.right) + 'px'
    }
    place()
    window.addEventListener('resize', place)
    window.addEventListener('scroll', place, { passive: true })
    return () => {
      window.removeEventListener('resize', place)
      window.removeEventListener('scroll', place)
    }
  }, [panel, lang, floating])
  useEffect(() => {
    if (!panel) return
    function out(e) {
      if (!wrap.current.contains(e.target)) open('')
    }
    function esc(e) {
      if (e.key === 'Escape') fold()
    }
    document.addEventListener('keydown', esc)
    document.addEventListener('pointerdown', out)
    document.addEventListener('focusin', out)
    return () => {
      document.removeEventListener('keydown', esc)
      document.removeEventListener('pointerdown', out)
      document.removeEventListener('focusin', out)
    }
  }, [panel])
  useEffect(() => {
    open('')
  }, [floating])
  async function change({ song = idx, play = playing, wet = noise } = {}) {
    fail(false)
    const n = (song + tracks.length) % tracks.length
    select(n)
    save('track', n)
    setPlaying(play)
    setNoise(wet)
    try {
      engine.current ??= createPlayer()
      await engine.current.change(play ? n : -1, wet, volume)
    } catch {
      fail(true)
      setPlaying(false)
      setNoise(false)
      open('music')
    }
  }
  function level(value) {
    if (value) before.current = value
    setVolume(value)
    engine.current?.level(value)
    save('vol', value)
  }
  function toggleRain() {
    setRain(!rain)
    change({ wet: !rain })
  }
  const compact = floating && (audio || panel === 'music' || error)
  return (
    <div className={'studio' + (compact ? ' floating' : '') + (audio ? ' audible' : '')} ref={wrap}>
      <div className="switches">
        <button
          ref={themeButton}
          className="knob"
          aria-expanded={panel === 'mood'}
          aria-label={words.theme + ' · ' + words.names[moods.indexOf(mode)]}
          title={words.theme}
          onClick={() => open(panel === 'mood' ? '' : 'mood')}
        >
          <Icon size={18} />
        </button>
        <button
          className="knob"
          aria-label={words.rain}
          title={words.rain}
          aria-pressed={rain}
          onClick={toggleRain}
        >
          <CloudRain size={18} />
        </button>
        {!failed && (
          <button className="knob" onClick={togglePause} title={control} aria-label={control}>
            {paused ? <Play size={13} fill="currentColor" /> : <Pause size={13} fill="currentColor" />}
          </button>
        )}
      </div>
      <div className="soundbox">
        <button
          className="mixer"
          ref={tunes}
          aria-expanded={panel === 'music'}
          aria-label={words.player}
          title={words.player}
          onClick={() => open(panel === 'music' ? '' : 'music')}
        >
          <Meter active={playing} engine={engine} />
          <span>Lo-fi</span>
          <ChevronUp size={14} />
        </button>
        <button
          className="quick-play"
          aria-label={name}
          title={name}
          onClick={() => change({ play: !playing })}
        >
          {playing ? <Pause size={15} fill="currentColor" /> : <Play size={14} fill="currentColor" />}
        </button>
      </div>
      {panel && (
        <div
          className={'popup ' + panel}
          role="group"
          aria-label={panel === 'music' ? words.player : words.theme}
        >
          <div className="pop-title">
            <span>
              {panel === 'music' ? <Headphones size={17} /> : <Icon size={17} />}
              {panel === 'music' ? words.player : words.theme}
            </span>
            <button className="knob" onClick={fold} aria-label={t.close}>
              <X size={17} />
            </button>
          </div>
          {panel === 'mood' ? (
            <>
              <div className="choices">
                {moods.map((key, i) => {
                  const Symbol = icons[i]
                  return (
                    <button
                      key={key}
                      aria-pressed={choice === key}
                      onClick={() => {
                        choose(key)
                        fold()
                      }}
                    >
                      <span className={'pic ' + key}>
                        <Symbol size={18} />
                      </span>
                      <span>
                        {words.names[i]}
                        {!i && <small>{words.local}</small>}
                      </span>
                      {choice === key && <Check size={17} />}
                    </button>
                  )
                })}
              </div>
            </>
          ) : (
            <>
              <div className="transport-audio">
                <button
                  className="knob"
                  aria-label={words.prev}
                  onClick={() => change({ song: idx - 1, play: true })}
                >
                  <SkipBack size={17} fill="currentColor" />
                </button>
                <button
                  className="knob center"
                  aria-label={name + ' · ' + tracks[idx].name}
                  onClick={() => change({ play: !playing })}
                >
                  {playing ? (
                    <Pause size={18} fill="currentColor" />
                  ) : (
                    <Play size={17} fill="currentColor" />
                  )}
                </button>
                <button
                  className="knob"
                  aria-label={words.next}
                  onClick={() => change({ song: idx + 1, play: true })}
                >
                  <SkipForward size={17} fill="currentColor" />
                </button>
              </div>
              <div className="choices playlist">
                {tracks.map((track, i) => (
                  <button
                    key={track.name}
                    className={'track t' + i}
                    aria-pressed={idx === i}
                    onClick={() => change({ song: i, play: true })}
                  >
                    <span>0{i + 1}</span>
                    <span lang="en">{track.name}</span>
                    {i === idx && (playing ? <AudioLines size={17} /> : <Music2 size={15} />)}
                  </button>
                ))}
              </div>
              <div className="volume">
                <button
                  aria-label={volume ? words.mute : words.restore}
                  onClick={() => level(volume ? 0 : before.current)}
                >
                  {volume ? <Volume1 size={20} /> : <VolumeX size={20} />}
                </button>
                <input
                  type="range"
                  aria-label="Volume"
                  min="0"
                  max="100"
                  step="1"
                  value={volume}
                  aria-valuetext={volume + '%'}
                  onChange={(e) => level(Number(e.target.value))}
                />
                <span>{volume}%</span>
              </div>
              <button
                className="rain-sound"
                aria-pressed={noise}
                onClick={() => change({ wet: !noise })}
              >
                <CloudRain size={16} />
                {words.sound}
                <i />
              </button>
              {error && <p role="alert">{words.error}</p>}
            </>
          )}
        </div>
      )}
    </div>
  )
}
