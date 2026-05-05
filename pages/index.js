import { useEffect, useMemo, useState } from 'react'
import { useRouter } from 'next/router'

export default function Home({ initialLocale }) {
  const router = useRouter()
  const locale = router.locale || initialLocale || 'en'
  const [dict, setDict] = useState(null)
  const [courses, setCourses] = useState([])
  const [instructors, setInstructors] = useState([])
  const [status, setStatus] = useState('')

  useEffect(() => {
    // Load translations for current locale
    fetch(`/locales/${locale}/common.json`)
      .then((r) => r.json())
      .then((data) => setDict(data))
      .catch(() => setDict(null))
  }, [locale])

  // Translate helper: shallow path like 'hero.title'
  const t = useMemo(() => {
    return function translate(path, fallback) {
      if (!dict) return fallback || path
      const parts = path.split('.')
      let cur = dict
      for (const p of parts) {
        if (cur && Object.prototype.hasOwnProperty.call(cur, p)) {
          cur = cur[p]
        } else {
          return fallback || path
        }
      }
      return typeof cur === 'string' ? cur : (fallback || path)
    }
  }, [dict])

  useEffect(() => {
    // Fetch backend data
    fetch('/api/courses')
      .then((r) => r.json())
      .then((data) => setCourses(data))
      .catch(() => setCourses([]))
    fetch('/api/instructors')
      .then((r) => r.json())
      .then((data) => setInstructors(data))
      .catch(() => setInstructors([]))
  }, [])

  const switchLocale = (loc) => {
    router.push(router.asPath, router.asPath, { locale: loc })
  }

  return (
    <div className="site-root">
      <header className="site-header" role="navigation" aria-label="Main navigation">
        <div className="container header-inner">
          <div className="logo" aria-label="Code+ Academy logo">Code+ Academy</div>
          <nav className="main-nav" aria-label="Site">
            <a href="#home">{t('nav.home', 'Home')}</a>
            <a href="#courses">{t('nav.courses', 'Courses')}</a>
            <a href="#instructors">{t('nav.instructors', 'Instructors')}</a>
            <a href="#pricing">{t('nav.pricing', 'Pricing')}</a>
            <a href="#contact">{t('nav.contact', 'Contact')}</a>
          </nav>
          <div className="lang-switch" aria-label="Switch language">
            <button onClick={() => switchLocale('en')} style={{marginRight:6}}>EN</button>
            <button onClick={() => switchLocale('es')} style={{marginRight:6}}>ES</button>
            <button onClick={() => switchLocale('fr')}>FR</button>
          </div>
        </div>
      </header>

      <main id="home">
        <section className="hero container" aria-label="Hero">
          <div className="hero-content">
            <h1>{t('hero.title', 'Code+ Academy')}</h1>
            <p className="subtitle">{t('hero.subtitle', 'Practical, project-based programming courses for North American learners.')}</p>
            <div className="cta-row">
              <a className="btn" href="#courses">{t('cta.explore', 'Explore Courses')}</a>
              <a className="btn outline" href="#pricing">{t('cta.pricing', 'See Pricing')}</a>
            </div>
          </div>
          <div className="hero-visual" aria-label="Illustration" role="img">
            {/* Simple SVG illustration */}
            <svg width="100%" height="100%" viewBox="0 0 600 400" role="img" aria-label="Code illustration">
              <defs>
                <linearGradient id="grad" x1="0" x2="1" y1="0" y2="1">
                  <stop stopColor="#4f46e5" offset="0"/>
                  <stop stopColor="#06b6d4" offset="1"/>
                </linearGradient>
              </defs>
              <rect width="600" height="400" fill="#0b1020" />
              <rect x="60" y="60" width="480" height="280" rx="16" fill="url(#grad)" opacity="0.25" />
              <path d="M120 140 L180 140 L240 180 L300 140 L360 180 L420 140" stroke="#93c5fd" strokeWidth="6" fill="none" />
              <rect x="110" y="260" width="380" height="20" fill="#93c5fd" opacity="0.6" />
            </svg>
          </div>
        </section>

        <section id="courses" className="container" aria-label="Courses">
          <h2>{t('courses.title', 'Courses')}</h2>
          <p className="lead">{t('courses.lead', 'Build in-demand skills with project-based curricula.')}</p>
          <div className="grid three">
            {courses.length > 0 ? (
              courses.map((c) => (
                <article className="card" key={c.id}>
                  <div className="card-icon">🎯</div>
                  <h3>{c.title}</h3>
                  <p>{c.description}</p>
                  <a className="card-btn" href="#">View details</a>
                </article>
              ))
            ) : (
              <>
                <article className="card">
                  <div className="card-icon">🐍</div>
                  <h3>{t('courses.intro', 'Intro to Python')}</h3>
                  <p>Learn Python fundamentals and build simple data-driven projects.</p>
                  <a className="card-btn" href="#">View details</a>
                </article>
                <article className="card">
                  <div className="card-icon">🟨</div>
                  <h3>{t('courses.js', 'JavaScript Essentials')}</h3>
                  <p>Master the core of web development with modern JS concepts.</p>
                  <a className="card-btn" href="#">View details</a>
                </article>
                <article className="card">
                  <div className="card-icon">🧭</div>
                  <h3>{t('courses.fullstack', 'Full-Stack Web Dev')}</h3>
                  <p>From frontend to backend, build a complete web app.</p>
                  <a className="card-btn" href="#">View details</a>
                </article>
              </>
            )}
          </div>
        </section>

        <section id="instructors" className="container" aria-label="Instructors">
          <h2>{t('instructors.title', 'Instructors')}</h2>
          <div className="grid three">
            {instructors.length > 0 ? (
              instructors.map((ins) => (
                <div className="instructor card small" key={ins.id}>
                  <div className="avatar" aria-label="Instructor avatar">{ins.initials}</div>
                  <div className="instructor-info">
                    <strong>{ins.name}</strong>
                    <span>{ins.title}</span>
                  </div>
                </div>
              ))
            ) : (
              <>
                <div className="instructor card small">
                  <div className="avatar">A</div>
                  <div className="instructor-info"><strong>Alex Carter</strong><span>Senior Software Engineer</span></div>
                </div>
                <div className="instructor card small">
                  <div className="avatar">M</div>
                  <div className="instructor-info"><strong>Maria Lopez</strong><span>Lead Frontend Developer</span></div>
                </div>
                <div className="instructor card small">
                  <div className="avatar">R</div>
                  <div className="instructor-info"><strong>Ravi Singh</strong><span>Data & Algorithms Expert</span></div>
                </div>
              </>
            )}
          </div>
        </section>

        <section id="pricing" className="container" aria-label="Pricing">
          <h2>{t('pricing.title', 'Pricing')}</h2>
          <p className="lead">{t('pricing.lead', 'Simple, transparent plans for individuals and teams.')}</p>
          <div className="grid three">
            <div className="price-card card">
              <h3>{t('pricing.starter', 'Starter')}</h3>
              <div className="price">{t('pricing.free', 'Free')}</div>
              <ul>
                <li> access to sample courses</li>
                <li> community support</li>
              </ul>
              <button className="btn" disabled>Choose</button>
            </div>
            <div className="price-card card highlight">
              <h3>{t('pricing.pro', 'Pro')}</h3>
              <div className="price">$19/mo</div>
              <ul>
                <li> full course access</li>
                <li> certificates</li>
                <li> project reviews</li>
              </ul>
              <a className="btn" href="#contact">Get started</a>
            </div>
            <div className="price-card card">
              <h3>{t('pricing.team', 'Team')}</h3>
              <div className="price">From $99/mo</div>
              <ul>
                <li> multi-user licenses</li>
                <li> admin controls</li>
              </ul>
              <a className="btn" href="#contact">Contact sales</a>
            </div>
          </div>
        </section>

        <section id="contact" className="container" aria-label="Contact">
          <h2>{t('contact.title', 'Contact')}</h2>
          <p className="lead">{t('contact.lead', 'Have questions? Reach out and we\'ll respond soon.')}</p>
          <form className="contact-form" onSubmit={(e) => { e.preventDefault(); setStatus('Message captured (demo).'); }}>
            <input type="text" name="name" placeholder={t('contact.name', 'Your name')} required />
            <input type="email" name="email" placeholder={t('contact.email', 'Email')} required />
            <textarea name="message" placeholder={t('contact.message', 'Your message')} rows="4" required></textarea>
            <button className="btn" type="submit">{t('contact.send', 'Send message')}</button>
            <p id="form-status" className="status" aria-live="polite">{status}</p>
          </form>
        </section>
      </main>

      <footer className="site-footer container" aria-label="Footer">
        <p>© 2026 Code+ Academy. All rights reserved.</p>
      </footer>
    </div>
  )
}
