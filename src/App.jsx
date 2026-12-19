import { useState, useEffect, useRef, useId, Fragment } from 'react'
import { Routes, Route, Link, useNavigate, useLocation, useParams } from 'react-router-dom'
import ContactForm from './ContactForm'
import animePhoto from './assets/anime.webp'
import mapPhoto from './assets/map.webp'
import dospacePhoto from './assets/dospace.webp'
import moonfadePhoto from './assets/moonfade.webp'
import hazefmPhoto from './assets/hazefm.webp'
import eliPhoto from './assets/3li3li.webp'
import michiferqueenPhoto from './assets/themichiferqueen.webp'
import laybadevPhoto from './assets/laybadev.webp'
import y2kFemininePhoto from './assets/y2k-feminine-tech.webp'
import faceaibiasPhoto from './assets/faceaibias.webp'
import orbitrPhoto from './assets/orbitr.webp'
import dolliePhoto from './assets/dollie.webp'
import pomodoroPhoto from './assets/pomodoro.webp'
import heroRoom from './assets/hero-room.png'
import laybaPortrait from './assets/layba-portrait.webp'

function useReveal(key) {
  useEffect(() => {
    if (window.matchMedia('(max-width: 1200px)').matches) return undefined
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    const nodes = document.querySelectorAll('[data-reveal]')
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in')
          io.unobserve(entry.target)
        }
      })
    }, { threshold: 0.12 })
    nodes.forEach(node => io.observe(node))
    return () => io.disconnect()
  }, [key])
}

function ScrollToTop() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      const target = document.querySelector(hash)
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' })
        return
      }
    }
    if (pathname !== '/') {
      const game = document.getElementById('enter')
      if (game) {
        game.scrollIntoView({ behavior: 'instant', block: 'start' })
        return
      }
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [pathname, hash])
  return null
}

const MAST_LINKS = [
  { label: 'home', to: '/' },
  { label: 'about', to: '/about' },
  { label: 'projects', to: '/projects' },
  { label: 'contact', to: '/contact' },
]

function SiteNav() {
  const { pathname } = useLocation()

  return (
    <nav className="mast-nav" aria-label="Main">
      {MAST_LINKS.map(link => (
        <Link
          key={link.to}
          to={link.to}
          className={link.to === pathname ? 'mast-nav-on' : undefined}
        >
          {link.label}
        </Link>
      ))}
    </nav>
  )
}

function Masthead() {
  const { pathname } = useLocation()
  const below = pathname !== '/'

  return (
    <header className="mast" id="top">
      <div className="mast-room" aria-hidden="true">
        <img className="mast-room-art" src={heroRoom} alt="" />
      </div>
      <p className="mast-title" data-reveal data-delay="2">
        <span>Hi, I&rsquo;m</span>
        <em>Layba<b>.</b><i className="mast-caret" aria-hidden="true" /></em>
      </p>
      {below && (
        <a className="mast-enter" href="#enter" data-reveal data-delay="3">
          enter
          <span className="mast-enter-ring" aria-hidden="true">&darr;</span>
        </a>
      )}
    </header>
  )
}

const ROOM_TAGS = [
  { label: 'contact', to: '/contact', x: 95, y: 46 },
  { label: 'blog', to: '/blog', x: 186.5, y: 20 },
  { label: 'about', to: '/about', x: 95, y: 107 },
  { label: 'closet', href: 'https://dollieexe.vercel.app', x: 246.5, y: 105 },
  { label: 'projects', to: '/projects', x: 329.5, y: 98 },
]

const PHONE = '(max-width: 600px)'

const TWO_SCREEN = '(max-width: 600px)'

function usePhone() {
  const [phone, setPhone] = useState(() => window.matchMedia(TWO_SCREEN).matches)
  useEffect(() => {
    const mq = window.matchMedia(TWO_SCREEN)
    const sync = () => setPhone(mq.matches)
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])
  return phone
}
function GameHelp({ room = false }) {
  const ref = useRef(null)
  const id = useId()
  const phone = usePhone()
  const [open, setOpen] = useState(false)
  const verb = phone ? 'tap' : 'click'

  useEffect(() => {
    if (!open) return undefined
    const onDown = (e) => {
      if (!ref.current.contains(e.target)) setOpen(false)
    }
    document.addEventListener('pointerdown', onDown)
    return () => document.removeEventListener('pointerdown', onDown)
  }, [open])

  return (
    <div className="game-help game-help-side" ref={ref}>
      <button
        type="button"
        className="game-help-btn"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen(o => !o)}
      >
        ?
      </button>
      {open && (
        <ul className="game-help-tip" id={id}>
          {room && <li><b>{verb} anywhere</b> to walk</li>}
          {room && <li><b>{verb} her</b> to hop</li>}
          {room && <li><b>{verb} the lamp</b> for lights</li>}
          {room && phone && <li><b>{verb} the arrow</b> to switch sides</li>}
          {room && <li><b>{verb} a label</b> to open it</li>}
          {room && <li><b>the closet</b> for a dress-up game</li>}
          {!room && <li><b>{verb} an icon</b> to open a page</li>}
          <li><b>{phone ? '←' : '↑'}</b> back to the cover</li>
          <li><b>the house</b> to the room</li>
          <li><b>the envelope</b> to email me</li>
          <li><b>the logos</b> linkedin, instagram, github, ko-fi</li>
        </ul>
      )}
    </div>
  )
}

function Dialogue({ line }) {
  return (
    <div className={line.length > 90 ? 'vn-box vn-box-long' : 'vn-box'}>
      <span className="vn-name">LAYBA</span>
      <h1 className="vn-line">{line}</h1>
    </div>
  )
}

function GameShell({ line, onHome, help = false, children }) {
  const phone = usePhone()
  const topArrow = (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d={phone ? 'M4 12 12 4v5h8v6h-8v5L4 12z' : 'M12 4 4 12h5v8h6v-8h5L12 4z'} />
    </svg>
  )

  return (
    <section className="hero" id="enter">
      <div className="game" data-reveal>
        <aside className="game-side">
          {phone
            ? (
              <Link to="/" className="game-side-link" data-tip="cover" aria-label="Back to the cover">
                {topArrow}
              </Link>
            )
            : (
              <a href="#top" className="game-side-link" data-tip="cover" aria-label="Back to the cover">
                {topArrow}
              </a>
            )}
          <Link to="/#enter" className="game-side-link" data-tip="home" onClick={onHome} aria-label="Home">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 3 2 12h3v8h5v-5h4v5h5v-8h3L12 3z" />
            </svg>
          </Link>
          <a className="game-side-link" data-tip="email" href="mailto:hello@layba.dev" aria-label="Email">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M22 6c0-1.1-.9-2-2-2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6zm-2 0-8 5-8-5h16zm0 12H4V8l8 5 8-5v10z" />
            </svg>
          </a>
          <a className="game-side-link" href="https://linkedin.com/in/laybas" target="_blank" rel="noreferrer" data-tip="linkedin" aria-label="LinkedIn">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
            </svg>
          </a>
          <a className="game-side-link" href="https://www.instagram.com/layba.dev" target="_blank" rel="noreferrer" data-tip="instagram" aria-label="Instagram">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
            </svg>
          </a>
          <a className="game-side-link" href="https://github.com/laybuh" target="_blank" rel="noreferrer" data-tip="github" aria-label="GitHub">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
            </svg>
          </a>
          <a className="game-side-link" href="https://ko-fi.com/layba" target="_blank" rel="noreferrer" data-tip="ko-fi" aria-label="Ko-fi">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 8h11v5a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4V8Z" />
              <path d="M16 9h2.5a2.5 2.5 0 0 1 0 5H16" />
              <path d="M8 2v2M11 2v2" />
            </svg>
          </a>
          <GameHelp room={help} />
        </aside>
        <div className="game-main">
          {children}
          <Dialogue line={line} />
        </div>
      </div>
    </section>
  )
}

const PIXEL_COLORS = { P: '#f0a8d2', L: '#f8d3e9', D: '#b86198', W: '#ffffff' }

const PIXEL_ICONS = {
  room: [
    '............',
    '....PPPP....',
    '..PPPLL.....',
    '.PPLL.......',
    '.PPL........',
    'PPLL........',
    'PPLL........',
    'PPLL.......P',
    '.PPLL....PP.',
    '.PPPLLLLPP..',
    '..PPPPPPP...',
    '....PPP.....',
  ],
  about: [
    '............',
    '.PPPP..PPPP.',
    'PWLLPPPPLLLP',
    'PWLLLLLLLLLP',
    'PLLLLLLLLLLP',
    '.PLLLLLLLLP.',
    '..PLLLLLLP..',
    '...PLLLLP...',
    '....PLLP....',
    '.....PP.....',
    '............',
    '............',
  ],
  projects: [
    '............',
    '.DDDD.......',
    'DPPPPD......',
    'DPPPPPDDDDD.',
    'DLLLLLLLLLLD',
    'DLPPPPPPPPLD',
    'DLPPPPPPPPLD',
    'DLPPPPPPPPLD',
    'DLPPPPPPPPLD',
    'DLPPPPPPPPLD',
    'DDDDDDDDDDDD',
    '............',
  ],
  blog: [
    '..D..D..D...',
    '.PDPPDPPDPP.',
    '.PLLLLLLLLP.',
    '.PLDDDDDDLP.',
    '.PLLLLLLLLP.',
    '.PLDDDDDLLP.',
    '.PLLLLLLLLP.',
    '.PLDDDDDDLP.',
    '.PLLLLLLLLP.',
    '.PLDDDLLLLP.',
    '.PLLLLLLLLP.',
    '.PPPPPPPPPP.',
  ],
  contact: [
    '............',
    '............',
    'PPPPPPPPPPPP',
    'PLPLLLLLLPLP',
    'PLLPLLLLPLLP',
    'PLLLPLLPLLLP',
    'PLLLLPPLLLLP',
    'PLLLLLLLLLLP',
    'PLLLLLLLLLLP',
    'PPPPPPPPPPPP',
    '............',
    '............',
  ],
}

function PixelIcon({ name }) {
  return (
    <svg className="pixel-icon" viewBox="0 0 12 12" shapeRendering="crispEdges" aria-hidden="true">
      {PIXEL_ICONS[name].flatMap((row, y) => [...row].map((c, x) => (
        c === '.' ? null : <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill={PIXEL_COLORS[c]} />
      )))}
    </svg>
  )
}

const DESK_ICONS = [
  { name: 'room', label: 'index', to: '/#enter' },
  { name: 'about', label: 'about', to: '/about' },
  { name: 'projects', label: 'projects', to: '/projects' },
  { name: 'blog', label: 'blog', to: '/blog' },
  { name: 'contact', label: 'contact', to: '/contact' },
]

const SKILLS = [
  'JavaScript', 'TypeScript', 'Python', 'Java', 'C#', 'C++', 'Kotlin', 'HTML', 'CSS',
  'React', 'Next.js', 'Angular', 'RxJS', 'Vite', 'Tailwind CSS', 'Bootstrap', 'PWA', 'Canvas API',
  'Node.js', 'Express', 'Spring Boot', 'Flask', 'FastAPI', '.NET',
  'scikit-learn', 'NumPy', 'pandas',
  'PostgreSQL', 'MySQL', 'Supabase', 'Sanity CMS',
  'Data Encryption', 'Stripe API',
  'AWS', 'Vercel', 'Docker', 'Linux', 'Android',
  'Git', 'Jest', 'Vitest', 'Figma', 'Canva', 'Pixel Art',
]

const CERTS = [
  ['Python Full Stack Developer (Python + React Intern)', 'Oriented In Silence Designs Inc. \u00b7 Riipen'],
  ['AWS Certified Cloud Practitioner', 'Amazon Web Services Training and Certification'],
  ['ITIL 4 Foundation Certificate in IT Service Management', 'PeopleCert'],
  ['WGU Certificate: Back-End Developer', 'Western Governors University'],
  ['WGU Certificate: Front-End Developer', 'Western Governors University'],
]

const ORIGIN = { x: 0, y: 0 }

function DeskWindow({ title, className, front, offset, onMove, onClose, onFocus, children }) {
  const startDrag = (e) => {
    if (e.button !== 0 || e.target.closest('button') || window.matchMedia(PHONE).matches) return
    e.preventDefault()
    const win = e.currentTarget.parentElement
    const desk = win.parentElement.getBoundingClientRect()
    const box = win.getBoundingClientRect()
    const bar = e.currentTarget.offsetHeight
    const start = { x: e.clientX, y: e.clientY }
    const move = (ev) => {
      const dx = Math.min(Math.max(ev.clientX - start.x, desk.left - box.left), desk.right - box.right)
      const dy = Math.min(Math.max(ev.clientY - start.y, desk.top - box.top), desk.bottom - box.top - bar)
      onMove({ x: offset.x + dx, y: offset.y + dy })
    }
    const stop = () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', stop)
    }
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', stop)
  }

  return (
    <section
      className={front ? `desk-win ${className} desk-win-front` : `desk-win ${className}`}
      style={{ transform: `translate(${offset.x}px, ${offset.y}px)` }}
      onPointerDown={onFocus}
    >
      <header className="desk-bar" onPointerDown={startDrag}>
        <span className="desk-bar-title">{title}</span>
        <button type="button" className="desk-close" onClick={onClose} aria-label={`Close ${title}`}>&times;</button>
      </header>
      {children}
    </section>
  )
}

function useDeskWindows(ids, firstFront = ids[0]) {
  const [open, setOpen] = useState(() => Object.fromEntries(ids.map(id => [id, true])))
  const show = (id) => {
    setOpen(o => ({ ...o, [id]: true }))
    setFront(id)
  }
  const [front, setFront] = useState(firstFront)
  const [pos, setPos] = useState({})
  const reopen = () => {
    setOpen(Object.fromEntries(ids.map(id => [id, true])))
    setFront(ids[0])
  }
  const win = (id) => ({
    front: front === id,
    offset: pos[id] || ORIGIN,
    onMove: (p) => setPos(o => ({ ...o, [id]: p })),
    onClose: () => setOpen(o => ({ ...o, [id]: false })),
    onFocus: () => setFront(id),
  })
  return { open, show, reopen, win }
}

function Desktop({ onReopen, children }) {
  const { pathname } = useLocation()
  return (
    <>
      <nav className="moon-nav">
        {ROOM_TAGS.map(tag => (
          tag.href
            ? <a key={tag.label} href={tag.href} target="_blank" rel="noreferrer">{tag.label}</a>
            : <Link key={tag.label} to={tag.to} className={tag.to === pathname ? 'moon-nav-on' : undefined}>{tag.label}</Link>
        ))}
      </nav>
      <div className="desk">
        <div className="desk-icons">
          {DESK_ICONS.map(icon => (
            icon.to === pathname
              ? (
                <button key={icon.name} type="button" className="desk-icon desk-icon-on" onClick={onReopen}>
                  <PixelIcon name={icon.name} />
                  <span>{icon.label}</span>
                </button>
              )
              : (
                <Link key={icon.name} to={icon.to} className="desk-icon">
                  <PixelIcon name={icon.name} />
                  <span>{icon.label}</span>
                </Link>
              )
          ))}
        </div>
        {children}
      </div>
    </>
  )
}

const SOCIALS = [
  ['Email', 'mailto:hello@layba.dev'],
  ['GitHub', 'https://github.com/laybuh'],
  ['LinkedIn', 'https://linkedin.com/in/laybas'],
  ['Instagram', 'https://www.instagram.com/layba.dev'],
  ['Ko-fi', 'https://ko-fi.com/layba'],
]

const STORY = [
  'My experience taught me to break down hard problems and explain them clearly, which makes me a better developer. I care a lot about the user experience and getting the details right.',
  "Right now I'm focused on UX/UI and getting better at creative coding, while challenging my current skills and learning how to improve them more efficiently.",
  "Outside of coding, you'll find me with my cats, keeping up with fashion and beauty, or hunting for good Thai food, usually with a coffee or matcha in hand.",
]

function About() {
  return (
    <section className="about-page" id="enter">
      <h1 className="about-title">About<b>.</b></h1>

      <div className="about-grid">
        <aside className="about-side">
          <img className="about-shot" src={laybaPortrait} alt="Layba" />
        </aside>

        <div className="about-main">
          <p className="about-lead">I&rsquo;m Layba. I&rsquo;m a software engineer who likes building aesthetic digital experiences for myself and others.</p>
          <div className="about-copy">
            {STORY.map(line => <p key={line}>{line}</p>)}
          </div>

          <details className="about-drop">
            <summary>Socials</summary>
            <ul className="about-cards about-cards-grid">
              {SOCIALS.map(([name, href]) => (
                <li key={name}>
                  <a
                    href={href}
                    target={href.startsWith('mailto:') ? undefined : '_blank'}
                    rel={href.startsWith('mailto:') ? undefined : 'noreferrer'}
                  >
                    <strong>{name}</strong>
                  </a>
                </li>
              ))}
            </ul>
          </details>

          <details className="about-drop">
            <summary>Skills</summary>
            <ul className="about-cards about-cards-grid">
              {SKILLS.map(item => (
                <li key={item}><strong>{item}</strong></li>
              ))}
            </ul>
          </details>

          <details className="about-drop">
            <summary>Notable certifications</summary>
            <ul className="about-cards">
              {CERTS.map(([name, from]) => (
                <li key={name}>
                  <strong>{name}</strong>
                  <span>{from}</span>
                </li>
              ))}
            </ul>
          </details>
        </div>
      </div>
    </section>
  )
}

const featured = {
  slug: 'layba-dev',
  img: laybadevPhoto,
  title: 'layba.dev',
  short: "The site you're currently on.",
  tags: ['React', 'Vite', 'React Router', 'CSS', 'Figma', 'Pixel Art', 'Web3Forms API'],
  live: 'https://layba.dev',
}

const projects = [
  {
    slug: 'faceaibias',
    img: faceaibiasPhoto,
    title: 'measuring gender and race bias in face ai',
    short: "Created as part of a student research project analyzing gender and racial bias in facial analysis AI. Research by Zunaira (student researcher) and the software design and development by layba.dev. Built on DeepFace AI and the FairFace dataset. Awarded first place at the student's science fair.",
    tags: ['Python', 'Flask', 'Jinja', 'scikit-learn', 'NumPy', 'pandas', 'deepface', 'TensorFlow', 'MTCNN', 'FairFace', 'JavaScript', 'HTML', 'CSS', 'Figma'],
    live: 'https://faceaibias.vercel.app',
  },
  {
    slug: 'lunev',
    img: dospacePhoto,
    title: 'lunev',
    short: 'A mental wellness and productivity app that brings tasks, journaling, mood tracking, and focus tools into one private space.',
    tags: ['React', 'Vite', 'Tailwind CSS', 'React Router', 'Framer Motion', 'Recharts', 'Axios', 'Node.js', 'Express', 'PostgreSQL', 'Supabase', 'JWT', '2FA', 'bcrypt', 'AES-256-GCM', 'Helmet', 'Resend'],
    live: 'https://lunev.app',
  },
  {
    slug: 'orbitr',
    img: orbitrPhoto,
    title: 'orbitr',
    short: 'A hormonal and reproductive health support app in progress.',
    tags: ['Angular', 'TypeScript', 'SCSS', 'RxJS', 'PWA', 'Service Worker', 'Web Crypto', 'jsPDF', 'localStorage', 'Vitest'],
  },
  {
    slug: '3li3li',
    img: eliPhoto,
    title: '3LI3LI',
    short: 'A site for singer, songwriter, and DJ 3LI3LI.',
    tags: ['React', 'Vite', 'CSS Modules', 'Elfsight', 'Spotify Embed', 'Web3Forms API'],
    live: 'https://3li3li.com',
  },
  {
    slug: 'themichiferqueen',
    img: michiferqueenPhoto,
    title: 'themichiferqueen',
    short: 'A site for independent author and artist Jasmine Plaskon.',
    tags: ['Next.js', 'React', 'TypeScript', 'Sanity CMS', 'Stripe API', 'Tailwind CSS', 'Spotify Embed', 'Web3Forms API'],
    live: 'https://themichiferqueen.com',
  },
  {
    slug: 'moonfade',
    img: moonfadePhoto,
    title: 'moonfade',
    short: 'A goal and intention tracker where each intention is represented by a virtual candle you light as you commit to it.',
    tags: ['Next.js', 'React', 'TypeScript', 'PostgreSQL', 'Supabase', 'USNO API', 'JWT Auth', 'CSS Animation', 'PWA'],
    live: 'https://moonfade.vercel.app',
  },
  {
    slug: 'dollie-exe',
    img: dolliePhoto,
    title: 'dollie.exe',
    short: 'A cozy pixel dress-up game where the doll and her room can be styled, featuring my own pixel art recolored and shaded in code.',
    tags: ['JavaScript', 'React', 'Vite', 'Canvas API', 'CSS', 'Pixel Art'],
    live: 'https://dollieexe.vercel.app',
  },
  {
    slug: 'pixel-pomodoro',
    img: pomodoroPhoto,
    title: 'pixel pomodoro',
    short: 'A cozy pomodoro timer featuring my own pixel art.',
    tags: ['JavaScript', 'HTML', 'CSS', 'Pixel Art', 'PWA', 'Web Push API', 'Upstash QStash', 'Vercel Functions'],
    live: 'https://pixelpomodoro.vercel.app',
  },
  {
    slug: 'haze-fm',
    img: hazefmPhoto,
    title: 'haze.fm',
    short: 'A music discovery app that builds playlists from a mood or an artist.',
    note: 'Work in progress: it runs on a free tier, so it may be rate limited.',
    tags: ['Next.js', 'TypeScript', 'Last.fm API', 'YouTube API', 'Tailwind CSS'],
    live: 'https://hazefm.vercel.app',
  },
  {
    slug: 'anime-search-terminal',
    img: animePhoto,
    title: 'anime search terminal',
    short: 'A search terminal for finding anime.',
    tags: ['React', 'Vite', 'Jikan API'],
    live: 'https://animesearcher.vercel.app',
  },
  {
    slug: 'angular-world-map',
    img: mapPhoto,
    title: 'world data map',
    short: 'An interactive world map that pulls live country data.',
    tags: ['Angular', 'TypeScript', 'World Bank API', 'SVG'],
    live: 'https://layba-map.vercel.app',
  },
]

const allProjects = [...projects, featured]

const posts = [
  {
    slug: 'y2k-feminine',
    img: y2kFemininePhoto,
    alt: 'The Rise of Y2K and Feminine Tech',
    title: 'The Rise of Y2K and Feminine Tech',
    date: 'July 2026',
    excerpt: "I'm a software engineer bringing femininity and creativity to a traditionally male-dominated industry.",
    body: [
      `I build all kinds of sites, but Y2K-style or girly websites are my favorite kind to build. It has, unfortunately, become an unspoken rule that "professional" web design means gray, minimal, corporate. neutral fonts, muted palettes, a lot of white space, and somewhere along the way, we decided that look is what professionalism is.`,
      `The tech industry is very male-dominated, and that type of mentality is a form of misogyny. It came from an industry that's still overwhelmingly male at every senior level, and it quietly coded gray and neutral as competent. At the same time, anything colorful, maximalist, or femme-coded got read as less serious, less technical, more "just design", as if a hot pink gradient site is somehow easier to build than a black, white, and beige one.`,
      `A sparkly, glittery design with lots of effects and many different functions can be more complex and time-consuming to build than a minimal, gray website that the industry finds "professional". Anyone can throw a template together in a neutral palette and call it clean. Building something with custom cursors, layered gradients, glitchy hover states, and a whole visual world that still loads fast and works on every screen takes real skill; it's just skill that doesn't get coded as professionalism or skilled because it doesn't look like what men have been building for decades.`,
      `In 1843, Ada Lovelace published what's widely credited as the first computer algorithm: notes she wrote for Charles Babbage's Analytical Engine, which was the only way it was recognized, as it was discouraged for women to post their own work. Software has feminine roots. Yet 180 years later, women make up only around a quarter of the global core technical workforce, a figure that shrinks even further at senior levels.`,
      `Women reclaiming tech has been making a comeback. Cyberdecks, small custom-built computers, used to live almost entirely in a black-metal, minimal aesthetic. Now there's a whole wave of women building theirs in pink, in decorative cases, tucked into purses and dollhouses, deliberately choosing hackable ones, combining with makeup and personal tech, over another sealed, optimized device that was never embraced by creativity.`,
      `Some of my clients are creators who don't see themselves reflected in typical "professional" web design: LGBTQ+ artists, femmes, women, people of color told that serious work has to look minimal and safe. I would argue the opposite. A site that's creative, maximalist, and specific to you is a lot more memorable, and it's not any less skilled just because it is fun to look at.`,
    ],
    sources: [
      `Haugtvedt, K. & Abata, A., "Ada Lovelace: First Computer Programmer and Hacker?", ASEE, 2021`,
      `Metana, "Women in Tech Statistics (2026)"`,
      `TechCrunch, "Cyberdecks are having a moment"`,
    ]
  },
]

function Projects() {
  return (
    <section className="proj-page" id="enter">
      <h1 className="about-title">Projects<b>.</b></h1>
      <ol className="pdex">
        {allProjects.map((project, i) => {
          return (
            <li key={project.slug}>
              <details className="pdex-row">
                <summary>
                  <span className="pdex-num">{String(i + 1).padStart(2, '0')}<b>.</b></span>
                  <span className="pdex-name">{project.title}</span>
                </summary>
                <div className="pdex-body">
                  <img src={project.img} alt="" loading="lazy" />
                  <div className="pdex-info">
                    <p>{project.short}</p>
                    {project.note && <p className="pdex-note">{project.note}</p>}
                    {project.tags.length > 0 && (
                      <ul className="pdex-stack">
                        {project.tags.map(tag => <li key={tag}>{tag}</li>)}
                      </ul>
                    )}
                    <div className="pdex-links">
                      {project.live
                        ? <a href={project.live} target="_blank" rel="noreferrer">visit site</a>
                        : <span className="pdex-wip">coming soon</span>}
                    </div>
                  </div>
                </div>
              </details>
            </li>
          )
        })}
      </ol>
    </section>
  )
}

function Blog() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const { open, show, win } = useDeskWindows(['blog'], slug ? 'read' : 'blog')
  const reading = posts.find(post => post.slug === slug)

  return (
    <GameShell line="My blog page consists of just one entry talking about my thoughts on sexism in the tech industry, but I plan to write more as time goes on.">
      <Desktop onReopen={() => show('blog')}>
        {open.blog && (
          <DeskWindow title="blog.log" className="desk-win-web desk-win-blog" {...win('blog')}>
            <div className="desk-doc blog-entries">
              {posts.map(post => (
                <article key={post.slug} className="blog-entry">
                  <PixelIcon name="blog" />
                  <h2>{post.title}</h2>
                  <p className="read-date">{post.date}</p>
                  <p>{post.excerpt}</p>
                  <Link className="proj-btn" to={`/blog/${post.slug}`} onClick={() => show('read')}>read</Link>
                </article>
              ))}
            </div>
          </DeskWindow>
        )}
        {reading && (
          <DeskWindow title={`${reading.slug}.txt`} className="desk-win-read" {...win('read')} onClose={() => navigate('/blog')}>
            <article className="desk-doc read-doc">
              <p className="read-date">{reading.date}</p>
              <h2>{reading.title}</h2>
              {reading.body.map((para, i) => (
                <Fragment key={i}>
                  <p>{para}</p>
                  {i === 1 && <img className="read-cover" src={reading.img} alt={reading.alt} />}
                </Fragment>
              ))}
              <p className="read-sources-title">sources</p>
              <ul className="read-sources">
                {reading.sources.map(source => <li key={source}>{source}</li>)}
              </ul>
            </article>
          </DeskWindow>
        )}
      </Desktop>
    </GameShell>
  )
}

function Contact() {
  return (
    <section className="ctc-page" id="enter">
      <h1 className="about-title">Contact<b>.</b></h1>

      <div className="ctc-grid">
        <div className="ctc-side">
          <p className="ctc-lead">
            &mdash; Do you want to work together? Do you have feedback, questions, or concerns?
            Do you just want to say hi? Send me a message, and I will get back to you.
          </p>
          <ul className="ctc-direct">
            <li><a href="mailto:hello@layba.dev">hello@layba.dev</a></li>
            <li><a href="https://www.instagram.com/layba.dev" target="_blank" rel="noreferrer">@layba.dev</a></li>
          </ul>
        </div>
        <ContactForm />
      </div>
    </section>
  )
}

function App() {
  const { pathname, hash } = useLocation()
  const phone = usePhone()
  const atCover = pathname === '/' && hash !== '#enter'
  useReveal(pathname + hash)

  return (
    <main>
      <ScrollToTop />
      <SiteNav />
      {pathname !== '/about' && pathname !== '/projects' && pathname !== '/contact' && (!phone || atCover) && <Masthead />}
      {!(phone && atCover) && (
      <div className="page-content">
        <Routes>
          <Route path="/" element={null} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<Blog />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>
      )}
    </main>
  )
}

export default App
