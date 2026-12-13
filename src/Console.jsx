import React, { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, ChevronRight, CornerDownLeft, Flag, Terminal, X } from 'lucide-react'
import { email, github, linkedin, projects } from './content'

const words = {
  id: {
    title: 'Terminal Angga',
    intro: 'Pilih perintah atau ketik di bawah.',
    hint: 'Ketik perintah…',
    send: 'Jalankan perintah',
    unknown: 'Perintah tidak dikenal. Coba help.',
    info: 'Software Developer di Tangerang. Saya mengembangkan aplikasi web dan otomatisasi jaringan.',
    egg: 'Petunjuk tersembunyi',
    secret: 'Klik logo Angga lima kali untuk memanggil si biru.',
    go: 'Lihat di halaman',
    list: [
      'Kenalan dengan saya',
      'Jelajahi proyek',
      'Perangkat dan keahlian',
      'Hubungi saya',
      'Cari kejutan',
      'Bersihkan terminal',
      'Tutup terminal',
    ],
  },
  en: {
    title: 'Angga’s terminal',
    intro: 'Choose a command or type one below.',
    hint: 'Type a command…',
    send: 'Run command',
    unknown: 'Unknown command. Try help.',
    info: 'Software developer in Tangerang. I build web applications and automate network operations.',
    egg: 'Hidden clue',
    secret: 'Click the Angga logo five times to bring out the blues.',
    go: 'Jump to section',
    list: [
      'Get to know me',
      'Explore projects',
      'Tools and skills',
      'Contact me',
      'Find a surprise',
      'Clear terminal',
      'Close terminal',
    ],
  },
}
const commands = ['about', 'projects', 'skills', 'contact', 'secret', 'clear', 'exit']
const sections = { about: 'about', projects: 'projects', skills: 'skills', contact: 'contact' }
function Prompt() {
  return (
    <span className="prompt">
      angga<span>@</span>portfolio <b>~ $</b>{' '}
    </span>
  )
}
export function Console({ lang, close, disciplines }) {
  const w = words[lang],
    dialog = useRef(null),
    field = useRef(null),
    scroll = useRef(null)
  const history = useRef([]),
    up = useRef(0)
  const [log, setLog] = useState(['help'])
  const [value, change] = useState('')
  useEffect(() => {
    const modal = dialog.current
    modal.showModal()
    if (matchMedia('(pointer:fine)').matches) field.current.focus()
    return () => modal.close()
  }, [])
  useEffect(() => {
    scroll.current.scrollTop = scroll.current.scrollHeight
  }, [log])
  function run(input) {
    const cmd = input.trim().toLowerCase()
    if (!cmd) return
    history.current = [...history.current.slice(-39), cmd]
    up.current = history.current.length
    change('')
    if (cmd === 'exit') {
      close()
      return
    }
    setLog((prev) => (cmd === 'clear' ? [] : [...prev.slice(-23), cmd]))
    if (matchMedia('(pointer:fine)').matches) field.current.focus()
  }
  function key(e) {
    if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
      e.preventDefault()
      up.current = Math.min(
        history.current.length,
        Math.max(0, up.current + (e.key === 'ArrowUp' ? -1 : 1)),
      )
      change(history.current[up.current] || '')
    } else if (e.key === 'Tab' && !e.shiftKey && value) {
      const names = [...commands, 'help'].filter((k) => k.startsWith(value.toLowerCase()))
      if (names.length === 1 && names[0] !== value) {
        e.preventDefault()
        change(names[0])
      }
    }
  }
  function reply(cmd) {
    switch (cmd) {
      case 'help':
        return (
          <>
            <p>{w.intro}</p>
            <div className="command-list">
              {commands.map((name, i) => (
                <button key={name} onClick={() => run(name)}>
                  <strong>{name}</strong>
                  <span>{w.list[i]}</span>
                </button>
              ))}
            </div>
          </>
        )
      case 'about':
        return (
          <>
            <b>Angga Muhammad Galih</b>
            <p>{w.info}</p>
          </>
        )
      case 'projects':
        return projects.map((p) => (
          <p key={p.key}>
            <b>{p.title}</b> · {p[lang][0]}
          </p>
        ))
      case 'skills':
        return disciplines.map((row) => <p key={row[0]}>{row.join(' · ')}</p>)
      case 'contact':
        return (
          <div className="cmd-links">
            <a href={'mailto:' + email}>{email}</a>
            <a href={github} target="_blank" rel="noreferrer">
              GitHub ↗
            </a>
            <a href={linkedin} target="_blank" rel="noreferrer">
              LinkedIn ↗
            </a>
          </div>
        )
      case 'secret':
        return (
          <>
            <b>⚑ {w.egg}</b>
            <p>{w.secret}</p>
          </>
        )
      default:
        return <p>{w.unknown}</p>
    }
  }
  return (
    <dialog
      ref={dialog}
      className="console"
      aria-label={w.title}
      onCancel={close}
      onClick={(e) => {
        if (e.target === dialog.current) close()
      }}
    >
      <div className="console-inner">
        <div className="console-top">
          <div>
            <Terminal size={19} /> {w.title}
          </div>
          <button aria-label={lang === 'id' ? 'Tutup terminal' : 'Close terminal'} onClick={close}>
            <X size={19} />
          </button>
        </div>
        <div ref={scroll} className="output" role="log">
          {log.map((cmd, i) => (
            <div key={i} className="entry">
              <p>
                <Prompt />
                {cmd}
              </p>
              <div className="answer">
                {reply(cmd)}
                {Object.hasOwn(sections, cmd) && (
                  <a
                    className="jump"
                    href={'#' + sections[cmd]}
                    onClick={() => {
                      close()
                      requestAnimationFrame(() =>
                        document.getElementById(sections[cmd])?.scrollIntoView(),
                      )
                    }}
                  >
                    {w.go}
                    <ArrowUpRight size={15} />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault()
            run(value)
          }}
        >
          <ChevronRight size={18} />
          <input
            aria-label={w.hint}
            maxLength={80}
            autoCapitalize="none"
            autoComplete="off"
            spellCheck={false}
            onKeyDown={key}
            value={value}
            onChange={(e) => change(e.target.value)}
            ref={field}
            placeholder={w.hint}
          />
          <button type="button" onClick={() => run('help')}>
            help
          </button>
          <button type="submit" aria-label={w.send}>
            <CornerDownLeft size={17} />
          </button>
        </form>
      </div>
    </dialog>
  )
}
export function BlueFlag({ finish }) {
  useEffect(() => {
    const timer = setTimeout(finish, 5000)
    return () => clearTimeout(timer)
  }, [finish])
  return (
    <div className="blues" role="status" lang="en" onClick={finish}>
      <div className="ribbons" aria-hidden="true">
        {Array.from({ length: 50 }, (_, i) => (
          <i
            key={i}
            style={{
              left: ((i * 43) % 100) + '%',
              animationDelay: ((i * 113) % 1050) + 'ms',
              animationDuration: 2.3 + (i % 8) / 5 + 's',
            }}
          />
        ))}
      </div>
      <div className="anthem">
        <Flag size={23} fill="#408aff" />
        <strong>Keep the Blue Flag Flying High.</strong>
        <span>CHELSEA FC</span>
      </div>
    </div>
  )
}
