import { useEffect, useRef, useState } from 'react'
import {
  BrowserRouter,
  Link,
  NavLink,
  Navigate,
  Route,
  Routes,
  useLocation,
} from 'react-router-dom'
import {
  contactFormAccessKey,
  heroTags,
  navItems,
  profile,
  projects,
  skillGroups,
} from './data.js'

const web3formsEndpoint = 'https://api.web3forms.com/submit'

/* ---------------------------------- hooks --------------------------------- */

function Reveal({ as: Tag = 'div', className = '', delay = 0, children, ...props }) {
  const ref = useRef(null)

  useEffect(() => {
    const element = ref.current
    if (!element) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          element.classList.add('is-visible')
          observer.unobserve(element)
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' },
    )
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  return (
    <Tag
      ref={ref}
      className={`reveal ${className}`.trim()}
      style={{ '--reveal-delay': `${delay}ms` }}
      {...props}
    >
      {children}
    </Tag>
  )
}

/* -------------------------------- components ------------------------------- */

function Navigation() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()
  const overLight = pathname === '/projects'

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24)
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])

  return (
    <header
      className={`site-header ${overLight ? 'site-header--light' : ''} ${
        overLight && scrolled ? 'is-scrolled' : ''
      }`}
    >
      <nav className="nav container" aria-label="Main navigation">
        <Link className="nav__brand" to="/" onClick={() => setOpen(false)}>
          <span className="nav__mark" aria-hidden="true" />
          <span>{profile.name}</span>
        </Link>

        <ul className={`nav__links ${open ? 'is-open' : ''}`}>
          {navItems.map((item) => (
            <li key={item.path}>
              <NavLink
                to={item.path}
                end={item.path === '/'}
                className={({ isActive }) => (isActive ? 'is-active' : '')}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>

        <a
          className="nav__instagram"
          href="https://instagram.com/your-profile"
          target="_blank"
          rel="noreferrer"
          aria-label="Instagram"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 2.16C5.09 2.16 2 5.25 2 12.36c0 7.11 3.09 10.2 7.11 10.2 4 0 7.11-3.09 7.11-10.2 0-7.11-3.09-10.2-7.11-10.2m0 2c5.66 0 10.24 4.58 10.24 10.24 0 5.66-4.58 10.24-10.24 10.24C6.36 22.6 1.79 18.02 1.79 12.36c0-5.66 4.57-10.24 10.21-10.24m0 1.85c-4.61 0-8.39 3.78-8.39 8.39s3.78 8.39 8.39 8.39c4.61 0 8.39-3.78 8.39-8.39s-3.77-8.39-8.39-8.39m0 16.68c-4.58 0-8.31-3.73-8.31-8.29s3.73-8.29 8.31-8.29c4.58 0 8.31 3.73 8.31 8.29s-3.73 8.29-8.31 8.29m0-14.5c-3.51 0-6.35 2.84-6.35 6.35s2.84 6.35 6.35 6.35 6.35-2.84 6.35-6.35-2.84-6.35-6.35-6.35z" fill="currentColor"/>
          </svg>
        </a>

        <button
          className={`nav__toggle ${open ? 'is-open' : ''}`}
          type="button"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          <span />
          <span />
        </button>
      </nav>
    </header>
  )
}

function ContactForm() {
  const [status, setStatus] = useState('idle')
  const [errorMessage, setErrorMessage] = useState('')
  const [phase, setPhase] = useState('')
  const formRef = useRef(null)

  async function handleSubmit(event) {
    event.preventDefault()
    const form = event.currentTarget
    setStatus('sending')
    setErrorMessage('')

    try {
      const response = await fetch(web3formsEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: contactFormAccessKey,
          subject: `New message from ${profile.name} portfolio`,
          from_name: profile.name,
          ...Object.fromEntries(new FormData(form)),
        }),
      })

      const data = await response.json().catch(() => null)
      if (!response.ok || !data?.success) {
        throw new Error(data?.message || data?.body?.message || 'Unable to send your message.')
      }

      setStatus('sent')
      setPhase('drop')
    } catch (error) {
      setErrorMessage(error.message)
      setStatus('error')
    }
  }

  function handleAnimationEnd(event) {
    if (event.target !== event.currentTarget) return
    if (phase === 'drop') {
      formRef.current?.reset()
      setPhase('return')
    } else if (phase === 'return') {
      setPhase('')
      setStatus('idle')
    }
  }

  return (
    <div
      className={`hero__contact ${phase ? `hero__contact--${phase}` : ''}`}
      id="contact"
      onAnimationEnd={handleAnimationEnd}
    >
      <Reveal className="hero__contact-heading" delay={220}>
        <div className="hero__contact-heading-row">
          <span className="hero__contact-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24">
              <path
                d="M3.5 6.5A2.5 2.5 0 0 1 6 4h12a2.5 2.5 0 0 1 2.5 2.5v11A2.5 2.5 0 0 1 18 20H6a2.5 2.5 0 0 1-2.5-2.5v-11Z"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
              />
              <path d="m4 6.5 8 6 8-6" fill="none" stroke="currentColor" strokeWidth="1.6" />
            </svg>
          </span>
          <h2>Contact Me</h2>
        </div>
      </Reveal>

      <Reveal delay={260}>
        <form ref={formRef} className="contact__form" onSubmit={handleSubmit}>
          <div className="contact__fields contact__fields--row">
            <div className="contact__field">
              <label htmlFor="contact-name">Name</label>
              <input
                id="contact-name"
                name="name"
                type="text"
                autoComplete="name"
                placeholder="Your name"
                required
              />
            </div>

            <div className="contact__field">
              <label htmlFor="contact-email">Email</label>
              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                required
              />
            </div>
          </div>

          <div className="contact__field">
            <label htmlFor="contact-message">Message</label>
            <textarea
              id="contact-message"
              name="message"
              rows={5}
              placeholder="Tell me a little about your idea..."
              required
            />
          </div>

          <button
            className="button button--peach contact__submit"
            type="submit"
            disabled={status === 'sending' || phase !== ''}
          >
            {status === 'sending'
              ? 'Sending…'
              : phase !== ''
                ? 'Sent!'
                : status === 'error'
                  ? 'Try again'
                  : 'Send'}
          </button>

          {/* <p
            className={`contact__status ${status === 'sent' ? 'contact__status--success' : ''} ${
              status === 'error' ? 'contact__status--error' : ''
            }`}
            role="status"
            aria-live="polite"
          >
            {status === 'sent' && 'Thanks! Your message is on its way.'}
            {status === 'error' && (
              <>
                {errorMessage} Please try again or{' '}
                <a href={`mailto:${profile.email}`}>email me directly</a>.
              </>
            )}
          </p> */}
        </form>
      </Reveal>
    </div>
  )
}

function Hero() {
  return (
    <section className="hero">
      <div className="hero__glow" aria-hidden="true" />
      <div className="hero__orbit hero__orbit--one" aria-hidden="true" />
      <div className="hero__orbit hero__orbit--two" aria-hidden="true" />

      <div className="container hero__inner">
        <div className="hero__content">
          <Reveal className="eyebrow eyebrow--light">
            <span className="eyebrow__dot" aria-hidden="true" />
            {profile.availability}
          </Reveal>

          <Reveal as="h1" className="hero__title" delay={80}>
            {profile.name}.
          </Reveal>

          <Reveal as="p" className="hero__role" delay={140}>
            {profile.role}
          </Reveal>

          <Reveal className="hero__tags" delay={180}>
            {heroTags.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </Reveal>

          <Reveal as="p" className="hero__headline" delay={220}>
            {profile.headline} {profile.intro}
          </Reveal>

          <Reveal className="hero__actions" delay={260}>
            <Link className="button button--peach" to="/projects">
              View my work <span aria-hidden="true">↗</span>
            </Link>
          </Reveal>

        </div>

        <Reveal className="hero__shapes" delay={200} aria-hidden="true">
          <span className="shape shape--blob" />
          <span className="shape shape--ring shape--ring--outer" />
          <span className="shape shape--ring shape--ring--inner" />
          <span className="shape shape--dot shape--dot--one" />
          <span className="shape shape--dot shape--dot--two" />
          <span className="shape shape--dot shape--dot--three" />
          <span className="shape shape--line shape--line--one" />
          <span className="shape shape--line shape--line--two" />
        </Reveal>
      </div>
    </section>
  )
}

function Landing() {
  return (
    <div className="hero-stage">
      <Hero />

      <div className="hero-stats-bar">
        <div className="container hero-stats-bar__inner">
          {profile.stats.map((stat) => (
            <div key={stat.label}>
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </div>
          ))}
        </div>
      </div>

      <ContactForm />
    </div>
  )
}

function Projects() {
  return (
    <section className="section section--projects">
      <div className="container">
        <div className="section__header">
          <div>
            <Reveal className="eyebrow">Projects</Reveal>
            <Reveal as="h2" className="section__title" delay={60}>
              Selected work
            </Reveal>
          </div>
          <Reveal as="p" className="section__lead" delay={100}>
            A few things I've built. Each one was an opportunity to solve a real problem with a
            considered, accessible interface.
          </Reveal>
        </div>

        <div className="projects__grid">
          {projects.map((project, index) => (
            <Reveal as="article" className="project-card" delay={index * 100} key={project.title}>
              <div className="project-card__media">
                <img src={project.image} alt={`${project.title} preview`} loading="lazy" />
                <span className="project-card__number">{project.number}</span>
              </div>
              <div className="project-card__body">
                <span className="project-card__category">{project.category}</span>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <ul className="tag-list" aria-label="Technologies used">
                  {project.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
                <a className="project-card__link" href={project.link} target="_blank" rel="noreferrer">
                  View project <span aria-hidden="true">↗</span>
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Skills() {
  return (
    <section className="section section--skills">
      <div className="container">
        <div className="section__header section__header--center">
          <div>
            <Reveal className="eyebrow eyebrow--light">Skills</Reveal>
            <Reveal as="h2" className="section__title section__title--light" delay={60}>
              What I work with
            </Reveal>
          </div>
          <Reveal as="p" className="section__lead section__lead--light" delay={100}>
            The tools and techniques I reach for to take an idea from first sketch to shipped
            product.
          </Reveal>
        </div>

        <div className="skills__grid">
          {skillGroups.map((group, index) => (
            <Reveal className="skill-group" delay={index * 90} key={group.title}>
              <h3>{group.title}</h3>
              <ul>
                {group.skills.map((skill) =>
                  typeof skill === 'string' ? (
                    <li key={skill}>
                      <span aria-hidden="true" />
                      {skill}
                    </li>
                  ) : (
                    <li key={skill.name}>
                      <span className="skill-group__icons" aria-hidden="true">
                        {skill.icons.map((icon) => (
                          <img
                            className={`skill-group__icon ${
                              skill.animated ? 'skill-group__icon--animated' : ''
                            }`}
                            src={icon}
                            alt=""
                            key={icon}
                          />
                        ))}
                      </span>
                      {skill.name}
                    </li>
                  )
                )}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------------------------------- app ------------------------------------ */

function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
    document.documentElement.dataset.page =
      pathname === '/' ? 'home' : pathname === '/skills' ? 'skills' : 'projects'
  }, [pathname])

  return null
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Navigation />
      <main>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/skills" element={<Skills />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </BrowserRouter>
  )
}
