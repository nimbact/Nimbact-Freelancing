import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import './index.css'

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [isMenuOpen])

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
  }

  const itemVariants = {
    hidden: { y: 40, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.6, ease: 'easeOut' } }
  }

  const handleWhatsApp = () => {
    const phoneNumber = '919876543210'
    const message = "Hi Iron Forge! I'm interested in the 1-day free trial. Let me know how to start!"
    window.open(`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`, '_blank')
  }

  const navLinks = ['Home', 'Membership', 'Trainers']

  return (
    <div className="gym-wrapper">

      {/* NAV */}
      <nav className={`gym-nav${scrolled ? ' scrolled' : ''}`}>
        <div className="container nav-inner">
          <a href="#" className="logo-gym">IRON FORGE</a>

          <ul className="nav-links-gym desktop-nav">
            {navLinks.map(l => (
              <li key={l}><a href={l === 'Home' ? '#' : `#${l.toLowerCase()}`}>{l}</a></li>
            ))}
            <li><button onClick={handleWhatsApp} className="btn-gym nav-btn-gym">Join Now</button></li>
          </ul>

          <button
            className={`hamburger-gym${isMenuOpen ? ' open' : ''}`}
            onClick={() => setIsMenuOpen(v => !v)}
            aria-label="Toggle menu"
            aria-expanded={isMenuOpen}
          >
            <span className="bar" />
            <span className="bar" />
            <span className="bar" />
          </button>
        </div>
      </nav>

      {/* MOBILE MENU OVERLAY */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            className="mobile-menu"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.35 }}
          >
            <ul>
              {navLinks.map(l => (
                <li key={l}>
                  <a href={l === 'Home' ? '#' : `#${l.toLowerCase()}`} onClick={() => setIsMenuOpen(false)}>{l}</a>
                </li>
              ))}
            </ul>
            <button onClick={() => { handleWhatsApp(); setIsMenuOpen(false) }} className="btn-gym mobile-cta">
              Join Now
            </button>
          </motion.div>
        )}
      </AnimatePresence>
      {isMenuOpen && <div className="menu-backdrop" onClick={() => setIsMenuOpen(false)} />}

      {/* HERO */}
      <section className="hero-gym">
        <div className="hero-overlay" />
        <div className="container hero-content">
          <motion.span
            initial={{ opacity: 0, letterSpacing: '0.05em' }}
            animate={{ opacity: 1, letterSpacing: '0.5em' }}
            transition={{ duration: 1.5 }}
            className="eyebrow"
          >
            Forge Your Legacy
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, skewX: -15, x: -80 }}
            animate={{ opacity: 1, skewX: 0, x: 0 }}
            transition={{ duration: 0.9, delay: 0.3, type: 'spring', stiffness: 60 }}
            className="hero-title"
          >
            STRENGTH<br />ABOVE ALL
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="hero-sub"
          >
            Kerala's most elite training facility. Equipment, coaches, and community built for champions.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="hero-actions"
          >
            <button onClick={handleWhatsApp} className="btn-gym btn-lg">Claim Free 1-Day Pass</button>
            <a href="#pricing" className="btn-ghost">View Memberships</a>
          </motion.div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.4 }}
            className="hero-stats"
          >
            {[['500+', 'Active Members'], ['12', 'Elite Coaches'], ['24/7', 'Access']].map(([num, label]) => (
              <div key={label} className="hero-stat">
                <span className="stat-num">{num}</span>
                <span className="stat-label">{label}</span>
              </div>
            ))}
          </motion.div>
        </div>
        <div className="scroll-hint">↓</div>
      </section>

      {/* PRICING */}
      <section className="section-gym" id="membership">
        <div className="container">
          <motion.div
            variants={itemVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="section-header"
          >
            <span className="eyebrow">Simple Pricing</span>
            <h2>Membership Tiers</h2>
          </motion.div>

          <motion.div
            className="pricing-grid"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {[
              {
                name: 'Basics', price: '₹2,999', period: 'Per Month / Annual Billing',
                perks: ['Standard Equipment', 'Locker Access', 'Community Events'],
                cta: 'Get Started'
              },
              {
                name: 'Iron Pro', price: '₹4,999', period: 'Per Month / Priority Access',
                perks: ['24/7 Premium Access', 'Monthly Trainer Consult', 'Recovery Zone', 'Nutrition Portal'],
                cta: 'Elite Join', featured: true
              },
              {
                name: 'Legend', price: '₹7,999', period: 'Full Sovereignty',
                perks: ['Private Training', 'Spa & Hyperbaric', 'Meal Prep Delivery', 'VIP Parking'],
                cta: 'Become Legend'
              }
            ].map(plan => (
              <motion.div
                key={plan.name}
                variants={itemVariants}
                className={`price-card${plan.featured ? ' featured' : ''}`}
              >
                {plan.featured && <span className="badge">RECOMMENDED</span>}
                <h3 className="plan-name">{plan.name}</h3>
                <div className="price-val">{plan.price}</div>
                <p className="price-period">{plan.period}</p>
                <ul className="perk-list">
                  {plan.perks.map(p => <li key={p}><span className="check">✓</span>{p}</li>)}
                </ul>
                <button onClick={handleWhatsApp} className={`btn-gym btn-full${plan.featured ? ' btn-featured' : ''}`}>
                  {plan.cta}
                </button>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* TRAINERS */}
      <section className="section-gym bg-card" id="trainers">
        <div className="container">
          <motion.div
            variants={itemVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="section-header"
          >
            <span className="eyebrow">World-Class Coaching</span>
            <h2>Master Coaches</h2>
          </motion.div>

          <motion.div
            className="trainers-grid"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {[
              { name: "Alex 'Anvil'", specialty: 'Olympic Lifting', img: '/trainer.png', available: true },
              { name: "Sarah 'Vane'", specialty: 'Power Yoga', img: null, available: false },
              { name: "Marc 'Hammer'", specialty: 'Boxing Pro', img: null, available: false },
            ].map(t => (
              <motion.div key={t.name} variants={itemVariants} className="trainer-card">
                <div className="trainer-img-wrap">
                  {t.img
                    ? <img src={t.img} alt={t.name} className="trainer-img" />
                    : <div className="trainer-placeholder"><span>RECRUITING</span></div>
                  }
                </div>
                <div className="trainer-info">
                  <h3>{t.name}</h3>
                  <p className="eyebrow">{t.specialty}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* FACILITIES */}
      <section className="section-gym" id="facilities">
        <div className="container">
          <motion.div
            variants={itemVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="section-header"
          >
            <span className="eyebrow">World-Class Infrastructure</span>
            <h2>Foundry Facilities</h2>
          </motion.div>

          <div className="facilities-grid">
            <div className="amenity-card amenity-main" style={{ backgroundImage: "url('/facility.png')" }}>
              <div className="amenity-overlay" />
              <div className="amenity-text">
                <span className="eyebrow">Zone 01</span>
                <h3>Steel Arena</h3>
                <p>Free weights, powerlifting platforms, and Olympic setups</p>
              </div>
            </div>
            <div className="amenity-card amenity-side amenity-zen">
              <div className="amenity-text">
                <span className="eyebrow">Zone 02</span>
                <h3>Zen Forge</h3>
                <p>Yoga, meditation, and mobility recovery</p>
              </div>
            </div>
            <div className="amenity-card amenity-side amenity-aero">
              <div className="amenity-text">
                <span className="eyebrow">Zone 03</span>
                <h3>Aero Hub</h3>
                <p>Treadmills, bikes, rowing, and HIIT rigs</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="cta-banner">
        <div className="container">
          <motion.div
            variants={itemVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="cta-inner"
          >
            <h2>Ready to Forge Your Best Self?</h2>
            <p>Claim your free 1-day trial — no commitment, no card required.</p>
            <button onClick={handleWhatsApp} className="btn-gym btn-lg">Start Free Today</button>
          </motion.div>
        </div>
      </section>

      {/* FOOTER */}
      <footer>
        <div className="container footer-inner">
          <div className="footer-logo">IRON FORGE</div>
          <nav className="footer-nav">
            <a href="#">Home</a>
            <a href="#membership">Membership</a>
            <a href="#trainers">Trainers</a>
            <a href="#facilities">Facilities</a>
          </nav>
          <p className="footer-copy">
            © 2026 Nimbact Studios · Kerala, India | 
            <span style={{ opacity: 0.8, marginLeft: '5px' }}>High-Fidelity Portfolio Demonstration Site</span>
          </p>
        </div>
      </footer>
    </div>
  )
}

export default App