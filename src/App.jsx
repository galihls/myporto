import React, { useEffect, useRef, useState } from 'react'
import {
  ArrowUpRight,
  ArrowUp,
  ArrowDown,
  ChevronDown,
  Terminal,
  ArrowRight,
  ArrowLeft,
  RotateCcw,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  X,
  Copy,
  Check,
  LockKeyhole,
} from 'lucide-react'
import { labels, sections, email, github, linkedin, projects, roles } from './content'
import Artwork from './Artwork'

import { Mark, Opening, Sky, useOpening, usePageMotion } from './Motion'
import Studio, { useScene } from './Studio'
import WindowView from './Window'
import { BlueFlag, Console } from './Console'
import './studio.css'

function Brand({ cheer }) {
  const streak = useRef({ time: 0, count: 0 })
  function tap(e) {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    const now = Date.now()
    const current = streak.current
    if (now - current.time > 2200) current.count = 0
    current.time = now
    current.count++
    if (current.count === 5) {
      current.count = 0
      cheer()
    }
  }

  return (
    <a className="brand" onClick={tap} href="#home" aria-label="Angga Muhammad Galih">
      <Mark />
      <span>
        Angga<b>.</b>
      </span>
    </a>
  )
}

function Socials() {
  return (
    <div className="socials">
      <a href={github} target="_blank" rel="noreferrer" aria-label="GitHub">
        <Github />
      </a>
      <a href={linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
        <Linkedin />
      </a>
      <a href={'mailto:' + email} aria-label="Email">
        <Mail />
      </a>
    </div>
  )
}

function Navigation({ t, lang, change, cheer }) {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')
  const [solid, setSolid] = useState(false)
  const menu = useRef(null)
  const firstLink = useRef(null)
  useEffect(() => {
    if (open) firstLink.current.focus({ preventScroll: true })
  }, [open])
  useEffect(() => {
    const nodes = sections.map((id) => document.getElementById(id))
    function track() {
      setSolid(window.scrollY > 28)
      const atBottom = window.scrollY + innerHeight >= document.documentElement.scrollHeight - 3
      const current = nodes
        .filter((node) => node.getBoundingClientRect().top <= innerHeight * 0.32)
        .at(-1)
      setActive(atBottom ? 'contact' : current?.id || 'home')
    }
    track()
    window.addEventListener('scroll', track, { passive: true })
    window.addEventListener('resize', track)
    return () => {
      window.removeEventListener('scroll', track)
      window.removeEventListener('resize', track)
    }
  }, [])
  return (
    <header
      className={(solid || open ? 'solid ' : '') + (open ? 'expanded' : '')}
      onKeyDown={(e) => {
        if (open && e.key === 'Escape') {
          setOpen(false)
          menu.current.focus()
        }
      }}
      onBlur={(e) => {
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setOpen(false)
      }}
      onClick={(e) => {
        if (e.target.closest('a')) setOpen(false)
      }}
    >
      <div className="wrap toolbar">
        <Brand cheer={cheer} />
        <nav id="navigation" aria-label={lang === 'id' ? 'Navigasi utama' : 'Main navigation'}>
          {sections.map((id, i) => (
            <a
              key={id}
              ref={i === 0 ? firstLink : undefined}
              href={'#' + id}
              aria-current={active === id ? 'location' : undefined}
            >
              {t.nav[i]}
            </a>
          ))}
        </nav>
        <div className="tools">
          <div className="language">
            <button
              lang="id"
              aria-label="Bahasa Indonesia"
              aria-pressed={lang === 'id'}
              onClick={() => change('id')}
            >
              ID
            </button>
            <span>/</span>
            <button
              lang="en"
              aria-label="English"
              aria-pressed={lang === 'en'}
              onClick={() => change('en')}
            >
              EN
            </button>
          </div>
          <a className="talk" href="#contact">
            {t.nav[4]} <ArrowUpRight size={17} />
          </a>
          <button
            className="menu"
            ref={menu}
            aria-label={open ? t.close : t.menu}
            aria-expanded={open}
            aria-controls="navigation"
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      {open && <div className="shade" onClick={() => setOpen(false)} />}
    </header>
  )
}

const clock = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Asia/Jakarta',
  hour: '2-digit',
  minute: '2-digit',
})
function Location() {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const interval = setInterval(() => setNow(new Date()), 10000)
    return () => clearInterval(interval)
  }, [])
  return (
    <div className="location">
      <MapPin size={16} /> Tangerang, ID <span />{' '}
      <time dateTime={now.toISOString()}>{clock.format(now)} WIB</time>
    </div>
  )
}

const specialties = ['Software Developer', 'Software Quality Assurance', 'Network Operations']

function Occupation({ opening, paused }) {
  const [{ title, length }, setRole] = useState({ title: specialties[0], length: 0 })
  const line = useRef(null)

  useEffect(() => {
    if (opening || paused) return
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    let index = 0
    let count = 0
    let deleting = false
    let timer
    let visible = false

    function tick() {
      const current = specialties[index]
      count += deleting ? -1 : 1
      setRole({ title: current, length: count })
      let delay = deleting ? 26 : 53
      if (count === current.length) {
        deleting = true
        delay = 2400
      } else if (count === 0) {
        deleting = false
        index = (index + 1) % specialties.length
        delay = 150
      }
      timer = setTimeout(tick, delay)
    }
    function sync() {
      clearTimeout(timer)
      if (visible && !document.hidden && !reduced.matches) timer = setTimeout(tick, 170)
    }
    setRole({ title: specialties[0], length: 0 })
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      sync()
    })
    observer.observe(line.current)
    document.addEventListener('visibilitychange', sync)
    reduced.addEventListener('change', sync)
    return () => {
      clearTimeout(timer)
      observer.disconnect()
      document.removeEventListener('visibilitychange', sync)
      reduced.removeEventListener('change', sync)
    }
  }, [opening, paused])

  return (
    <p className="occupation" lang="en" ref={line}>
      <Terminal aria-hidden="true" />
      <span className="specialties">{specialties.join(' · ')}</span>
      <span className="typed-role" aria-hidden="true">
        {paused ? title : title.slice(0, length)}
      </span>
      {!paused && <i aria-hidden="true" />}
    </p>
  )
}

function Hero({ t, opening, lang, scene, openShell }) {
  const terminalLabel = lang === 'id' ? 'Buka terminal dari monitor' : 'Open terminal from monitor'
  const player = useRef(null)
  const [paused, setPaused] = useState(
    () => matchMedia('(prefers-reduced-motion: reduce)').matches || !!navigator.connection?.saveData,
  )
  const [failed, setFailed] = useState(false)
  useEffect(() => {
    const movie = player.current
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    const stopIfReduced = () => {
      if (reduced.matches) setPaused(true)
    }
    let visible = true,
      disposed = false
    function syncPlayback() {
      if (paused || opening || document.hidden || !visible || failed) {
        movie.pause()
        return
      }
      movie.muted = true
      movie.play().catch((e) => {
        if (!disposed && e.name !== 'AbortError') setPaused(true)
      })
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      syncPlayback()
    })
    observer.observe(movie)
    document.addEventListener('visibilitychange', syncPlayback)
    reduced.addEventListener('change', stopIfReduced)
    syncPlayback()
    return () => {
      disposed = true
      observer.disconnect()
      document.removeEventListener('visibilitychange', syncPlayback)
      reduced.removeEventListener('change', stopIfReduced)
      movie.pause()
    }
  }, [paused, opening, failed])
  const control = paused ? t.playScene : t.pauseScene
  return (
    <section id="home" className="hero">
      <div className={'scene' + (paused ? ' paused' : '') + (scene.rain ? ' wet' : '')}>
        <WindowView
          mode={scene.mode}
          rain={scene.rain}
          paused={paused || opening}
          openShell={openShell}
          label={terminalLabel}
        >
          <video
            ref={player}
            aria-hidden="true"
            src="/typing.mp4"
            poster="/typing.webp"
            preload="none"
            muted
            loop
            playsInline
            disablePictureInPicture
            onError={() => setFailed(true)}
          />
        </WindowView>
        <Sky />
      </div>
      <div className="wrap hero-inner">
        <div className="hero-copy">
          <p className="greeting">
            <span aria-hidden="true">//</span> {t.hello}
          </p>
          <h1>
            Angga <em>Galih.</em>
          </h1>
          <Occupation opening={opening} paused={paused} />
          <div className="actions">
            <a href="#projects" className="button primary">
              {t.view}
              <ArrowDown size={18} />
            </a>
            <button className="button secondary cmd-trigger" onClick={openShell} aria-haspopup="dialog">
              <Terminal size={18} /> Terminal
            </button>
          </div>
          <Socials />
        </div>
        <div className="hero-foot">
          <Location />
          <a className="scroll" href="#projects" aria-label={t.scroll}>
            <span>{t.scroll}</span>
            <i>
              <ChevronDown size={17} />
              <ChevronDown size={17} />
            </i>
          </a>
          <Studio
            scene={scene}
            lang={lang}
            t={t}
            paused={paused}
            togglePause={() => setPaused(!paused)}
            failed={failed}
          />
        </div>
      </div>
    </section>
  )
}
function Heading({ parts }) {
  return (
    <h2>
      {parts[0]} <em>{parts[1]}</em>
    </h2>
  )
}

function ProjectDialog({ index, lang, close, next }) {
  const modal = useRef(null)
  const p = projects[index]
  const t = labels[lang]
  useEffect(() => {
    const el = modal.current
    el.showModal()
    return () => el.close()
  }, [])
  useEffect(() => {
    modal.current.scrollTop = 0
  }, [index])
  return (
    <dialog
      ref={modal}
      aria-labelledby="project-title"
      onCancel={close}
      onClick={(e) => {
        if (e.target === modal.current) close()
      }}
    >
      <article>
        <button className="close" aria-label={t.close} onClick={close}>
          <X size={21} />
        </button>
        <div className="modal-art" key={p.key}>
          <Artwork type={p.key} />
        </div>
        <div className="detail" aria-live="polite">
          <span className="eyebrow">
            {p[lang][0]} &nbsp; / &nbsp; {p.year}
          </span>
          <h2 id="project-title">{p.title}</h2>
          <div className="tags">
            {p.tools.map((tool) => (
              <span key={tool}>{tool}</span>
            ))}
          </div>
          <p>{p[lang][2]}</p>
          <p>{p[lang][3]}</p>
          <div className="detail-links">
            {p.repo && (
              <a className="inline" href={github + '/' + p.repo} target="_blank" rel="noreferrer">
                {t.code} <ArrowUpRight size={17} />
              </a>
            )}
            {p.internal && (
              <span>
                <LockKeyhole size={15} /> {t.internal}
              </span>
            )}
            <button className="inline" onClick={next}>
              {t.next}
              <ArrowRight size={17} />
            </button>
          </div>
        </div>
      </article>
    </dialog>
  )
}

function Work({ lang, t }) {
  const [project, select] = useState(null)
  const [active, activate] = useState(0)
  const list = useRef(null)
  const stage = useRef(null)
  useEffect(() => {
    const chapters = Array.from(list.current.children)
    let raf
    function update() {
      raf = null
      const line = stage.current.getBoundingClientRect()
      const center = line.height ? line.y + line.height / 2 : innerHeight * 0.5
      const rects = chapters.map((node) => node.getBoundingClientRect())
      let index = 0
      rects.forEach((r, i) => {
        if (r.top <= center) index = i
      })
      activate(index)
      const progress = (center - rects[0].top) / (rects.at(-1).bottom - rects[0].top)
      stage.current.style.setProperty('--position', Math.min(1, Math.max(0, progress)))
    }
    const request = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    window.addEventListener('scroll', request, { passive: true })
    window.addEventListener('resize', request)
    const resize = new ResizeObserver(request)
    resize.observe(list.current)
    update()
    return () => {
      window.removeEventListener('scroll', request)
      window.removeEventListener('resize', request)
      resize.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [])
  function go(i) {
    const index = (i + projects.length) % projects.length
    list.current.children[index].scrollIntoView({ block: 'center' })
  }
  return (
    <section className="wrap block" id="projects">
      <div className="section-top">
        <Heading parts={t.work} />
        <a className="inline" href={github} target="_blank" rel="noreferrer">
          {t.more} <ArrowUpRight size={18} />
        </a>
      </div>
      <div className="reel">
        <div className="stage" ref={stage}>
          <button
            className="screen"
            aria-label={t.open + ' · ' + projects[active].title}
            aria-haspopup="dialog"
            onClick={() => select(active)}
          >
            {projects.map((p, i) => (
              <span className={'still ' + (active === i ? 'current' : '')} key={p.key}>
                <Artwork type={p.key} />
              </span>
            ))}
            <span className="expand">
              <ArrowUpRight size={22} />
            </span>
          </button>
          <div className="transport">
            <span className="counter">
              <b>0{active + 1}</b> / 0{projects.length}
            </span>
            <span className="scrub" aria-hidden="true" />
            <button onClick={() => go(active - 1)} aria-label={t.previous}>
              <ArrowLeft size={18} />
            </button>
            <button onClick={() => go(active + 1)} aria-label={t.next}>
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
        <div ref={list} className="chapters">
          {projects.map((p, i) => (
            <article className={'chapter ' + (active === i ? 'reading' : '')} key={p.key}>
              <button className="project" onClick={() => select(i)} aria-haspopup="dialog">
                <Artwork type={p.key} />
                <span className="caption">
                  <span className="eyebrow">
                    {p[lang][0]} &nbsp; / &nbsp; {p.year}
                  </span>
                  <strong>{p.title}</strong>
                  <span className="summary">{p[lang][1]}</span>
                  <span className="tags">
                    {p.tools.map((tool) => (
                      <span key={tool}>{tool}</span>
                    ))}
                  </span>
                  <span className="open-story">
                    {t.open} <ArrowUpRight size={17} />
                  </span>
                </span>
              </button>
            </article>
          ))}
        </div>
      </div>
      {project !== null && (
        <ProjectDialog
          lang={lang}
          index={project}
          close={() => select(null)}
          next={() => select((project + 1) % projects.length)}
        />
      )}
    </section>
  )
}

const disciplines = [
  ['React', 'JavaScript', 'Python', 'Flask'],
  ['Zabbix', 'Grafana', 'MikroTik', 'Omada', 'Aruba'],
  ['Manual QA', 'Jira', 'Git', 'GitHub'],
]
function Profile({ lang, t }) {
  return (
    <>
      <section className="wrap block split" id="experience">
        <div className="side-title">
          <Heading parts={t.experience} />
        </div>
        <div className="timeline">
          {roles.map((r) => (
            <article className="job" key={r.title}>
              <span className="eyebrow">{r[lang][0]}</span>
              <h3>{r.title}</h3>
              <div>{r.company}</div>
              <p>{r[lang][1]}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="wrap block split" id="about">
        <div className="side-title">
          <Heading parts={t.about} />
          <div className="identity">
            <h3>Angga Muhammad Galih</h3>
            <span>Tangerang, Indonesia</span>
          </div>
        </div>
        <div className="bio">
          <p>{t.bio}</p>
          <p>{t.bio2}</p>
          <div className="education">
            <div className="eyebrow">{t.education}</div>
            <h3>{t.degree}</h3>
            <p>Universitas Esa Unggul · 2022 – 2026</p>
            <p>{t.gpa}</p>
          </div>
          <div id="skills" className="toolkit">
            <div className="eyebrow">{t.skills}</div>
            {disciplines.map((group, i) => (
              <div className="discipline" key={group[0]}>
                <b>{t.skillLabels[i]}</b>
                <div className="tags">
                  {group.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

function Contact({ t, replay }) {
  const [status, setStatus] = useState('')
  const timer = useRef()
  useEffect(() => () => clearTimeout(timer.current), [])
  async function copy() {
    try {
      await navigator.clipboard.writeText(email)
      setStatus('copied')
    } catch {
      const selection = window.getSelection()
      selection.selectAllChildren(document.querySelector('.email span'))
      setStatus('selected')
    }
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setStatus(''), 2400)
  }
  return (
    <footer id="contact">
      <Sky />
      <div className="wrap">
        <div className="contact-main">
          <p className="eyebrow role">{t.contact}</p>
          <Heading parts={t.connect} />
          <p className="invite">{t.invite}</p>
          <div className="email-row">
            <a href={'mailto:' + email} className="email">
              <span>{email}</span> <ArrowUpRight />
            </a>
            <button onClick={copy} aria-label={t.copy} title={t.copy}>
              {status === 'copied' ? <Check size={18} /> : <Copy size={18} />}
            </button>
            <small role="status">
              {status === 'copied' ? t.copied : status === 'selected' ? 'Ctrl / ⌘ + C' : ''}
            </small>
          </div>
        </div>
        <button type="button" className="replay inline" onClick={replay}>
          <RotateCcw size={15} /> {t.replay}
        </button>
        <div className="footer-line">
          <span>© {new Date().getFullYear()} Angga Muhammad Galih</span>
          <Socials />
          <a href="#home" className="inline">
            {t.back}
            <ArrowUp size={16} />
          </a>
        </div>
      </div>
    </footer>
  )
}

export default function App() {
  usePageMotion()
  const scene = useScene()
  const [terminal, showTerminal] = useState(false)
  const [flag, setFlag] = useState(0)
  const stopCheer = React.useCallback(() => setFlag(0), [])
  const { show, finish, replay } = useOpening()
  const [lang, setLang] = useState(() => {
    try {
      return localStorage.getItem('language') === 'en' ? 'en' : 'id'
    } catch {
      return 'id'
    }
  })
  useEffect(() => {
    document.documentElement.lang = lang
    try {
      localStorage.setItem('language', lang)
    } catch {
      /* Storage may be disabled. */
    }
  }, [lang])
  const t = labels[lang]
  return (
    <>
      {show && <Opening t={t} finish={finish} />}
      <a href="#main" className="skip">
        {t.skip}
      </a>
      <Navigation t={t} lang={lang} change={setLang} cheer={() => setFlag(Date.now())} />
      <main id="main" data-mood={scene.mode}>
        <Hero t={t} opening={show} lang={lang} scene={scene} openShell={() => showTerminal(true)} />
        <Work t={t} lang={lang} />
        <Profile t={t} lang={lang} />
      </main>
      <Contact t={t} replay={replay} />
      {terminal && <Console lang={lang} close={() => showTerminal(false)} disciplines={disciplines} />}
      {!!flag && <BlueFlag key={flag} finish={stopCheer} />}
    </>
  )
}
