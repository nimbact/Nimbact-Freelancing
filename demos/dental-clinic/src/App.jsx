import { useState, useEffect } from 'react'
import './index.css'

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    service: 'General Care'
  })
  const [openFaq, setOpenFaq] = useState(null)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [isMenuOpen])

  const handleWhatsApp = (e) => {
    e.preventDefault()
    const phoneNumber = '919876543210'
    const message = `Hi Sunrise Dental! I'm ${formData.name}. I'd like to book a consultation for ${formData.service}.`
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`
    window.open(url, '_blank')
  }

  const faqs = [
    {
      q: 'Does it hurt?',
      a: 'Our advanced sedation and pain-management protocols ensure a comfortable experience for even the most anxious patients. Most procedures are virtually pain-free.'
    },
    {
      q: 'What is the cost?',
      a: 'We believe in complete transparency. A detailed estimate is provided after your initial consultation — no hidden fees, ever.'
    },
    {
      q: 'How long does treatment take?',
      a: 'Duration depends on the procedure. Routine cleanings take 45 minutes, while implants or orthodontic work are discussed in detail during your consultation.'
    },
    {
      q: 'Do you accept walk-ins?',
      a: 'We recommend booking in advance to ensure you get the slot that works best for you. Emergency appointments are always accommodated.'
    }
  ]

  return (
    <div className="site-wrapper">
      {/* Overlay for mobile menu */}
      {isMenuOpen && (
        <div className="nav-overlay" onClick={() => setIsMenuOpen(false)} />
      )}

      {/* ── Navigation ── */}
      <nav className={scrolled ? 'nav scrolled' : 'nav'}>
        <div className="nav-inner container">
          <a href="#" className="logo" onClick={() => setIsMenuOpen(false)}>
            <span className="logo-mark">☀</span> Sunrise Dental
          </a>

          <div className={`nav-links ${isMenuOpen ? 'open' : ''}`}>
            <a href="#about" onClick={() => setIsMenuOpen(false)}>Why Us</a>
            <a href="#services" onClick={() => setIsMenuOpen(false)}>Services</a>
            <a href="#faq" onClick={() => setIsMenuOpen(false)}>FAQ</a>
            <a href="#book" className="btn btn-primary nav-cta" onClick={() => setIsMenuOpen(false)}>
              Book Now
            </a>
          </div>

          <button
            className={`hamburger ${isMenuOpen ? 'open' : ''}`}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            <span /><span /><span />
          </button>
        </div>
      </nav>

      <main>
        {/* ── Hero ── */}
        <section className="hero" id="hero">
          <div className="hero-bg" aria-hidden="true">
            <div className="hero-blob blob-1" />
            <div className="hero-blob blob-2" />
          </div>
          <div className="container hero-container">
            <div className="hero-content">
              <p className="hero-eyebrow">Kerala's Premier Dental Clinic</p>
              <h1 className="hero-headline">
                Gentle Care for<br />
                <em>Your Brightest</em><br />
                Smile.
              </h1>
              <p className="hero-sub">
                Experience pain-free, specialized dental excellence. We combine artistry with medical precision.
              </p>
              <div className="hero-actions">
                <a href="#book" className="btn btn-primary">Book Consultation</a>
                <a href="#services" className="btn btn-ghost">Explore Services</a>
              </div>
              <div className="hero-trust">
                <div className="trust-pill">
                  <span className="trust-dot" />
                  500+ Happy Patients
                </div>
                <div className="trust-pill">
                  <span className="trust-dot" />
                  ISO Certified
                </div>
                <div className="trust-pill">
                  <span className="trust-dot" />
                  Pain-Free Guarantee
                </div>
              </div>
            </div>
            <div className="hero-visual">
              <div className="hero-img-frame">
                <img src="/hero-lifestyle.png" alt="Happy dental patient" className="hero-img" />
                <div className="hero-card floating-card">
                  <span className="card-icon">✦</span>
                  <div>
                    <strong>Next Available</strong>
                    <span>Today, 3:00 PM</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="container">

          {/* ── Why Us ── */}
          <section className="section" id="about">
            <div className="section-header">
              <p className="eyebrow">Why Sunrise?</p>
              <h2>The Highest Standard<br />of Care</h2>
            </div>
            <div className="three-grid">
              <div className="feature-card">
                <div className="feature-icon">🫶</div>
                <h3>Personalized Care</h3>
                <p>Treatment plans tailored strictly to your anatomy and needs. No generic solutions — only results that last.</p>
              </div>
              <div className="feature-card feature-card--accent">
                <div className="feature-icon">⚡</div>
                <h3>Pain-Free Tech</h3>
                <p>Our minimally invasive techniques ensure your comfort is the priority throughout every single visit.</p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">💎</div>
                <h3>Global Standards</h3>
                <p>ISO-certified sterilization and the world's leading dental materials used in every procedure.</p>
              </div>
            </div>
          </section>

          {/* ── Services ── */}
          <section className="section" id="services">
            <div className="section-header">
              <p className="eyebrow">Treatments</p>
              <h2>Specialized for<br />Every Need</h2>
            </div>
            <div className="services-list">
              {[
                { num: '01', title: 'Orthodontics', desc: 'Precision alignment using modern braces and invisible aligners for the perfect smile.', tag: 'Aligners • Braces' },
                { num: '02', title: 'Dental Implants', desc: 'Natural-looking, durable tooth replacements that restore both function and aesthetics.', tag: 'Permanent • Natural' },
                { num: '03', title: 'General Care', desc: 'Preserve your natural teeth with routine scaling, cleaning, and preventative checkups.', tag: 'Routine • Preventive' },
                { num: '04', title: 'Cosmetic Dentistry', desc: 'Veneers, whitening, and smile makeovers crafted to perfection.', tag: 'Whitening • Veneers' },
              ].map((s) => (
                <div className="service-row" key={s.num}>
                  <span className="service-num">{s.num}</span>
                  <div className="service-body">
                    <h3>{s.title}</h3>
                    <p>{s.desc}</p>
                  </div>
                  <span className="service-tag">{s.tag}</span>
                  <a href="#book" className="service-arrow" aria-label={`Book ${s.title}`}>→</a>
                </div>
              ))}
            </div>
          </section>

          {/* ── Book / Lead Gen ── */}
          <section className="section" id="book">
            <div className="lead-gen">
              <div className="lead-text">
                <p className="eyebrow eyebrow--light">Get Started</p>
                <h2>Your Journey<br />Starts Here</h2>
                <p className="lead-sub">
                  Start a consultation via WhatsApp to receive a personalized assessment and transparent pricing — no commitment required.
                </p>
                <ul className="lead-perks">
                  <li><span className="perk-check">✓</span> Direct Doctor Access</li>
                  <li><span className="perk-check">✓</span> Flexible Appointment Windows</li>
                  <li><span className="perk-check">✓</span> Kerala-Wide Care Network</li>
                  <li><span className="perk-check">✓</span> Same-Day Emergency Slots</li>
                </ul>
              </div>
              <div className="booking-form-wrap">
                <form className="booking-form" onSubmit={handleWhatsApp}>
                  <h3 className="form-title">Book a Consultation</h3>
                  <div className="form-group">
                    <label htmlFor="name">Full Name</label>
                    <input
                      id="name"
                      type="text"
                      placeholder="e.g. Arjun Nair"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="service">Required Service</label>
                    <select
                      id="service"
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                    >
                      <option>General Care</option>
                      <option>Orthodontics</option>
                      <option>Dental Implants</option>
                      <option>Cosmetic Dentistry</option>
                    </select>
                  </div>
                  <button type="submit" className="btn btn-primary btn-full">
                    <span>📲</span> Begin on WhatsApp
                  </button>
                  <p className="form-note">We typically respond within 10 minutes.</p>
                </form>
              </div>
            </div>
          </section>

          {/* ── FAQ ── */}
          <section className="section" id="faq">
            <div className="section-header">
              <p className="eyebrow">FAQ</p>
              <h2>Common Questions</h2>
            </div>
            <div className="faq-list">
              {faqs.map((faq, i) => (
                <div
                  key={i}
                  className={`faq-item ${openFaq === i ? 'open' : ''}`}
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                >
                  <div className="faq-q">
                    <span>{faq.q}</span>
                    <span className="faq-icon">{openFaq === i ? '−' : '+'}</span>
                  </div>
                  <div className="faq-a">
                    <p>{faq.a}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

        </div>
      </main>

      {/* ── Footer ── */}
      <footer className="footer">
        <div className="container footer-inner">
          <div className="footer-brand">
            <span className="logo">
              <span className="logo-mark">☀</span> Sunrise Dental
            </span>
            <p>Redefining Dental Excellence in Kerala.</p>
          </div>
          <nav className="footer-nav" aria-label="Footer navigation">
            <a href="#about">Why Us</a>
            <a href="#services">Services</a>
            <a href="#faq">FAQ</a>
            <a href="#book">Book Now</a>
          </nav>
        </div>
        <div className="container footer-bottom">
          <p>© 2026 Sunrise Dental. This is a high-fidelity portfolio demonstration by **Nimbact Studios**.</p>
          <p>Designed with ♥ in Kerala</p>
        </div>
      </footer>
    </div>
  )
}

export default App