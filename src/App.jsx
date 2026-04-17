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
      { threshold: 0.08 }
    )
    el.querySelectorAll('.fade-up').forEach(n => observer.observe(n))
    return () => observer.disconnect()
  }, [])
  return ref
}

/* ============================================================
   ICONS
============================================================ */
const IconCode   = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>
const IconGlobe  = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
const IconStore  = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="9" y1="21" x2="9" y2="9"/></svg>
const IconZap    = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
const IconCheck  = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><polyline points="20 6 9 17 4 12"/></svg>
const IconPlus   = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
const IconMinus  = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><line x1="5" y1="12" x2="19" y2="12"/></svg>

/* ============================================================
   NAVBAR
============================================================ */
function Navbar() {
  const [scrolled, setScrolled]   = useState(false)
  const [menuOpen, setMenuOpen]   = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  const links = [
    { href: '#about',    label: 'About'    },
    { href: '#services', label: 'Services' },
    { href: '#process',  label: 'Process'  },
    { href: '#pricing',  label: 'Pricing'  },
    { href: '#faq',      label: 'FAQ'      },
    { href: '#contact',  label: 'Contact'  },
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
                <a href={l.href} onClick={e => { e.preventDefault(); go(l.href) }}>{l.label}</a>
              </li>
            ))}
          </ul>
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
      <div className="hero-animation">
        <svg preserveAspectRatio="none">
          <path className="path-anim"   d="M 0 500 C 300 200, 600 800, 1000 500" />
          <path className="path-anim-2" d="M 0 600 C 400 100, 500 900, 1000 400" />
          <path className="path-anim"   d="M -100 400 C 300 700, 700 100, 1100 400" />
        </svg>
      </div>
      <div className="container">
        <div className="hero-content">
          <h1 className="hero-title fade-up">
            Websites and web apps that help small businesses <span>get more leads, look credible, and launch faster.</span>
          </h1>
          <p className="hero-subtitle fade-up delay-1">
            Built by a solo full-stack developer in Kerala. Direct communication, clear pricing, and practical execution — from first call to launch day.
          </p>
          <div className="hero-ctas fade-up delay-2">
            <a href="#contact" className="btn btn-primary"
               onClick={e => { e.preventDefault(); document.querySelector('#contact').scrollIntoView({ behavior: 'smooth' }) }}>
              Talk About Your Project
            </a>
            <a href="#about" className="btn btn-ghost"
               onClick={e => { e.preventDefault(); document.querySelector('#about').scrollIntoView({ behavior: 'smooth' }) }}>
              Meet the Developer
            </a>
          </div>
          <p className="hero-proof fade-up delay-3">
            Replies within 24 hours &nbsp;·&nbsp; Built by one developer &nbsp;·&nbsp; Full ownership included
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

  const reasons = [
    'You work directly with me — not a project manager',
    'Faster turnaround than traditional agencies',
    'Transparent, package-based pricing — no surprises',
    'I focus on business outcomes, not just writing code',
    'Practical support after launch, not just handoff',
  ]

  return (
    <section id="about" ref={ref} style={{ background: 'var(--bg-offset)', padding: '100px 0' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '60px', alignItems: 'center' }}>

          <div className="fade-up" style={{ position: 'relative' }}>
             <div style={{ width: '100%', maxWidth: '400px', aspectRatio: '1/1', background: 'var(--bg-elevated)', borderRadius: '12px', border: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
               {/* Replace this div with a real <img src="/founder.jpg" /> once you have a photo */}
               <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>[ Your Photo Here ]</span>
             </div>
             <div style={{ display: 'flex', gap: '16px', marginTop: '24px' }}>
                <a href="#" style={{ color: 'var(--text-primary)', textDecoration: 'none', fontSize: '0.9rem', fontWeight: 500 }}>LinkedIn ↗</a>
                <a href="#" style={{ color: 'var(--text-primary)', textDecoration: 'none', fontSize: '0.9rem', fontWeight: 500 }}>GitHub ↗</a>
             </div>
          </div>

          <div className="fade-up delay-1">
            <span className="section-label">The Founder</span>
            <h2 style={{ fontSize: '2rem', marginBottom: '24px' }}>Hi, I'm Akshay. I build businesses, not just websites.</h2>
            <p style={{ marginBottom: '20px' }}>
              I noticed a gap in the market: big agencies are too slow and expensive, while freelancers can be unreliable. I bridge that gap. Nimbact is a founder-led web studio based right here in Kerala — I approach every project with the same depth and accountability you'd expect from an experienced engineer, combined with the personal attention of a consultant.
            </p>
            <p style={{ marginBottom: '20px' }}>
              When you hire Nimbact, you are not getting a project manager who passes messages to a dev team. You get me — directly. I ask "how does this make your business money?" before I write a single line of code.
            </p>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>
              Available during IST business hours. Fluent in English, Malayalam, and Hindi.
            </p>

            <span className="section-label" style={{ marginTop: '40px' }}>Why Work With Me</span>
            <ul style={{ listStyle: 'none', padding: 0, marginBottom: '0' }}>
              {reasons.map((r, i) => (
                <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', marginBottom: '16px', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                  <span style={{ color: 'var(--text-primary)', marginTop: '1px', flexShrink: 0 }}><IconCheck /></span>
                  {r}
                </li>
              ))}
            </ul>
          </div>

        </div>
      </div>
    </section>
  )
}

/* ============================================================
   PORTFOLIO / PROOF (NEW SECTION)
============================================================ */
function Portfolio() {
  const ref = useScrollReveal()

  const projects = [
    {
      title: "Clinic Booking Portal",
      type: "Custom Web App",
      desc: "A custom appointment system allowing patients to book, reschedule, and receive WhatsApp notifications automatically.",
      status: "Concept Project"
    },
    {
      title: "Local Retail Store",
      type: "Ecommerce Store",
      desc: "A fast, mobile-optimized Shopify store bringing a local brick-and-mortar business online with local delivery area restrictions.",
      status: "Demo Project"
    },
    {
      title: "Consulting Agency",
      type: "Business Website",
      desc: "A high-conversion landing page optimized to capture B2B leads directly into a CRM.",
      status: "Concept Project"
    }
  ]

  return (
    <section id="portfolio" ref={ref}>
      <div className="container">
        <div className="section-header fade-up">
          <span className="section-label">Selected Work</span>
          <h2>Proof is in the product.</h2>
          <p>I build clean, functional, and fast digital experiences. Need to see more? I can build a custom demo for your specific business case.</p>
        </div>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }} className="fade-up delay-1">
          {projects.map((p, i) => (
            <div key={i} style={{ background: 'var(--bg-elevated)', padding: '32px', borderRadius: '12px', border: '1px solid var(--border-color)', display: 'flex', flexDirection: 'column' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-muted)' }}>{p.type}</span>
                <span style={{ fontSize: '0.75rem', padding: '4px 8px', background: 'var(--bg-offset)', borderRadius: '4px', color: 'var(--text-secondary)' }}>{p.status}</span>
              </div>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '12px', color: 'var(--text-primary)' }}>{p.title}</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.6, marginBottom: '24px', flexGrow: 1 }}>{p.desc}</p>
              <span style={{ color: 'var(--text-muted)', fontSize: '0.8rem', fontWeight: 500, display: 'inline-flex', alignItems: 'center', letterSpacing: '0.05em', textTransform: 'uppercase' }}>
                [ In Development ]
              </span>
            </div>
          ))}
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
      title: 'Business Websites',
      desc: 'Clean, fast websites for clinics, gyms, shops, consultants, and service businesses. Designed to generate calls, WhatsApp inquiries, and trust.',
      list: ['Mobile-first, fast loading', 'WhatsApp quick-contact button', 'Basic SEO setup', 'Lead capture form'],
    },
    {
      icon: <IconStore />,
      title: 'Ecommerce Stores',
      desc: 'Online stores built to sell — using Shopify or WooCommerce. I handle the full setup from products to payment gateway.',
      list: ['Shopify & WooCommerce', 'Payment integrations (Razorpay, Stripe)', 'Mobile-first shopping experience', 'Inventory & order management'],
    },
    {
      icon: <IconCode />,
      title: 'Custom Web Apps & MVPs',
      desc: 'Bespoke MERN stack applications when templates are not enough — dashboards, booking systems, startup MVPs, and internal tools.',
      list: ['Admin dashboards & portals', 'Booking & scheduling systems', 'User authentication & workflows', 'API development'],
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
    { num: '01', title: 'Discovery Call',  desc: `We talk through your business, your goals, and what you actually need. I'll tell you honestly if I can help and roughly how much it'll cost.` },
    { num: '02', title: 'Planning',         desc: 'I pick the right platform (WordPress, Shopify, Next.js, or custom MERN) and lay out the structure and timeline before any coding begins.' },
    { num: '03', title: 'Development',      desc: 'Fast, efficient building with regular updates directly from me. Fewer handoffs means fewer delays and fewer miscommunications.' },
    { num: '04', title: 'Launch & Handoff', desc: 'Testing, speed optimisation, and going live on your domain. You receive full access to all files and accounts — everything is in your name.' },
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
      price: 'from ₹15,000',
      desc: 'For local shops, consultants, tuition centers, and service providers needing a fast, professional online presence.',
      features: ['3–5 page website', 'Mobile responsive', 'WhatsApp contact button', 'Basic SEO setup', 'Typically live in 5 business days'],
      popular: false,
    },
    {
      name: 'Growth Website',
      price: 'from ₹30,000',
      desc: 'For established clinics, gyms, and real estate firms that want lead inquiries, stronger branding, and analytics.',
      features: ['Lead capture & inquiry forms', 'Custom branding & design', 'Performance optimisation', 'Analytics setup', 'Typically live in 2 weeks'],
      popular: true,
    },
    {
      name: 'Custom Web App / MVP',
      price: 'from ₹60,000',
      desc: 'For startup founders needing a software MVP, or businesses requiring booking systems, admin dashboards, or integrations.',
      features: ['Full MERN stack development', 'Admin dashboard / portals', 'User registration & auth', 'API integrations', 'Timeline scoped to project'],
      popular: false,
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
          <span className="section-label">Pricing</span>
          <h2>Simple, transparent packages.</h2>
          <p>No hidden fees. Scope is agreed in writing before any work begins. Final price depends on pages, content help, and integrations required.</p>
        </div>

        <div className="packages-grid fade-up delay-1">
          {packages.map((pkg, i) => (
            <div key={i} className="package-card"
                 style={pkg.popular ? { borderColor: 'var(--text-primary)' } : {}}>
              <h3 className="package-name">{pkg.name}</h3>
              <div className="package-price">{pkg.price}</div>
              <p className="package-desc">{pkg.desc}</p>
              <ul className="package-features">
                {pkg.features.map((f, idx) => <li key={idx}>{f}</li>)}
              </ul>
              <a href="#contact" className="btn btn-ghost package-btn"
                 style={pkg.popular ? { background: 'var(--text-primary)', color: 'var(--bg)', borderColor: 'var(--text-primary)' } : {}}>
                Inquire
              </a>
            </div>
          ))}
        </div>

        <div className="maintenance-banner fade-up delay-2">
          <div>
            <h3>Monthly Support & Maintenance</h3>
            <p style={{ marginTop: 8 }}>Starting at ₹2,000/month. Hosting managed, security backed up, minor edits handled. You focus on your business — I keep the site running.</p>
          </div>
          <a href="#contact" className="btn btn-ghost">Discuss Support</a>
        </div>

        <div className="promise-box fade-up delay-3">
          <h3 style={{ marginBottom: '24px', fontWeight: 400 }}>The Nimbact Promise</h3>
          <div className="promise-grid">
            {promise.map((p, i) => (
              <div key={i} className="promise-item">
                <span style={{ color: 'var(--text-primary)', marginRight: '10px' }}><IconCheck /></span>
                <span>{p}</span>
              </div>
            ))}
          </div>
        </div>

        <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textAlign: 'center', marginTop: '24px' }}>
          Payment terms: 50% upfront, 50% before launch. Milestone-based for larger projects.
        </p>
        <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textAlign: 'center', marginTop: '8px' }}>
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
      q: 'Will I own the domain, hosting, and website files?',
      a: 'Yes — always. Everything is registered in your name. I set it all up and hand over full access cleanly at launch. You are never locked in.',
    },
    {
      q: 'Why not just use Wix, Squarespace, or an AI website builder?',
      a: 'Those tools give you a generic template that looks like thousands of other sites. I build a custom asset designed for your specific customer and goal — with the right SEO structure, integrations, and conversion logic that drag-and-drop builders cannot handle. You are not paying for a website; you are paying for a 24/7 business tool.',
    },
    {
      q: 'Do I need to provide all the content and photos?',
      a: 'No. I can help organise and write basic content for your pages. For photos, I recommend your own images for authenticity, but I can use professional stock photos if needed.',
    },
    {
      q: 'How long does a typical project take?',
      a: 'A Starter Website typically takes 5 business days. A Growth Website takes around 2 weeks. Custom apps are scoped individually. Timelines are agreed before work begins.',
    },
    {
      q: 'What if I already have a website but it looks outdated?',
      a: 'A redesign or rebuild is a common project type. I will review your current site and recommend the most practical approach — whether that is a redesign on the same platform or a clean rebuild.',
    },
    {
      q: 'Do you offer payment in milestones?',
      a: 'Yes. Standard projects are 50% upfront and 50% before launch. For larger builds, a 40/40/20 milestone model is available.',
    },
    {
      q: 'Can you help with WhatsApp-first businesses?',
      a: 'Absolutely. WhatsApp integration — click-to-chat buttons, auto-replies, and lead routing — is a standard feature I include for most local business websites.',
    },
    {
      q: 'What happens after the website launches?',
      a: `I offer monthly maintenance retainers starting at ₹2,000/month. This covers hosting management, software updates, security backups, and minor content edits. If you just need occasional help, I'm also available on an hourly basis.`,
    },
  ]

  return (
    <section id="faq" ref={ref} style={{ background: 'var(--bg-offset)' }}>
      <div className="container">
        <div className="section-header fade-up">
          <span className="section-label">FAQ</span>
          <h2>Common questions, honest answers.</h2>
        </div>
        <div className="faq-list fade-up delay-1">
          {items.map((item, i) => (
            <div key={i} className={`faq-item ${open === i ? 'open' : ''}`}>
              <button className="faq-question" onClick={() => setOpen(open === i ? null : i)}>
                <span>{item.q}</span>
                <span className="faq-icon">{open === i ? <IconMinus /> : <IconPlus />}</span>
              </button>
              {open === i && (
                <div className="faq-answer">
                  <p>{item.a}</p>
                </div>
              )}
            </div>
          ))}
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
    
    // Grab form data
    const formData = new FormData(e.target)
    // Replace with your Web3Forms Access Key
    formData.append("access_key", "42a76aab-b691-47f5-af78-83c291116aed")
    
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      });
      
      const data = await response.json();
      
      if (data.success) {
        setSubmitted(true)
      } else {
        setErrorMsg('Something went wrong. Please try emailing me directly.')
      }
    } catch (error) {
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
              <h2>Let's discuss how I can help.</h2>
              <p>Send me a quick message about your business or idea. I'll reply with honest advice on whether I can help and what the next practical steps would be.</p>
              <p style={{ marginTop: '12px', fontSize: '0.85rem', color: 'var(--text-muted)' }}>Replies within 24 hours on business days.</p>
            </div>
            <div className="contact-methods">
              <a href="mailto:hello@nimbact.com" className="contact-method">
                <span>Direct Email</span>
                <strong>hello@nimbact.com</strong>
              </a>
              <a href="https://wa.me/919074592275" target="_blank" rel="noopener noreferrer" className="contact-method">
                <span>WhatsApp only</span>
                <strong>+91 90745 92275</strong>
              </a>
              {/* Replace the href here with your Calendly link */}
              <a href="https://calendly.com/nimbact/15-minute-discovery-call" target="_blank" rel="noopener noreferrer" className="contact-method" style={{ border: '1px solid var(--accent-light)', background: 'rgba(255,255,255,0.03)' }}>
                <span>Schedule a Meeting</span>
                <strong>Book a 15-min call ↗</strong>
              </a>
            </div>
          </div>

          <div className="contact-right fade-up delay-1">
            {submitted ? (
              <div className="form-success-msg">
                <h3>Message Received</h3>
                <p>Thank you. I will review your requirements and get back to you within 24 hours.</p>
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
                            placeholder="Tell me what you need help with — a new website, a store, a custom system, or just an idea you want to explore..."></textarea>
                </div>
                {errorMsg && <p style={{ color: '#ef4444', marginBottom: '16px', fontSize: '0.9rem' }}>{errorMsg}</p>}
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
            <a href="#pricing">Pricing</a>
            <a href="#contact">Contact</a>
            <a href="#" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--text-muted)' }}>LinkedIn</a>
            <a href="#" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--text-muted)' }}>GitHub</a>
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
    // Give user a moment of black screen, then fade in 'hello.'
    const t1 = setTimeout(() => setPhase(1), 300) 
    // Snap change to 'nimbact.'
    const t2 = setTimeout(() => setPhase(2), 1400) 
    // Trigger slide up animation
    const t3 = setTimeout(() => setPhase(3), 2400) 
    // Wait for slide up to finish, then unmount so it's removed from DOM
    const t4 = setTimeout(() => {
      setMounted(false)
      onComplete()
    }, 3200) 

    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); clearTimeout(t4); }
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

  return (
    <>
      {showSplash && <SplashScreen onComplete={() => setShowSplash(false)} />}
      <Navbar />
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
