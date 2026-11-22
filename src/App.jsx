import { useEffect, useRef, useState } from 'react'
import { navItems, profile, projects, skillGroups } from './data.js'

const sectionIds = navItems.map((item) => item.id)

/* ---------------------------------- hooks --------------------------------- */

function useScrollProgress() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      setProgress(max > 0 ? (window.scrollY / max) * 100 : 0)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  return progress
}

function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible.length) setActive(visible[0].target.id)
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: [0, 0.25, 0.5, 1] },
    )

    ids.forEach((id) => {
      const element = document.getElementById(id)
      if (element) observer.observe(element)
    })
    return () => observer.disconnect()
  }, [ids])

  return active
}

function Reveal({ as: Tag = 'div', className = '', delay = 0, children }) {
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
    >
      {children}
    </Tag>
  )
}

/* -------------------------------- components ------------------------------- */

function Navigation({ active }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24)
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <nav className="nav container" aria-label="Main navigation">
        <a className="nav__brand" href="#home" onClick={() => setOpen(false)}>
          <span className="nav__mark" aria-hidden="true" />
          <span>{profile.name}</span>
        </a>

        <ul className={`nav__links ${open ? 'is-open' : ''}`}>
          {navItems.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className={active === item.id ? 'is-active' : ''}
                aria-current={active === item.id ? 'page' : undefined}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </a>
            </li>
          ))}
          <li className="nav__mobile-cta">
            <a className="button button--small" href="#contact" onClick={() => setOpen(false)}>
              Let's talk
            </a>
          </li>
        </ul>

        <a className="button button--small nav__cta" href="#contact">
          Let's talk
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

function Hero() {
  return (
    <section className="hero" id="home">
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
            Hi, I'm <span>{profile.name}.</span>
          </Reveal>

          <Reveal as="p" className="hero__role" delay={140}>
            {profile.role}
          </Reveal>

          <Reveal as="p" className="hero__headline" delay={200}>
            {profile.headline} {profile.intro}
          </Reveal>

          <Reveal className="hero__actions" delay={260}>
            <a className="button button--peach" href="#projects">
              View my work <span aria-hidden="true">↗</span>
            </a>
            <a className="button button--ghost" href="#contact">
              Get in touch
            </a>
          </Reveal>
        </div>

        <Reveal className="hero__aside" delay={180}>
          <div className="hero__card">
            <span className="hero__card-label">Based in</span>
            <strong>{profile.location}</strong>
            <span className="hero__card-divider" />
            <span className="hero__card-label">Focus</span>
            <strong>Frontend &amp; UI engineering</strong>
            <div className="hero__card-stamp" aria-hidden="true">
              ✳
            </div>
          </div>
        </Reveal>
      </div>

      <a className="hero__scroll" href="#about" aria-label="Scroll to About section">
        <span className="hero__scroll-line" aria-hidden="true" />
        Scroll to explore
      </a>
    </section>
  )
}

function About() {
  return (
    <section className="section section--about" id="about">
      <div className="container about__grid">
        <div className="about__intro">
          <Reveal className="eyebrow">01 / About</Reveal>
          <Reveal as="h2" className="section__title" delay={60}>
            A little about me
          </Reveal>
          <Reveal className="about__copy" delay={120}>
            {profile.about.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </Reveal>
        </div>

        <div className="about__side">
          <Reveal className="about__quote" delay={100}>
            <span className="about__quote-mark" aria-hidden="true">
              “
            </span>
            <p>Good design is invisible. Great engineering makes it feel effortless.</p>
            <span className="about__quote-by">— My guiding principle</span>
          </Reveal>

          <Reveal className="stats" delay={160}>
            {profile.stats.map((stat) => (
              <div className="stats__item" key={stat.label}>
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function Projects() {
  return (
    <section className="section section--projects" id="projects">
      <div className="container">
        <div className="section__header">
          <div>
            <Reveal className="eyebrow">02 / Projects</Reveal>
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
    <section className="section section--skills" id="skills">
      <div className="container">
        <div className="section__header section__header--center">
          <div>
            <Reveal className="eyebrow eyebrow--light">03 / Skills</Reveal>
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
                {group.skills.map((skill) => (
                  <li key={skill}>
                    <span aria-hidden="true" />
                    {skill}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section className="section section--contact" id="contact">
      <div className="container contact__inner">
        <Reveal className="eyebrow">04 / Contact</Reveal>
        <Reveal as="h2" className="contact__title" delay={60}>
          Let's build something <em>good</em> together.
        </Reveal>
        <Reveal as="p" className="contact__copy" delay={120}>
          I'm always interested in hearing about new roles, collaborations, or interesting ideas.
          Drop me a line and I'll get back to you soon.
        </Reveal>

        <Reveal className="contact__actions" delay={180}>
          <a className="button button--teal" href={`mailto:${profile.email}`}>
            Say hello <span aria-hidden="true">↗</span>
          </a>
          <a className="contact__email" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
        </Reveal>

        <Reveal className="contact__socials" delay={220}>
          <a href={profile.github} target="_blank" rel="noreferrer">
            GitHub <span aria-hidden="true">↗</span>
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">
            LinkedIn <span aria-hidden="true">↗</span>
          </a>
          <a href={profile.resume} target="_blank" rel="noreferrer">
            Résumé <span aria-hidden="true">↗</span>
          </a>
        </Reveal>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <span>
          © {new Date().getFullYear()} {profile.name}. Built with care.
        </span>
        <a href="#home">Back to top ↑</a>
      </div>
    </footer>
  )
}

/* ---------------------------------- app ------------------------------------ */

export default function App() {
  const active = useActiveSection(sectionIds)
  const progress = useScrollProgress()

  return (
    <>
      <div className="scroll-progress" style={{ width: `${progress}%` }} aria-hidden="true" />
      <Navigation active={active} />
      <main>
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
