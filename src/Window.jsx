import React, { useEffect, useRef } from 'react'
import { Terminal } from 'lucide-react'

// Draw in the original 1664 × 936 camera coordinates. The path runs around
// the mullions, leaves, headphones, chin, desk and display.
const panes = `
M-260 0H62V654L20 675L-99 744H-260Z
M81 0H129V690L110 652L99 687L81 666Z
M162 0H927V155 Q878 155 877 222 L911 198 L909 227 L927 207 V315 L916 337
Q903 301 880 299 Q871 269 840 260 L828 258 L807 259 L793 266 L775 265 Q749 254 734 278
L717 286 Q696 283 681 277 L685 295 L663 308 L644 339 L655 343 L646 377 L657 366 L663 391 L653 395 L660 422
L653 437 L664 451 L660 461 L666 469 L663 473 L668 482 L670 502 Q673 511 704 510 L720 524
Q648 558 614 660 L604 494 L226 466 L239 714 L169 719 L180 663 L162 687Z
M231 725 L337 721 L319 746 L232 751Z M346 720 L381 718 L373 742 L332 745Z M431 716 L605 708 L604 735 L427 741Z
M893 464 L918 410 L929 403 L931 457 L907 483 L864 480Z
M967 307L1009 319L1009 341L983 351L966 336Z M976 416L1009 385L1009 413L981 451L966 460Z
M964 0H1010V79L963 97Z M966 221L991 205L999 222L980 254L985 294L1008 272V308L965 302Z`
const transforms = 'translate(655 0)'
const reduce = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

function Rain({ paused, mode }) {
  const time = useRef(0)
  const ref = useRef(null)
  useEffect(() => {
    const canvas = ref.current,
      ctx = canvas.getContext('2d')
    if (!ctx) return
    const shape = new Path2D(panes)
    // Sample one optical background for the inverted glints inside larger beads.
    const backdrop = document.createElement('canvas')
    backdrop.width = 1175
    backdrop.height = 770
    const glass = backdrop.getContext('2d')
    const source = new Image()
    source.onload = () => {
      if (mode === 'night') glass.drawImage(source, -490, 0, 1664, 936)
      else glass.drawImage(source, 107, mode === 'sunset' ? -741 : -2, 1069, 1478)
    }
    source.src =
      mode === 'night'
        ? canvas.parentElement.querySelector('video').poster
        : canvas.parentElement.querySelector('image').getAttribute('href')

    let raf,
      visible = false,
      last = 0,
      elapsed = time.current
    let seed = 1889
    function rand() {
      seed = (seed * 16807) % 2147483647
      return seed / 2147483647
    }
    const drops = Array.from({ length: 355 }, () => ({
      x: rand() * 1160 - 165,
      y: rand() * 780,
      r: 0.68 + rand() ** 3 * 3.7,
      phase: rand() * 12,
      speed: rand(),
      slide: rand() < 0.19,
    }))
    const threads = Array.from({ length: 171 }, () => ({
      x: rand() * 1150 - 155,
      y: rand() * 820,
      v: 420 + rand() * 540,
      size: 11 + rand() * 22,
    }))
    function draw(t) {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      ctx.save()
      ctx.translate(165, 0)
      ctx.clip(shape)
      ctx.fillStyle = '#19386a33'
      ctx.fillRect(-165, 0, 1175, 770)
      ctx.lineCap = 'round'
      ctx.beginPath()
      for (const d of threads) {
        const y = ((d.y + t * d.v) % 820) - 40,
          x = d.x - 0.1 * y
        ctx.moveTo(x, y)
        ctx.lineTo(x - d.size * 0.1, y + d.size)
      }
      ctx.strokeStyle = 'rgba(202,228,255,.31)'
      ctx.lineWidth = 1
      ctx.stroke()
      for (const d of drops) {
        const speed = d.slide ? 28 + d.speed * 32 : 0
        const y = ((d.y + (t + Math.sin(t * 2.6 + d.phase) * 0.31) * speed + 790) % 790) - 10
        const x = d.x + (d.slide ? Math.sin(y * 0.05 + d.phase) * 1.8 : 0)
        const w = d.r,
          h = w * (d.slide ? 2.1 : 1.2)
        ctx.globalAlpha = 0.67 + 0.23 * Math.sin(d.phase + t * 0.56)
        if (d.slide) {
          const trail = 12 + 7 * w
          ctx.beginPath()
          ctx.moveTo(x, y)
          ctx.quadraticCurveTo(x - 2, y - trail * 0.55, x + 0.5, y - trail)
          ctx.lineWidth = Math.max(1, w * 0.76)
          ctx.strokeStyle = '#cde6ff40'
          ctx.stroke()
        }
        ctx.beginPath()
        ctx.ellipse(x, y, w, h, 0.09, 0, Math.PI * 2)
        if (w > 2.6 && source.naturalWidth) {
          ctx.save()
          ctx.clip()
          ctx.translate(x, y)
          ctx.scale(-1, -1)
          ctx.drawImage(backdrop, x + 165 - 4 * w, y - 3 * h, 8 * w, 6 * h, -w, -h, 2 * w, 2 * h)
          ctx.restore()
        }
        ctx.fillStyle = '#06143185'
        ctx.fill()
        ctx.beginPath()
        ctx.ellipse(x, y + h * 0.33, w * 0.92, 0.55 * h, 0.09, 0.12, Math.PI - 0.17)
        ctx.strokeStyle = '#bde2ffde'
        ctx.lineWidth = Math.min(w * 0.57, 1.6)
        ctx.stroke()
        ctx.beginPath()
        ctx.arc(x - w * 0.38, y - h * 0.39, Math.max(w * 0.29, 0.5), 0, Math.PI * 2)
        ctx.fillStyle = '#e4f3ff'
        ctx.fill()
      }
      ctx.restore()
    }
    function frame(now) {
      if (now - last >= 39) {
        elapsed += Math.min(80, now - last)
        last = now
        draw(elapsed / 1000)
      }
      raf = requestAnimationFrame(frame)
    }
    function sync() {
      cancelAnimationFrame(raf)
      if (visible && !paused && !document.hidden && !reduce()) {
        last = performance.now()
        raf = requestAnimationFrame(frame)
      }
    }
    draw(elapsed / 1000)
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      sync()
    })
    io.observe(canvas)
    document.addEventListener('visibilitychange', sync)
    return () => {
      cancelAnimationFrame(raf)
      time.current = elapsed
      io.disconnect()
      document.removeEventListener('visibilitychange', sync)
    }
  }, [paused, mode])
  return <canvas className="raindrops" ref={ref} width={1175} height={770} aria-hidden="true" />
}

export default function WindowView({ mode, rain, paused, openShell, label, children }) {
  return (
    <div className="camera">
      {children}
      <svg className="city" aria-hidden="true" viewBox="0 0 1664 936">
        <defs>
          <clipPath id="glass">
            <path transform={transforms} d={panes} />
          </clipPath>
          <clipPath id="horizon">
            <rect x="400" y="0" width="1264" height="737" />
          </clipPath>
        </defs>
        <g clipPath="url(#glass)">
          <g clipPath="url(#horizon)">
            {mode !== 'night' && (
              <>
                <image
                  key={mode}
                  href="/horizon.webp"
                  x="597"
                  y={mode === 'sunset' ? -741 : -2}
                  width="1069"
                  height="1478"
                  preserveAspectRatio="none"
                />
                <image
                  href="/clouds.webp"
                  className="cirrus"
                  x="708"
                  y="0"
                  width="792"
                  height="213"
                  preserveAspectRatio="none"
                />
              </>
            )}
            {rain && (
              <rect
                x="412"
                width="1252"
                height="737"
                fill="#14285e"
                opacity={mode === 'night' ? '.12' : '.39'}
              />
            )}
          </g>
        </g>
      </svg>
      {rain && <Rain paused={paused} mode={mode} />}
      <button
        type="button"
        aria-label={label}
        aria-haspopup="dialog"
        className="monitor"
        onClick={openShell}
      >
        <span>
          <Terminal size={15} /> Terminal
        </span>
      </button>
    </div>
  )
}
