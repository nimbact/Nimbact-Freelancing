import { useState, useEffect, useRef } from 'react'

/* Set this to turn the WhatsApp contact card on, e.g. '919XXXXXXXXX' (country code + number, no + or spaces).
   Left empty on purpose: the card stays hidden until you decide to publish your number. */
const WHATSAPP_NUMBER = '919074592275'

/* "Who's behind Nimbact" section (photo, name, short bio).
   Controlled by an environment variable so you can switch it on without touching code:
   set VITE_SHOW_FOUNDER=true (locally in .env.local, or in Vercel > Settings > Environment Variables),
   then redeploy. Anything else keeps the whole section, and its menu links, hidden. */
const SHOW_FOUNDER = import.meta.env.VITE_SHOW_FOUNDER === 'true'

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
      const sections = ['services', 'process', ...(SHOW_FOUNDER ? ['about'] : []), 'pricing', 'faq', 'contact']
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
    { href: '#services', label: 'Services' },
    { href: '#process', label: 'Process' },
    ...(SHOW_FOUNDER ? [{ href: '#about', label: 'About' }] : []),
    { href: '#pricing', label: 'Pricing' },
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
            <span style={{ transform: menuOpen ? 'translateY(8px) rotate(45deg)' : 'none' }} />
            <span style={{ opacity: menuOpen ? 0 : 1 }} />
            <span style={{ transform: menuOpen ? 'translateY(-8px) rotate(-45deg)' : 'none' }} />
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
        <div className="sun" />
        <div className="sticker s1">Mobile-first</div>
        <div className="sticker s2">You own it all</div>
        <div className="sticker s3">Let's build</div>
      </div>
      <div className="container">
        <div className="hero-content">
          <div className="availability-badge fade-up">
            <span className="availability-dot" aria-hidden="true" />
            {`Limited availability for new projects in ${new Date().toLocaleString('default', { month: 'long' })}`}
          </div>
          <h1 className="hero-title fade-up delay-1">
            Websites that make your business{' '}
            <span>look as good as it is.</span>
          </h1>
          <p className="hero-subtitle fade-up delay-2">
            I'm Akshay. I design and build your website, put it live, and hand over everything in your name. You deal with me directly, from the first call to launch day.
          </p>
          <div className="hero-ctas fade-up delay-3">
            <a href="#contact" className="btn btn-primary"
              onClick={e => { e.preventDefault(); document.querySelector('#contact').scrollIntoView({ behavior: 'smooth' }) }}>
              Talk About Your Project
            </a>
            <a href="#portfolio" className="btn btn-ghost"
              onClick={e => { e.preventDefault(); document.querySelector('#portfolio').scrollIntoView({ behavior: 'smooth' }) }}>
              View Demo Builds
            </a>
          </div>
          <p className="hero-proof fade-up delay-3">
            Replies within 1 business day &nbsp;·&nbsp; You work with the developer &nbsp;·&nbsp; Full ownership included
          </p>
        </div>
      </div>
    </section>
  )
}


/* ============================================================
   MARQUEE + KASAVU STRIP
============================================================ */
function Marquee() {
  const items = ['Fast websites', 'WhatsApp-ready', 'Mobile-first', 'Founder-led', 'You own everything', 'Local SEO']
  const group = items.map(t => <span key={t}>{t}</span>)
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        <div className="marquee-group">{group}</div>
        <div className="marquee-group">{group}</div>
      </div>
    </div>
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
      description: 'A demo website for a dental clinic. It loads quickly on a phone, lists the services clearly, and has a WhatsApp button for booking.',
      tags: ['Healthcare', 'WhatsApp button', 'Mobile-first'],
      image: '/dental.png',
      link: 'https://sunrise-dental-two.vercel.app/'
    },
    {
      title: 'The Orivon',
      description: 'A demo online store for premium everyday products, with a clean, minimal look and a sign-up page for the launch.',
      tags: ['Online store', 'Minimal design', 'Launch page'],
      image: '/orivon.png',
      link: null
    },
    {
      title: 'Iron Forge Gym',
      description: 'A demo website for a gym, with a bold, high-energy look, membership plans and a 1-day pass offer. Made to work well on phones.',
      tags: ['Fitness', 'Membership plans', 'Bold design'],
      image: '/gym.png',
      link: 'https://ironforge-gym-delta.vercel.app/'
    }
  ]

  return (
    <section id="portfolio" ref={ref}>
      <div className="container">
        <div className="section-header fade-up">
          <span className="section-label">Demo Builds</span>
          <h2>Demo websites built to show my work.</h2>
          <p>These are demo sites I built myself, not client projects. They show the design, speed and clear layout I can bring to real local businesses. Client work and testimonials will be added here as they go live.</p>
        </div>

        <div className="work-grid fade-up delay-1">
          {projects.map((p, i) => (
            <div key={i} className="work-item">
              <div className={`work-image ${!p.image ? 'is-development' : ''}`}>
                {p.image ? (
                  <img src={p.image} alt={`${p.title} (demo site) — ${p.tags.join(', ')}`} loading="lazy" />
                ) : (
                  <div className="development-placeholder">
                    <span>Architectural Preview</span>
                    <small>Under Development</small>
                  </div>
                )}
              </div>
              <div className="work-info">
                <div className="work-tags">
                  <span className="work-tag">Demo site</span>
                  {p.tags.map(t => <span key={t} className="work-tag">{t}</span>)}
                </div>
                <h3>{p.title}</h3>
                <p>{p.description}</p>
                {p.link && (
                  <a
                    href={p.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="work-link"
                  >
                    View Demo ↗
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="early-box fade-up delay-2">
          {/* TODO(Akshay): add one real sentence in your own words about why you started Nimbact. */}
          <h3>Looking for my first few clients.</h3>
          <p>
            If you run a real business and need a clean, fast website, I'm taking on a few early clients at a lower price. In return, I ask for honest feedback and permission to show the finished website.
          </p>
          <a href="#contact" className="btn btn-primary"
            onClick={e => { e.preventDefault(); document.querySelector('#contact').scrollIntoView({ behavior: 'smooth' }) }}>
            Ask about the early-client price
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
      title: 'Business website',
      forWho: 'Clinics, gyms, salons, shops and local services',
      desc: 'A website that shows people what you do and makes it easy to reach you.',
      list: ['Your services, prices and photos', 'Call and WhatsApp buttons', 'Opening hours and Google Maps', 'Works well on phones'],
      levels: [
        { name: 'Starter', text: 'A simple site of 3–5 pages: who you are, what you offer and how to contact you. Live in about 1–2 weeks.' },
        { name: 'Growth', text: 'Everything in Starter, plus custom page designs, enquiry alerts by email or WhatsApp, and Google Search and Analytics setup.' },
      ],
    },
    {
      icon: <IconStore />,
      title: 'Online store',
      forWho: 'Anyone who wants to sell products online',
      desc: 'A simple shop where customers can browse your products and pay.',
      list: ['Product pages with photos (up to 10 products to start)', 'Online payments', 'Order notifications and stock tracking', 'Easy way to update your products'],
    },
    {
      icon: <IconCode />,
      title: 'Custom tool',
      forWho: 'When a normal website is not enough',
      desc: 'If you do something by hand every day, like taking bookings or tracking orders, we can check whether a simple tool could do it for you.',
      list: ['Booking or enquiry system', 'Simple dashboard', 'Admin page for you and your team', 'Automating repeated manual work', 'Your data stays yours'],
    }
  ]

  const included = [
    'Domain and hosting set up in your name',
    'Looks good and works on phones',
    'Secure connection (the padlock in the browser)',
    'Call, WhatsApp or email buttons',
    'Your site submitted to Google search',
    'Files and login details handed over to you',
  ]

  return (
    <section id="services" ref={ref}>
      <div className="container">
        <div className="section-header fade-up">
          <span className="section-label">Services</span>
          <h2>What you get.</h2>
          <p>Most businesses start with a simple website. If you need more later, I can add it.</p>
        </div>
        <div className="services-grid fade-up delay-1">
          {services.map((s, i) => (
            <div key={i} className="service-card">
              <div className="service-icon">{s.icon}</div>
              <h3>{s.title}</h3>
              <p className="service-for"><strong>Good for:</strong> {s.forWho}</p>
              <p>{s.desc}</p>
              <ul className="service-list">
                {s.list.map((item, idx) => <li key={idx}>{item}</li>)}
              </ul>
              {s.levels && (
                <div className="service-levels">
                  {s.levels.map((l, idx) => (
                    <p key={idx}><strong>{l.name}:</strong> {l.text}</p>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="promise-box included-box fade-up delay-2">
          <h3>Included with every website</h3>
          <div className="promise-grid">
            {included.map((p, i) => (
              <div key={i} className="promise-item">
                <span className="promise-check" aria-hidden="true"><IconCheck /></span>
                <span>{p}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="maintenance-banner services-cta fade-up delay-3">
          <div>
            <h3>Not sure which one you need?</h3>
            <p>Tell me about your business and I will suggest the simplest option that does the job.</p>
          </div>
          <a href="#contact" className="btn btn-primary"
            onClick={e => { e.preventDefault(); document.querySelector('#contact').scrollIntoView({ behavior: 'smooth' }) }}>
            Tell me about your business
          </a>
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
    { num: '01', title: 'First call', desc: 'We talk about your business and what you need. If I can help, I send a short written plan with the price.' },
    { num: '02', title: 'Agree the plan', desc: 'We agree what is included, the price and the timeline in writing, before I start any work.' },
    { num: '03', title: 'I build it', desc: 'I build the site and send you updates as I go, so you can see progress and ask for changes early.' },
    { num: '04', title: 'Launch and handover', desc: 'I test everything, put it live, and hand over your domain, hosting and website files in your name.' },
  ]

  return (
    <section id="process" ref={ref}>
      <div className="container">
        <div className="section-header fade-up">
          <span className="section-label">Process</span>
          <h2>How you and I work together.</h2>
          <p>A simple, transparent process from the first hello to launch day. No jargon, and no chasing me for updates.</p>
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
   ABOUT
============================================================ */
function About() {
  const ref = useScrollReveal()
  if (!SHOW_FOUNDER) return null
  return (
    <section id="about" ref={ref}>
      <div className="container">
        <div className="about-grid">
          <div className="about-photo fade-up">
            <img src="/founder.png" alt="Akshay, founder of Nimbact" loading="lazy" />
            <span className="about-photo-tag">Akshay · Kerala, India</span>
          </div>
          <div className="about-text fade-up delay-1">
            <span className="section-label">Who&apos;s behind Nimbact</span>
            {/* TODO(Akshay): rewrite these two paragraphs in your own words. Add one real detail, like where you grew up or what you like building. */}
            <h2>Hi, I&apos;m Akshay.</h2>
            <p>
              I&apos;m a software developer based in Kerala. I build websites for local businesses alongside my other work, so I take on a small number of projects at a time and give each one proper attention.
            </p>
            <p>
              You deal with me directly. No sales team, no hand-offs. And everything I build is handed over in your name (domain, hosting and code), so you are never stuck depending on me.
            </p>
            <ul className="about-points">
              <li>Direct line to the founder</li>
              <li>Small number of projects at a time</li>
              <li>You own everything</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ============================================================
   PRICING
============================================================ */
function Pricing() {
  const ref = useScrollReveal()

  const pricingNotes = [
    'The price depends on how many pages you need, what features you want, and how much content (text and photos) you already have',
    'You get one clear quote in writing before I start. It only changes if you ask for extra work, and I tell you the cost first',
    'Domain and hosting are yearly costs you pay directly to the provider. I tell you the real price first',
    'Support after launch is optional: a small monthly plan or one-off fixes',
  ]

  const promise = [
    'Your domain is registered in your name, and I guide you through the setup',
    'Your hosting account uses your email, so you stay in full control',
    'Source code handed over to you on launch day',
    'I handle the technical work, and you own everything from day one',
  ]

  const goContact = e => { e.preventDefault(); document.querySelector('#contact').scrollIntoView({ behavior: 'smooth' }) }

  return (
    <section id="pricing" ref={ref}>
      <div className="container">
        <div className="section-header fade-up">
          <span className="section-label">Pricing</span>
          <h2>Clear quotes, in writing.</h2>
          <p>Every project is quoted on its own, because every business needs something different. You get the price in writing before I start.</p>
        </div>

        <div className="promise-box pricing-box fade-up delay-1">
          <h3>How pricing works</h3>
          <div className="promise-grid">
            {pricingNotes.map((p, i) => (
              <div key={i} className="promise-item">
                <span className="promise-check" aria-hidden="true"><IconCheck /></span>
                <span>{p}</span>
              </div>
            ))}
          </div>
          <p className="pricing-early">
            <strong>Early-client rate:</strong> for my first few projects I offer a lower price to businesses that are happy to give a short testimonial and let me show the finished site.
          </p>
          <a href="#contact" className="btn btn-primary pricing-btn" onClick={goContact}>Ask for a quote</a>
        </div>

        <div className="maintenance-banner fade-up delay-2">
          <div>
            <h3>Support & Maintenance</h3>
            <p>
              After launch, I can look after the site for a monthly fee: small edits, updates and fixes. You focus on your business.
            </p>
          </div>
          <a href="#contact" className="btn btn-ghost" onClick={goContact}>
            Discuss Support
          </a>
        </div>

        <div className="promise-box fade-up delay-3">
          <h3>What you always own</h3>
          <div className="promise-grid">
            {promise.map((p, i) => (
              <div key={i} className="promise-item">
                <span className="promise-check" aria-hidden="true"><IconCheck /></span>
                <span>{p}</span>
              </div>
            ))}
          </div>
        </div>

        <p className="fineprint">
          Domain and hosting are paid by you, in your name. I help you pick a good, affordable option and set it up.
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
      a: 'Yes. Your domain, hosting and website files are in your name. I set everything up and give you full access when the site goes live.',
    },
    {
      q: 'How much does a website cost?',
      a: 'It depends on the number of pages, the features you need and how much content you already have, so I do not list one fixed price. Message me a few details about your business and I will send a clear quote in writing before you commit to anything.',
    },
    {
      q: 'Why not just hire the cheapest person?',
      a: 'A cheap site can be fine. What matters is whether it opens fast on a phone, shows up when people search, and makes it easy to contact you. I focus on those things, and I explain what I am doing in plain words.',
    },
    {
      q: 'Wix and Squarespace are free. Why pay for a developer?',
      a: 'Wix and similar tools are fine for a very simple page, and they cost less. The trade-off is that you cannot easily move your site elsewhere later, and you have less control over speed and design. If you want to own your files and have a custom look, that is where I come in.',
    },
    {
      q: 'Are there hidden costs after I pay you?',
      a: 'Apart from my fee, you pay for your domain and hosting. Many hosts show a cheap first-year price and charge much more at renewal, so I will tell you the real yearly cost before you sign up.',
    },
    {
      q: 'Will my site work on slow 4G internet?',
      a: 'Yes. I compress images and keep pages light so they open quickly on mobile data. I test the site on a real phone before launch.',
    },
    {
      q: 'Will the website bring me customers?',
      a: 'A website makes it easy for people who find you to contact you. Getting people to visit, through Google, Instagram, ads or word of mouth, is a separate job. I can set up your Google Business listing and the basic search settings, but I cannot promise customers or sales.',
    },
    {
      q: 'What happens if I need a small change later?',
      a: 'For small changes like prices or opening hours, you can just message me. I offer a monthly plan or one-off fixes. I will not disappear after launch.',
    },
  ]

  return (
    <section id="faq" ref={ref}>
      <div className="container">
        <div className="faq-grid">
          <div className="faq-intro fade-up">
            <span className="section-label">Common Questions</span>
            <h2>Common questions.</h2>
            <p className="faq-subtext">Straight answers. If yours is not here, just ask me.</p>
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
              <h2>Tell me about your business.</h2>
              <p>Send me a short message. I will reply and tell you if I can help, and what the next step would be.</p>
              <p className="contact-note">
                Replies within 1 business day.
              </p>
            </div>
            <div className="contact-methods">
              <a href="mailto:nimbact@gmail.com" className="contact-method">
                <span>Direct Email</span>
                <strong>nimbact@gmail.com</strong>
              </a>
              {WHATSAPP_NUMBER && (
                <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer" className="contact-method">
                  <span>WhatsApp</span>
                  <strong>Message me on WhatsApp ↗</strong>
                </a>
              )}
              <a href="https://calendly.com/nimbact/15-minute-discovery-call" target="_blank" rel="noopener noreferrer"
                className="contact-method featured">
                <span>Schedule a Meeting</span>
                <strong>Book a 15-min call ↗</strong>
              </a>
            </div>
          </div>

          <div className="contact-right fade-up delay-1">
            {submitted ? (
              <div className="form-success-msg">
                <div className="success-icon">
                  <IconCheck />
                </div>
                <h3>Message Received</h3>
                <p>Thank you. I will review your requirements and get back to you within 1 business day.</p>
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
                    <option value="Custom web app or tool">Custom web app or tool</option>
                    <option value="Maintenance / Fixes">Maintenance / Fixes</option>
                    <option value="Not sure yet">Not sure yet</option>
                  </select>
                </div>
                <div className="form-group">
                  <label htmlFor="message">Tell me about your business or idea</label>
                  <textarea id="message" name="message" required className="form-control"
                    placeholder="Tell me what you need help with: a new website, a store, a custom tool, or just an idea you want to talk through..." />
                </div>
                <p className="form-notice">
                  I will use your name and contact details only to reply to your message.{' '}
                  <a href="#/privacy" target="_blank" rel="noopener noreferrer">Read the privacy policy</a>.
                </p>
                {errorMsg && (
                  <p className="form-error" role="alert">{errorMsg}</p>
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
function Footer({ minimal = false }) {
  const year = new Date().getFullYear()
  return (
    <>
    <div className="kasavu" aria-hidden="true" />
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-logo">nimbact.</div>
          <div className="footer-links">
            {minimal ? (
              <a href="#/">Back to home</a>
            ) : (
              <>
                <a href="#portfolio">Work</a>
                <a href="#services">Services</a>
                {SHOW_FOUNDER && <a href="#about">About</a>}
                <a href="#pricing">Pricing</a>
                <a href="#contact">Contact</a>
                <a href="#/privacy">Privacy</a>
                <a href="https://www.instagram.com/nimbact/" target="_blank" rel="noopener noreferrer">Instagram</a>
              </>
            )}
          </div>
        </div>
        <div className="footer-bottom">
          <span>&copy; {year} Akshay | Nimbact. All rights reserved.</span>
          <span>Based in Kerala, India.</span>
        </div>
      </div>
    </footer>
    </>
  )
}

/* ============================================================
   PRIVACY POLICY PAGE  (shown at #/privacy)
   Written for how this site works today. If you add new tools
   (newsletter, chat widget, ads, another analytics tool), update it.
============================================================ */
const PRIVACY_UPDATED = '12 December 2026'
const PRIVACY_EMAIL = 'nimbact@gmail.com'

function PrivacyPage() {
  useEffect(() => { window.scrollTo(0, 0) }, [])
  return (
    <main className="legal-page">
      <div className="container legal-container">
        <a href="#/" className="legal-back">&larr; Back to home</a>
        <span className="section-label">Privacy</span>
        <h1>Privacy policy</h1>
        <p className="legal-updated">Last updated: {PRIVACY_UPDATED}</p>

        <p>
          This page explains what personal information this website collects, why, and what you can do about it.
          I have tried to keep it short and in plain words.
        </p>

        <h2>Who I am</h2>
        <p>
          Nimbact is run by Akshay, an individual in India. I am the person responsible for the information
          described on this page. You can reach me at <a href={`mailto:${PRIVACY_EMAIL}`}>{PRIVACY_EMAIL}</a>.
        </p>

        <h2>What I collect, and why</h2>
        <ul>
          <li>
            <strong>The contact form.</strong> Your name, your email or WhatsApp number, what you need, and your
            message. I use it only to reply to you and to discuss or quote your project. The form is delivered to my
            email inbox through a form service called Web3Forms.
          </li>
          <li>
            <strong>Email, WhatsApp or a booked call.</strong> If you contact me directly, I see what you send,
            including your email address or phone number. If you book a call, the booking tool (Calendly) collects the
            details you enter on its page.
          </li>
          <li>
            <strong>Visit statistics.</strong> The site uses Google Analytics to count visits and see which pages are
            used. It records things like pages viewed, approximate location, and device and browser type, using cookies
            or similar technology. It does not tell me your name.
          </li>
          <li>
            <strong>Technical data.</strong> Fonts load from Google, and the site is hosted on Vercel, so these
            providers receive your IP address and browser details when the page loads, as with most websites.
          </li>
        </ul>
        <p>
          I do not sell your information. I do not use your contact details for newsletters or marketing, and I will
          not add you to any list without asking you separately first.
        </p>

        <h2>Who else handles it</h2>
        <p>
          To run the site and reply to you, I use Web3Forms (form delivery), Gmail (email), WhatsApp, Calendly (call
          booking), Google (Analytics and Fonts) and Vercel (hosting). These companies handle data under their own
          privacy policies. I may also share information if the law requires it.
        </p>

        <h2>How long I keep it</h2>
        <p>
          Enquiries that do not lead to a project are kept for up to 12 months, then deleted. If we work together,
          I keep the project details and invoices for as long as I need them to support you and to meet legal and tax
          requirements. You can ask me to delete your information earlier at any time.
        </p>

        <h2>Your choices</h2>
        <p>You can email me at any time to:</p>
        <ul>
          <li>ask what information I hold about you;</li>
          <li>correct it, or ask me to delete it;</li>
          <li>withdraw your permission for me to use it.</li>
        </ul>
        <p>
          I will reply as soon as I can, normally within a few working days. To stop visit statistics, you can block
          cookies in your browser settings or use Google&apos;s opt-out browser add-on.
        </p>

        <h2>Keeping it safe</h2>
        <p>
          The site uses a secure (HTTPS) connection, and I keep enquiries in my own email account. No system is
          perfectly secure. If a problem ever affects your information, I will tell you and, where the law requires,
          the authorities.
        </p>

        <h2>Children</h2>
        <p>
          This site is for business owners. It is not meant for anyone under 18, and I do not knowingly collect
          information from children.
        </p>

        <h2>Questions or complaints</h2>
        <p>
          Please write to me first at <a href={`mailto:${PRIVACY_EMAIL}`}>{PRIVACY_EMAIL}</a> and I will do my best to
          sort it out. If you are not satisfied, you can complain to the Data Protection Board of India under the Digital
          Personal Data Protection Act, 2023.
        </p>

        <h2>Changes</h2>
        <p>If I change how the site handles information, I will update this page and the date at the top.</p>
      </div>
    </main>
  )
}

/* ============================================================
   SPLASH SCREEN
============================================================ */
function SplashScreen({ onComplete }) {
  const [phase, setPhase] = useState(0)
  const [mounted, setMounted] = useState(true)

  useEffect(() => {
    const t1 = setTimeout(() => setPhase(1), 150)
    const t2 = setTimeout(() => setPhase(2), 600)
    const t3 = setTimeout(() => setPhase(3), 1100)
    const t4 = setTimeout(() => {
      setMounted(false)
      onComplete()
    }, 1650)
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
    return 'light'
  })
  const [onPrivacy, setOnPrivacy] = useState(() => window.location.hash === '#/privacy')

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('nimbact-theme', theme)
  }, [theme])

  useEffect(() => {
    const onHash = () => setOnPrivacy(window.location.hash === '#/privacy')
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  useEffect(() => {
    document.title = onPrivacy
      ? 'Privacy Policy | Nimbact'
      : 'Nimbact — Web Design & Development Studio'
    if (!onPrivacy && window.location.hash === '#/') {
      window.history.replaceState(null, '', window.location.pathname + window.location.search)
      window.scrollTo(0, 0)
    }
  }, [onPrivacy])

  const toggleTheme = () => setTheme(current => current === 'dark' ? 'light' : 'dark')

  if (onPrivacy) {
    return (
      <>
        <PrivacyPage />
        <Footer minimal />
      </>
    )
  }

  return (
    <>
      {showSplash && <SplashScreen onComplete={() => setShowSplash(false)} />}
      <Navbar theme={theme} onToggleTheme={toggleTheme} />
      <main>
        <Hero />
        <Marquee />
        <Portfolio />
        <Services />
        <Process />
        <About />
        <Pricing />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
