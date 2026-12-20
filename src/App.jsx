import { useState, useEffect, Fragment } from 'react'
import { Routes, Route, Link, useLocation, useParams } from 'react-router-dom'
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
          <div className="about-shot-glow">
            <img className="about-shot" src={laybaPortrait} alt="Layba" />
          </div>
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
    short: "Created as part of a student research project analyzing gender and racial bias in facial analysis AI. Research concept by Zunaira (student researcher), who ran the experiments, wrote her own version of the test code, and got first place at her science fair. Software design and development by layba.dev. Built on DeepFace AI and the FairFace dataset.",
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
  const reading = posts.find(post => post.slug === slug)

  if (reading) {
    return (
      <article className="post-page" id="enter">
        <h1 className="post-title">{reading.title}<b>.</b></h1>
        <p className="post-date">{reading.date}</p>
        <div className="post-body">
          {reading.body.map((para, i) => (
            <Fragment key={i}>
              <p>{para}</p>
              {i === 1 && <img className="post-cover" src={reading.img} alt={reading.alt} />}
            </Fragment>
          ))}
        </div>
        <div className="post-sources">
          <p className="post-sources-title">sources</p>
          <ul>
            {reading.sources.map(source => <li key={source}>{source}</li>)}
          </ul>
        </div>
        <Link className="post-back" to="/blog">back to blog</Link>
      </article>
    )
  }

  return (
    <section className="proj-page" id="enter">
      <h1 className="about-title">Blog<b>.</b></h1>
      <ol className="pdex">
        {posts.map((post, i) => (
          <li key={post.slug}>
            <details className="pdex-row">
              <summary>
                <span className="pdex-num">{String(i + 1).padStart(2, '0')}<b>.</b></span>
                <span className="pdex-name">{post.title}</span>
              </summary>
              <div className="pdex-body">
                <img src={post.img} alt="" loading="lazy" />
                <div className="pdex-info">
                  <p className="pdex-date">{post.date}</p>
                  <p>{post.excerpt}</p>
                  <div className="pdex-links">
                    <Link to={`/blog/${post.slug}`}>read</Link>
                  </div>
                </div>
              </div>
            </details>
          </li>
        ))}
      </ol>
    </section>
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
      {pathname === '/' && (!phone || atCover) && <Masthead />}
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
