import React, { useEffect, useState } from 'react'
import { ChevronsRight } from 'lucide-react'

const reduce = () => matchMedia('(prefers-reduced-motion: reduce)').matches

export function Mark() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 42 34"
      width="36"
      height="30"
      strokeWidth="3.8"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path pathLength="1" d="M11 8 2 17l9 9" stroke="#8ab5ff" />
      <path pathLength="1" d="M31 8l9 9-9 9" stroke="#8ab5ff" />
      <path pathLength="1" d="m25 3-8 28" stroke="#ff96d5" />
    </svg>
  )
}

const towers = Array.from({ length: 46 }, (_, i) => ({
  height: 13 + ((i * 73 + Math.floor(i / 3) * 31) % 78) + '%',
  delay: ((i * 61) % 370) + 'ms',
}))
export function Opening({ t, finish }) {
  useEffect(() => {
    const timer = setTimeout(finish, 1850)
    const end = () => {
      if (window.scrollY > 5) finish()
    }
    const key = (e) => {
      if (e.key === 'Escape' || e.key === 'Tab') finish()
    }
    window.addEventListener('keydown', key)
    window.addEventListener('scroll', end, { passive: true })
    return () => {
      clearTimeout(timer)
      window.removeEventListener('keydown', key)
      window.removeEventListener('scroll', end)
    }
  }, [finish])
  return (
    <div className="opening" onClick={finish}>
      <div className="skyline" aria-hidden="true">
        {towers.map((tower, i) => (
          <i key={i} style={{ height: tower.height, animationDelay: tower.delay }} />
        ))}
      </div>
      <div className="streak" aria-hidden="true" />
      <div className="opening-brand" aria-hidden="true">
        <Mark />
        <span>
          Angga<b>.</b>
        </span>
      </div>
      <button type="button">
        {t.skipIntro}
        <ChevronsRight size={16} />
      </button>
    </div>
  )
}
export function useOpening() {
  const [show, setShow] = useState(() => !reduce() && !location.hash && window.scrollY < 2)
  const finish = React.useCallback(() => setShow(false), [])
  function replay() {
    window.scrollTo({ top: 0, behavior: 'instant' })
    if (location.hash && location.protocol.startsWith('http')) {
      history.replaceState(null, '', location.pathname + location.search)
    }
    document.querySelector('header a')?.focus({ preventScroll: true })
    if (!reduce()) setShow(true)
  }
  return { show, finish, replay }
}
export function Sky() {
  return (
    <div className="sky" aria-hidden="true">
      {Array.from({ length: 37 }, (_, i) => (
        <i
          key={i}
          style={{
            left: ((i * 43) % 97) + '%',
            top: ((i * 71) % 89) + '%',
            animationDelay: -i * 0.87 + 's',
            animationDuration: 3 + (i % 4) + 's',
          }}
        />
      ))}
      <div className="meteor" />
      <div className="meteor second" />
    </div>
  )
}

// Motion follows native scrolling. Content stays readable without effects or observers.
export function usePageMotion() {
  useEffect(() => {
    const header = document.querySelector('header')
    const timeline = document.querySelector('.timeline')
    const hero = document.querySelector('.hero')
    const jobs = Array.from(timeline.querySelectorAll('.job'))
    const media = matchMedia('(prefers-reduced-motion: reduce)')
    let frame
    const update = () => {
      frame = null
      const height = innerHeight
      const ratio = scrollY / Math.max(1, document.documentElement.scrollHeight - height)
      const box = timeline.getBoundingClientRect()
      const filled = Math.max(0, Math.min(box.height, height * 0.62 - box.top))
      header.style.setProperty('--read', Math.min(1, ratio))
      timeline.style.setProperty('--trail', filled + 'px')
      for (const job of jobs) job.classList.toggle('lit', job.offsetTop <= filled + 4)
      hero.classList.toggle('outside', scrollY > hero.offsetHeight - 168)
      hero.style.setProperty('--drift', media.matches ? '0px' : Math.min(scrollY * 0.18, 150) + 'px')
    }
    const request = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    let observer
    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue
            if (!media.matches) entry.target.classList.add('arrived')
            observer.unobserve(entry.target)
          }
        },
        { rootMargin: '0px 0px -5% 0px' },
      )
      document
        .querySelectorAll('.section-top,.stage,.chapter,.job,.bio>*,.contact-main,.side-title')
        .forEach((el) => observer.observe(el))
    }
    // Size the portrait scene to the actual heading position, including font and language changes.
    const copy = hero.querySelector('.hero-copy')
    const resize = new ResizeObserver(() => {
      hero.style.setProperty('--copy-top', copy.offsetTop + 'px')
      request()
    })
    resize.observe(copy)
    resize.observe(hero)
    resize.observe(document.body)
    window.addEventListener('scroll', request, { passive: true })
    window.addEventListener('resize', request)
    media.addEventListener('change', request)
    update()
    return () => {
      observer?.disconnect()
      resize.disconnect()
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', request)
      window.removeEventListener('resize', request)
      media.removeEventListener('change', request)
    }
  }, [])
}
