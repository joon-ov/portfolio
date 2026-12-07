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
        <Link className="nav__brand" to="/" aria-label="Home" onClick={() => setOpen(false)}>
          <span className="nav__mark" aria-hidden="true" />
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
  
        <div className="nav__social">
        <a
          className="nav__icon"
          href="https://www.flickr.com/photos/ronnyackerman667/6065510171"
          target="_blank"
          rel="noreferrer"
          aria-label="GitHub"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
            <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
          </svg>
        </a>

        <a
          className="nav__icon"
          href="https://instagram.com/your-profile"
          target="_blank"
          rel="noreferrer"
          aria-label="Instagram"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
            <path d="M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077" />
          </svg>
        </a>
        </div>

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
                {project.personal && (
                  <span className="project-card__badge">Personal project</span>
                )}
                {project.inDevelopment && (
                  <span className="project-card__badge project-card__badge--muted">In development</span>
                )}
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
                {project.link && project.link !== '#' ? (
                  <a className="project-card__link" href={project.link} target="_blank" rel="noreferrer">
                    View project <span aria-hidden="true">↗</span>
                  </a>
                ) : (
                  <span className="project-card__link project-card__link--muted" aria-disabled="true">
                    In development
                  </span>
                )}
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
