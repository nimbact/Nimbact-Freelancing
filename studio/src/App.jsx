import { useState, useEffect, useRef } from 'react'

/* ============================================================
   CUSTOM HOOK — Intersection Observer
============================================================ */
function useScrollReveal() {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(e => {
          if (e.isIntersecting) e.target.classList.add('visible')
        })
      },
      { threshold: 0.06 }
    )
    el.querySelectorAll('.fade-up').forEach(n => observer.observe(n))
    return () => observer.disconnect()
  }, [])
  return ref
}

/* ============================================================
   ICONS
============================================================ */
const IconCode = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" /></svg>
const IconGlobe = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="12" r="10" /><line x1="2" y1="12" x2="22" y2="12" /><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" /></svg>
const IconStore = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="3" y="3" width="18" height="18" rx="2" ry="2" /><line x1="3" y1="9" x2="21" y2="9" /><line x1="9" y1="21" x2="9" y2="9" /></svg>
const IconCheck = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12" /></svg>
const IconPlus = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" style={{ width: '18px', height: '18px' }}><line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" /></svg>
const IconMinus = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" style={{ width: '18px', height: '18px' }}><line x1="5" y1="12" x2="19" y2="12" /></svg>
const IconSun = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"><circle cx="12" cy="12" r="4" /><path d="M12 2v2" /><path d="M12 20v2" /><path d="m4.93 4.93 1.41 1.41" /><path d="m17.66 17.66 1.41 1.41" /><path d="M2 12h2" /><path d="M20 12h2" /><path d="m6.34 17.66-1.41 1.41" /><path d="m19.07 4.93-1.41 1.41" /></svg>
const IconMoon = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"><path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5 7 7 0 1 0 20.5 14.5z" /></svg>

/* ============================================================
   NAVBAR
============================================================ */
function Navbar({ theme, onToggleTheme }) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('')

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20)

      // Track active section
      const sections = ['about', 'services', 'process', 'pricing', 'faq', 'contact']
      for (let id of [...sections].reverse()) {
        const el = document.getElementById(id)
        if (el && window.scrollY >= el.offsetTop - 120) {
          setActiveSection(id)
          break
        }
      }
    }
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = [
    { href: '#about', label: 'About' },
    { href: '#services', label: 'Services' },
    { href: '#process', label: 'Process' },
    { href: '#pricing', label: 'Packages' },
    { href: '#faq', label: 'FAQ' },
    { href: '#contact', label: 'Contact' },
  ]

  const go = (href) => {
    setMenuOpen(false)
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="navbar-inner">
          <a href="#" className="navbar-logo"
            onClick={e => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }) }}>
            nimbact.
          </a>
          <ul className="navbar-links">
            {links.map(l => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={e => { e.preventDefault(); go(l.href) }}
                  style={{ color: activeSection === l.href.slice(1) ? 'var(--text-primary)' : '' }}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <button
            className="theme-toggle"
            type="button"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
          >
            <span className="theme-toggle-icon" aria-hidden="true">
              {theme === 'dark' ? <IconSun /> : <IconMoon />}
            </span>
            <span className="theme-toggle-text">{theme === 'dark' ? 'Light' : 'Dark'}</span>
          </button>
          <button className="nav-hamburger" onClick={() => setMenuOpen(o => !o)} aria-label="Toggle menu">
            <span style={{ transform: menuOpen ? 'rotate(45deg) translate(2px, 2px)' : 'none' }} />
            <span style={{ opacity: menuOpen ? 0 : 1 }} />
            <span style={{ transform: menuOpen ? 'rotate(-45deg) translate(3px, -3px)' : 'none' }} />
          </button>
        </div>
      </nav>
      <div className={`mobile-menu ${menuOpen ? 'open' : ''}`}>
        {links.map(l => (
          <a key={l.href} href={l.href} onClick={e => { e.preventDefault(); go(l.href) }}>{l.label}</a>
        ))}
        <button className="theme-toggle mobile-theme-toggle" type="button" onClick={onToggleTheme}>
          <span className="theme-toggle-icon" aria-hidden="true">
            {theme === 'dark' ? <IconSun /> : <IconMoon />}
          </span>
          <span className="theme-toggle-text">{theme === 'dark' ? 'Light theme' : 'Dark theme'}</span>
        </button>
      </div>
    </>
  )
}

/* ============================================================
   HERO
============================================================ */
function Hero() {
  const ref = useScrollReveal()
  return (
    <section className="hero" ref={ref}>
      <div className="hero-animation" aria-hidden="true">
        <svg preserveAspectRatio="none">
          <path className="path-anim" d="M 0 500 C 300 200, 600 800, 1000 500" />
          <path className="path-anim-2" d="M 0 600 C 400 100, 500 900, 1000 400" />
          <path className="path-anim" d="M -100 400 C 300 700, 700 100, 1100 400" />
        </svg>
      </div>
      <div className="container">
        <div className="hero-content">
          <div className="availability-badge fade-up">
            <span className="availability-dot" aria-hidden="true" />
            {`Available for new projects in ${new Date().toLocaleString('default', { month: 'long' })}`}
          </div>
          <h1 className="hero-title fade-up delay-1">
            Websites and web apps{' '}
            <span>designed for business growth and professional authority.</span>
          </h1>
          <p className="hero-subtitle fade-up delay-2">
            A founder-led web studio. No project managers, no jargon — just direct communication and practical execution from first call to launch day.
          </p>
          <div className="hero-ctas fade-up delay-3">
            <a href="#contact" className="btn btn-primary"
              onClick={e => { e.preventDefault(); document.querySelector('#contact').scrollIntoView({ behavior: 'smooth' }) }}>
              Talk About Your Project
            </a>
            <a href="#portfolio" className="btn btn-ghost"
              onClick={e => { e.preventDefault(); document.querySelector('#portfolio').scrollIntoView({ behavior: 'smooth' }) }}>
              View Build Samples
            </a>
          </div>
          <p className="hero-proof fade-up delay-3">
            Replies within 24 hours &nbsp;·&nbsp; Built directly by Akshay &nbsp;·&nbsp; Full ownership included
          </p>
        </div>
      </div>
    </section>
  )
}

/* ============================================================
   ABOUT — FOUNDER
============================================================ */
function About() {
  const ref = useScrollReveal()

  const standards = [
    'Direct Access — No project managers. You talk to the engineer.',
    'Performance First — No heavy themes or bloat. Just speed.',
    'Full Ownership — You own your domain, hosting, and code.',
    'Fast Execution — Practical builds delivered without agency lag.',
  ]

  return (
    <section id="about" ref={ref} style={{ background: 'var(--bg-offset)', padding: '100px 0' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '70px', alignItems: 'center' }}>

          <div className="fade-up" style={{ position: 'relative' }}>
            <div style={{
              width: '100%',
              maxWidth: '180px',
              aspectRatio: '3/4',
              background: 'var(--bg-elevated)',
              borderRadius: '8px',
              border: '1px solid var(--border)',
              overflow: 'hidden',
              position: 'relative'
            }}>
              <img
                src="/founder.png"
                alt="Akshay - Principal at Nimbact"
                style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'grayscale(1) contrast(1.08)' }}
              />
              {/* Subtle gold overlay at bottom */}
              <div style={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                right: 0,
                height: '40%',
                background: 'linear-gradient(to top, rgba(200,184,122,0.08), transparent)',
                pointerEvents: 'none'
              }} />
            </div>
            <div style={{ display: 'flex', gap: '16px', marginTop: '18px' }}>
              <a
                href="https://www.instagram.com/nimbact/"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: 'var(--accent)', textDecoration: 'none', fontSize: '0.78rem', fontWeight: 500, letterSpacing: '0.05em', textTransform: 'uppercase' }}
              >
                Follow the journey ↗
              </a>
            </div>
          </div>

          <div className="fade-up delay-1">
            <span className="section-label">The Founder</span>
            <h2 style={{ fontSize: '2rem', marginBottom: '20px', lineHeight: 1.15 }}>
              High-performance sites. <br />Zero middle-men.
            </h2>
            <p style={{ marginBottom: '16px', fontSize: '1rem', lineHeight: 1.7 }}>
              I'm Akshay. I build digital systems for businesses that value speed and direct communication. When you hire Nimbact, you aren't paying for agency overhead — you're paying for an engineer's accountability.
            </p>
            <p style={{ marginBottom: '28px', fontSize: '0.9375rem', color: 'var(--text-secondary)', fontWeight: 300 }}>
              From initial discovery to launch day, I align every technical choice with your specific business goals. No jargon, just results.
            </p>

            <ul style={{ listStyle: 'none', padding: 0, marginBottom: '28px' }}>
              {standards.map((s, i) => (
                <li key={i} style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '12px',
                  marginBottom: '14px',
                  color: 'var(--text-secondary)',
                  fontSize: '0.9rem',
                  fontWeight: 300
                }}>
                  <span style={{ color: 'var(--accent)', marginTop: '2px', flexShrink: 0, width: '14px', height: '14px' }}>
                    <IconCheck />
                  </span>
                  {s}
                </li>
              ))}
            </ul>

            <div style={{
              fontSize: '0.78rem',
              color: 'var(--text-muted)',
              paddingTop: '18px',
              borderTop: '1px solid var(--border)',
              letterSpacing: '0.06em',
              textTransform: 'uppercase'
            }}>
              Available IST hours · En / Ml / Hi
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}

/* ============================================================
   PORTFOLIO
============================================================ */
function Portfolio() {
  const ref = useScrollReveal()

  const projects = [
    {
      title: 'Sunrise Dental Clinic',
      description: 'A high-authority medical landing page optimized for instant load speeds. Features glassmorphic trust architecture, direct WhatsApp booking, and ISO-certified credibility markers.',
      tags: ['Healthcare', 'WhatsApp Lead Gen', 'Performance UI'],
      image: '/dental.png',
      link: 'https://sunrise-dental-two.vercel.app/'
    },
    {
      title: 'The Orivon: Luxury Retail Engine',
      description: 'A premium minimalist Shopify system designed for high-end lifestyle essentials. Focuses on exclusive pre-launch lead generation and a sophisticated brand aesthetic.',
      tags: ['Shopify', 'Minimalist UI', 'Premium Brand Architecture'],
      image: '/orivon.png',
      link: 'https://theorivon.com/'
    },
    {
      title: 'Iron Forge Gym',
      description: 'A high-energy industrial fitness platform with fluid Bebas Neue typography and membership logic. Built for mobile discovery with automated 1-day pass conversion.',
      tags: ['Fitness', 'Membership Systems', 'Industrial Aesthetic'],
      image: '/gym.png',
      link: 'https://ironforge-gym-delta.vercel.app/'
    }
  ]

  return (
    <section id="portfolio" ref={ref}>
      <div className="container">
        <div className="section-header fade-up">
          <span className="section-label">Build Samples</span>
          <h2>Sample websites built to show execution quality.</h2>
          <p>These are concept builds, not client case studies. They show the design standard, speed, and lead-generation structure I can bring to real local businesses. Client work and testimonials will be added here as they go live.</p>
        </div>

        <div className="work-grid fade-up delay-1">
          {projects.map((p, i) => (
            <div key={i} className="work-item">
              <div className={`work-image ${!p.image ? 'is-development' : ''}`}>
                {p.image ? (
                  <img src={p.image} alt={`${p.title} — ${p.tags.join(', ')}`} loading="lazy" />
                ) : (
                  <div className="development-placeholder">
                    <span>Architectural Preview</span>
                    <small>Under Development</small>
                  </div>
                )}
              </div>
              <div className="work-info">
                <div className="work-tags">
                  {p.tags.map(t => <span key={t} className="work-tag">{t}</span>)}
                </div>
                <h3 style={{ marginTop: '14px' }}>{p.title}</h3>
                <p>{p.description}</p>
                {p.link && (
                  <a
                    href={p.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      marginTop: '14px',
                      fontSize: '0.78rem',
                      fontWeight: 500,
                      letterSpacing: '0.08em',
                      textTransform: 'uppercase',
                      color: 'var(--accent)',
                      textDecoration: 'none',
                    }}
                  >
                    View Live ↗
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>

        <div style={{
          marginTop: '48px',
          background: 'var(--bg-card)',
          border: '1px solid var(--border)',
          padding: '48px',
          textAlign: 'center',
          borderRadius: 'var(--radius)',
          position: 'relative',
          overflow: 'hidden'
        }} className="fade-up delay-2">
          <div style={{
            position: 'absolute',
            inset: 0,
            background: 'radial-gradient(ellipse at center, var(--accent-glow), transparent 65%)',
            pointerEvents: 'none'
          }} />
          <h3 style={{ marginBottom: '12px', fontStyle: 'italic', position: 'relative' }}>First local client builds are now open.</h3>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '28px', maxWidth: '560px', margin: '0 auto 28px', position: 'relative', fontWeight: 300 }}>
            If you run a real business in Kerala and need a clean, fast website, I am taking on a limited number of special early-client projects in exchange for honest feedback and permission to show the finished work.
          </p>
          <a href="#contact" className="btn btn-primary" style={{ position: 'relative' }}
            onClick={e => { e.preventDefault(); document.querySelector('#contact').scrollIntoView({ behavior: 'smooth' }) }}>
            Ask About Early-Client Rate
          </a>
        </div>
      </div>
    </section>
  )
}

/* ============================================================
   SERVICES
============================================================ */
function Services() {
  const ref = useScrollReveal()

  const services = [
    {
      icon: <IconGlobe />,
      title: 'Performance Websites',
      desc: 'Clean, fast websites for clinics, gyms, and service brands. Engineered for performance to ensure you never lose a mobile customer to slow loading.',
      list: ['WhatsApp lead integration', 'Multi-device speed optimization', 'Local SEO & Google Maps', 'Mobile-first conversion design'],
    },
    {
      icon: <IconStore />,
      title: 'Reliable E-commerce',
      desc: 'Secure online stores that focus on the customer journey, from product discovery to checkout. Designed for ease of use and long-term search visibility.',
      list: ['Scalable platform setup', 'Secure payment integration', 'Search-engine ready architecture', 'Performance auditing'],
    },
    {
      icon: <IconCode />,
      title: 'Business Infrastructure',
      desc: 'Custom workflows and tools designed to automate your business operations. I build systems that work for you, so you can focus on your craft.',
      list: ['Operational dashboards', 'Automated intake systems', 'Admin portal architecture', 'Data security & portability'],
    }
  ]

  return (
    <section id="services" ref={ref}>
      <div className="container">
        <div className="section-header fade-up">
          <span className="section-label">Services</span>
          <h2>Practical solutions for your business.</h2>
          <p>Whether you need a quick online presence or a complex custom system, I pick the most practical technology to get you results on time and on budget.</p>
        </div>
        <div className="services-grid fade-up delay-1">
          {services.map((s, i) => (
            <div key={i} className="service-card">
              <div className="service-icon">{s.icon}</div>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
              <ul className="service-list">
                {s.list.map((item, idx) => <li key={idx}>{item}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ============================================================
   PROCESS
============================================================ */
function Process() {
  const ref = useScrollReveal()

  const steps = [
    { num: '01', title: 'Discovery Call', desc: `We talk through your business, your goals, and what you actually need. I'll provide a written Project Proposal if I can help.` },
    { num: '02', title: 'Scope & Architecture', desc: 'Secure the roadmap with a signed Service Agreement. I pick the most stable and performant engine for your specific business goal.' },
    { num: '03', title: 'Development', desc: 'Fast, efficient building with regular updates directly from me. Fewer handoffs means fewer delays and zero miscommunications.' },
    { num: '04', title: 'Secure Handoff', desc: 'Final testing and a secure credential transfer. You receive full ownership of all hosting, domain, and source code assets.' },
  ]

  return (
    <section id="process" ref={ref} style={{ background: 'var(--bg-offset)' }}>
      <div className="container">
        <div className="section-header fade-up">
          <span className="section-label">Process</span>
          <h2>How you and I work together.</h2>
          <p>A simple, transparent process from the first hello to launch day — no jargon, no chasing for updates.</p>
        </div>
        <div className="process-grid fade-up delay-1">
          {steps.map((s, i) => (
            <div key={i} className="process-step">
              <span className="process-number">{s.num}</span>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ============================================================
   PRICING
============================================================ */
function Packages() {
  const ref = useScrollReveal()

  const packages = [
    {
      name: 'Starter Website',
      price: 'Quoted after scope',
      desc: 'For local brands needing a fast, professional online presence built to generate inquiries and build trust.',
      features: ['Lead-focused 3–5 pages', 'WhatsApp Chat Integration', 'Google Business & Maps Setup', 'Optimized for 4G & Mobile Speed', 'Live in 5–7 business days'],
      popular: false,
      tag: 'Special early-client rate'
    },
    {
      name: 'Growth Website',
      price: 'Quoted after scope',
      desc: 'For established firms that want high-volume leads, stronger branding, and measurable business growth.',
      features: ['Professional custom layouts', 'Instant Lead Alerts (Email/WA)', 'Google Search & Analytics Setup', 'Performance & Growth Monitoring'],
      popular: true,
      tag: 'Most requested'
    },
    {
      name: 'Ecommerce Store',
      price: 'Quoted after scope',
      desc: 'High-performance online stores optimized for mobile sales, product discovery, and secure checkouts.',
      features: ['Catalog Setup (Up to 10 items)', 'Secure Payment Integration', 'Order & Inventory Management', 'Optimized Shopping Experience'],
      popular: false,
      tag: 'Special early-client rate'
    },
    {
      name: 'Custom System / MVP',
      price: 'Quoted after scope',
      desc: 'For founders needing a scalable software MVP, or businesses requiring digital systems to automate operations.',
      features: ['Full MERN stack build', 'Custom Admin & Staff Portals', 'Automated Business Workflows', 'External API & Tool Integration'],
      popular: false,
      tag: 'Scoped proposal'
    },
  ]

  const promise = [
    'Domain registered in your name — I guide the setup step by step',
    'Hosting account under your email — you stay in full control',
    'Source code handed over to you on launch day',
    'I manage the technical work; you own everything from day one',
  ]

  return (
    <section id="pricing" ref={ref}>
      <div className="container">
        <div className="section-header fade-up">
          <span className="section-label">Packages</span>
          <h2>Flexible project options.</h2>
          <p>No hidden fees. Scope is discussed first, then agreed in writing before any work begins. Final quote depends on pages, content help, and integrations required.</p>
        </div>

        <div className="packages-grid fade-up delay-1">
          {packages.map((pkg, i) => (
            <div
              key={i}
              className="package-card"
              style={pkg.popular ? { borderColor: 'var(--accent)', background: 'var(--bg-elevated)' } : {}}
            >
              {pkg.tag && <div className="package-tag">{pkg.tag}</div>}
              <h3 className="package-name">{pkg.name}</h3>
              <div className="package-price">
                {pkg.price}
              </div>
              <p className="package-desc">{pkg.desc}</p>
              <ul className="package-features">
                {pkg.features.map((f, idx) => <li key={idx}>{f}</li>)}
              </ul>
              <a
                href="#contact"
                className="btn package-btn"
                style={pkg.popular
                  ? { background: 'var(--accent)', color: 'var(--bg)', borderColor: 'var(--accent)', fontWeight: 600 }
                  : { background: 'transparent', color: 'var(--text-primary)', borderColor: 'var(--border-accent)' }
                }
                onClick={e => { e.preventDefault(); document.querySelector('#contact').scrollIntoView({ behavior: 'smooth' }) }}
              >
                Inquire
              </a>
            </div>
          ))}
        </div>

        <div className="maintenance-banner fade-up delay-2">
          <div>
            <h3 style={{ marginBottom: '8px', fontSize: '1.1rem' }}>Support & Maintenance</h3>
            <p style={{ fontWeight: 300 }}>
              Available after launch. Hosting managed, security backed up, minor edits handled. You focus on your business — I keep the site running.
            </p>
          </div>
          <a href="#contact" className="btn btn-ghost"
            onClick={e => { e.preventDefault(); document.querySelector('#contact').scrollIntoView({ behavior: 'smooth' }) }}>
            Discuss Support
          </a>
        </div>

        <div className="promise-box fade-up delay-3">
          <h3 style={{ marginBottom: '24px', fontWeight: 400, fontStyle: 'italic', fontSize: '1.15rem' }}>
            Transparency &amp; Control Commitment
          </h3>
          <div className="promise-grid">
            {promise.map((p, i) => (
              <div key={i} className="promise-item">
                <span style={{ color: 'var(--accent)', flexShrink: 0 }}><IconCheck /></span>
                <span>{p}</span>
              </div>
            ))}
          </div>
        </div>

        <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', textAlign: 'center', marginTop: '24px', letterSpacing: '0.02em' }}>
          Special early-client pricing is available for a limited number of real local businesses willing to share a testimonial and allow the finished website to be shown publicly.
        </p>
        <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', textAlign: 'center', marginTop: '8px', letterSpacing: '0.02em' }}>
          Domain & hosting fees are billed separately in your name unless included in a custom package. I help you find the most cost-effective option and handle the full setup.
        </p>
      </div>
    </section>
  )
}

/* ============================================================
   FAQ
============================================================ */
function FAQ() {
  const ref = useScrollReveal()
  const [open, setOpen] = useState(null)

  const items = [
    {
      q: 'Will I own everything, or am I locked in?',
      a: 'You own everything — always. Your domain, hosting, and source code are registered in your name/email. I set it all up and hand over full access at launch. No "hostage" situations, ever.',
    },
    {
      q: 'Why not just hire the cheapest freelancer?',
      a: 'Cheap sites are built to look okay; professional sites are built for growth. A slow, unoptimized site can be a technical debt. I build high-performance assets designed with your business goals in mind. My focus is on creating a tool where even a small increase in customer engagement can help cover your technical setup costs.',
    },
    {
      q: 'Wix and Squarespace are free — why pay for a developer?',
      a: 'Proprietary builders have "Performance Ceilings." Critically, you cannot export a Wix site—if you outgrow them, you lose your work. I build on open engines with 100% data portability, ensuring you own your asset forever.',
    },
    {
      q: 'Are there hidden costs after I pay you?',
      a: 'I am 100% transparent. Beyond my fee, you pay for your Domain and Hosting. I\'ll warn you upfront about "Renewal Shock"—introductory hosting rates often jump 300% (e.g., from $2.99 to $12.99) after year one. I help you plan so there are zero surprises.',
    },
    {
      q: 'Will my site work on slow 4G internet?',
      a: "Yes. In congested mobile areas, network speeds often drop significantly. I use Next-Gen compression (WebP/AVIF) to keep sites under 500KB, ensuring they load in <3s even on a weak signal in the middle of a crowd. Slow sites lose 50% of traffic; mine don't.",
    },
    {
      q: 'How long until I see a return on my investment?',
      a: 'Websites take time to rank organically, but we focus on "WhatsApp-First" strategies to ensure that once a visitor finds you, they have the easiest possible path to starting a conversation. Our goal is to reduce technical friction, so you can focus on converting the leads that arrive.',
    },
    {
      q: 'What happens if I need a small change later?',
      a: 'If you are on WordPress/Shopify, I\'ll teach you how to do it yourself. If you need me, I offer monthly maintenance retainers or simple hourly fixes. I won\'t disappear after the site goes live.',
    },
  ]

  return (
    <section id="faq" ref={ref} style={{ background: 'var(--bg-offset)' }}>
      <div className="container">
        <div className="faq-grid">
          <div className="faq-intro fade-up">
            <span className="section-label">Common Questions</span>
            <h2>Honest answers for business owners.</h2>
            <p className="faq-subtext">No jargon. No hidden clauses. Just the information you need to make a solid business decision.</p>
            <div className="faq-cta">
              <p>Still have a specific question?</p>
              <a href="#contact" className="text-link"
                onClick={e => { e.preventDefault(); document.querySelector('#contact').scrollIntoView({ behavior: 'smooth' }) }}>
                Ask me directly ↗
              </a>
            </div>
          </div>

          <div className="faq-list fade-up delay-1">
            {items.map((item, i) => (
              <div key={i} className={`faq-item ${open === i ? 'open' : ''}`}>
                <button className="faq-question" onClick={() => setOpen(open === i ? null : i)}>
                  <span>{item.q}</span>
                  <span className="faq-icon">{open === i ? <IconMinus /> : <IconPlus />}</span>
                </button>
                <div className={`faq-collapse ${open === i ? 'is-open' : ''}`}>
                  <div className="faq-answer">
                    <p>{item.a}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ============================================================
   CONTACT
============================================================ */
function Contact() {
  const ref = useScrollReveal()
  const [submitted, setSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    setErrorMsg('')

    
    const formData = new FormData(e.target)
    formData.append("access_key", "42a76aab-b691-47f5-af78-83c291116aed")

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      })
      const data = await response.json()
      if (data.success) {
        setSubmitted(true)
      } else {
        setErrorMsg('Something went wrong. Please try emailing me directly.')
      }
    } catch {
      setErrorMsg('Network error. Please try emailing me directly.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section id="contact" ref={ref}>
      <div className="container">
        <div className="contact-layout">

          <div className="contact-left fade-up">
            <span className="section-label">Ready to start?</span>
            <div className="contact-info">
              <h2 style={{ marginBottom: '20px' }}>Let's discuss how I can help.</h2>
              <p>Send me a quick message about your business or idea. I'll reply with honest advice on whether I can help and what the next practical steps would be.</p>
              <p style={{ marginTop: '10px', fontSize: '0.8rem', color: 'var(--text-muted)', letterSpacing: '0.04em' }}>
                Replies within 24 hours on business days.
              </p>
            </div>
            <div className="contact-methods">
              <a href="mailto:nimbact@gmail.com" className="contact-method">
                <span>Direct Email</span>
                <strong>nimbact@gmail.com</strong>
              </a>
              {/* <a href="https://wa.me/919074592275" target="_blank" rel="noopener noreferrer" className="contact-method">
                <span>WhatsApp only</span>
                <strong>+91 90745 92275</strong>
              </a> */}
              <a href="https://calendly.com/nimbact/15-minute-discovery-call" target="_blank" rel="noopener noreferrer"
                className="contact-method"
                style={{ borderColor: 'rgba(200, 184, 122, 0.2)', background: 'var(--accent-glow)' }}>
                <span>Schedule a Meeting</span>
                <strong>Book a 15-min call ↗</strong>
              </a>
            </div>
          </div>

          <div className="contact-right fade-up delay-1">
            {submitted ? (
              <div className="form-success-msg">
                <div style={{
                  width: '44px',
                  height: '44px',
                  background: 'var(--accent-dim)',
                  border: '1px solid rgba(200,184,122,0.3)',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 20px',
                  color: 'var(--accent)'
                }}>
                  <IconCheck />
                </div>
                <h3>Message Received</h3>
                <p style={{ marginTop: '10px' }}>Thank you. I will review your requirements and get back to you within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label htmlFor="name">Your name</label>
                  <input type="text" id="name" name="name" required className="form-control" placeholder="Ravi Kumar" />
                </div>
                <div className="form-group">
                  <label htmlFor="contact">Email or WhatsApp number</label>
                  <input type="text" id="contact" name="contact" required className="form-control" placeholder="Where can I reach you?" />
                </div>
                <div className="form-group">
                  <label htmlFor="interest">What do you need?</label>
                  <select id="interest" name="interest" className="form-control">
                    <option value="Business Website">Business Website</option>
                    <option value="Ecommerce Store">Ecommerce Store</option>
                    <option value="Custom Web App / MVP">Custom Web App / MVP</option>
                    <option value="Maintenance / Fixes">Maintenance / Fixes</option>
                    <option value="Not sure yet">Not sure yet</option>
                  </select>
                </div>
                <div className="form-group">
                  <label htmlFor="message">Tell me about your business or idea</label>
                  <textarea id="message" name="message" required className="form-control"
                    placeholder="Tell me what you need help with — a new website, a store, a custom system, or just an idea you want to explore..." />
                </div>
                {errorMsg && (
                  <p style={{ color: '#ef4444', marginBottom: '16px', fontSize: '0.875rem', fontWeight: 300 }}>{errorMsg}</p>
                )}
                <button type="submit" className="btn btn-primary form-submit" disabled={isSubmitting}>
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            )}
          </div>

        </div>
      </div>
    </section>
  )
}

/* ============================================================
   FOOTER
============================================================ */
function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-logo">nimbact.</div>
          <div className="footer-links">
            <a href="#portfolio">Work</a>
            <a href="#services">Services</a>
            <a href="#about">About</a>
            <a href="#pricing">Packages</a>
            <a href="#contact">Contact</a>
            <a href="https://www.instagram.com/nimbact/" target="_blank" rel="noopener noreferrer">Instagram</a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>&copy; {year} Akshay | Nimbact. All rights reserved.</span>
          <span>Kerala, India.</span>
        </div>
      </div>
    </footer>
  )
}

/* ============================================================
   SPLASH SCREEN
============================================================ */
function SplashScreen({ onComplete }) {
  const [phase, setPhase] = useState(0)
  const [mounted, setMounted] = useState(true)

  useEffect(() => {
    const t1 = setTimeout(() => setPhase(1), 300)
    const t2 = setTimeout(() => setPhase(2), 1400)
    const t3 = setTimeout(() => setPhase(3), 2400)
    const t4 = setTimeout(() => {
      setMounted(false)
      onComplete()
    }, 3300)
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); clearTimeout(t4) }
  }, [onComplete])

  if (!mounted) return null

  return (
    <div className={`splash-screen ${phase === 3 ? 'slide-up' : ''}`}>
      <div className="splash-content">
        {phase < 2 ? (
          <span className={`splash-text ${phase === 1 ? 'visible' : ''}`}>hello.</span>
        ) : (
          <span className="splash-text visible fade-in-fast">nimbact.</span>
        )}
      </div>
      <div className="splash-progress-container">
        <div className={`splash-progress-bar ${phase >= 1 ? 'loading' : ''}`} />
      </div>
    </div>
  )
}

/* ============================================================
   APP
============================================================ */
export default function App() {
  const [showSplash, setShowSplash] = useState(true)
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('nimbact-theme')
    if (saved === 'light' || saved === 'dark') return saved
    return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'
  })

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('nimbact-theme', theme)
  }, [theme])

  const toggleTheme = () => setTheme(current => current === 'dark' ? 'light' : 'dark')

  return (
    <>
      {showSplash && <SplashScreen onComplete={() => setShowSplash(false)} />}
      <Navbar theme={theme} onToggleTheme={toggleTheme} />
      <main>
        <Hero />
        <Portfolio />
        <Services />
        <About />
        <Process />
        <Packages />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
