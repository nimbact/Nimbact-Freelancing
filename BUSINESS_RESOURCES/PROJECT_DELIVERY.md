# Project Delivery Guide — Nimbact
### Exactly what you need to do, deliver, and hand over for every project type.

This is your internal operations manual. For each of the 3 service categories, this document
covers: what to collect from the client, what to build, what tools to use, how to deploy,
what to hand over, and what to do after launch.

---

## CATEGORY 1 — Business Websites (Starter & Growth)

### What It Is
Static or CMS-based informational websites for local businesses —
clinics, gyms, consultants, restaurants, tuition centers, real estate agents, etc.

---

### Phase 1: Discovery & Planning

**Collect from the client:**

| Item | Why You Need It | How to Get It |
|---|---|---|
| Business name & tagline | For header/hero section | Ask on WhatsApp |
| What the business does | To write accurate copy | Discovery call |
| Target customer | Helps you write the right tone | Discovery call |
| Location / city | For local SEO, Google Maps embed | Ask on WhatsApp |
| Phone number | Click-to-call button | Ask on WhatsApp |
| WhatsApp number | WhatsApp chat button | Ask on WhatsApp |
| Email address | Contact form submission address | Ask on WhatsApp |
| Google Maps link | Embed on contact page | Ask them to share |
| Business photos | Hero images, about section, gallery | Ask them to send via WhatsApp |
| Logo file | Header, favicon | Ask for PNG/SVG format |
| Services list | Services section content | Ask for written list or discuss on call |
| About / story of the business | About section | Ask them to describe in a few sentences |
| Opening hours | Footer or contact page | Ask on WhatsApp |
| Social media handles | Footer links | Ask on WhatsApp |
| Testimonials / reviews | Testimonials section (if Growth package) | Ask them to send 2–3 |
| Existing website (if any) | To understand what they want to improve | Google it or ask |

**If client has NO photos:**
- Use high-quality free stock photos from [Unsplash](https://unsplash.com) or [Pexels](https://pexels.com)
- Match to their industry/niche (search "clinic interior", "gym workout", etc.)

**If client has NO logo:**
- Create a simple text-based logo using their brand name
- Tools: Canva (free) or offer logo design as an add-on

---

### Phase 2: Domain & Hosting Setup

**Step-by-step:**

1. Ask client to create email account if they don't have one
2. Screen share / WhatsApp call — guide them to:
   - Buy domain on **Namecheap** (`namecheap.com`) — search their business name, buy `.com` or `.in`
   - Buy hosting on **Hostinger** (Basic plan ~₹150/mo) OR use **Vercel** (free for Next.js/React sites)
3. Ask client to share login access (or add you as collaborator if platform allows)
4. Set up domain DNS to point to hosting provider
5. Install SSL certificate (free via Let's Encrypt — Hostinger does this automatically)

**Platform choice by project type:**

| Client Wants | Platform | Why |
|---|---|---|
| Edit content themselves | WordPress on Hostinger | Easy admin panel, no coding needed |
| Simple fast site, not self-editable | Next.js / React on Vercel | Faster, free hosting |
| Blog + lead generation | WordPress with Yoast SEO | Better for SEO content |
| Portfolio / single page | React on Vercel or HTML on Netlify | Lightweight and fast |

---

### Phase 3: What to Build — Page by Page

#### Starter Package (3–5 pages):

**Page 1: Home**
- Hero section: big headline + subheadline + CTA button (Call / WhatsApp)
- Brief about section (2–3 lines)
- Services overview (3–4 service cards)
- One strong CTA at bottom ("Call us" / "WhatsApp us")

**Page 2: About**
- Business story / founder background
- Why choose us (3–4 bullet points)
- Team photo if available
- Trust signals (years in business, clients served, etc.)

**Page 3: Services**
- Each service with title, short description
- Pricing (optional — depends on client preference)
- CTA at bottom of each service

**Page 4: Contact**
- Contact form (name, phone, email, message)
- WhatsApp button
- Phone number (click to call)
- Google Maps embed
- Business hours
- Email

**Optional Page 5: Gallery / Testimonials**
- Photo grid of work / clinic / gym / restaurant
- 3–5 written testimonials with client name

#### Growth Package adds:
- Lead capture forms with email/WhatsApp notification
- Stronger branded design
- Google Analytics setup
- Multiple CTAs on each page
- Blog setup (optional)
- Testimonials section with photos

---

### Phase 4: Standard Features Checklist

Every business website must include before launch:

```
[ ] Mobile responsive (test on iPhone + Android screen sizes)
[ ] WhatsApp float button (bottom right corner)
[ ] Click-to-call phone button on mobile
[ ] Contact form working and sending to client email
[ ] Google Maps embedded on contact page
[ ] SSL certificate active (https:// not http://)
[ ] Favicon set (small logo icon in browser tab)
[ ] Page titles and meta descriptions filled in (SEO basics)
[ ] Images compressed (use TinyPNG or Squoosh before upload)
[ ] Load speed tested (use PageSpeed Insights — target green on mobile)
[ ] Form tested — submit a real test entry and verify client receives it
[ ] Social media links in footer working and correct
[ ] All placeholder text removed (no "Lorem ipsum" left)
[ ] 404 error page set up
[ ] Cross-browser test (Chrome, Safari, Firefox)
```

---

### Phase 5: Tools to Use

| Task | Tool | Cost |
|---|---|---|
| Building (WordPress) | WordPress.org + Elementor or Gutenberg | Free |
| Building (Custom) | Next.js / React with Vite | Free |
| Deployment (static) | Vercel | Free |
| Deployment (WordPress) | Hostinger | ~₹150/mo |
| Domain | Namecheap | ~₹800/yr |
| Image compression | TinyPNG or Squoosh | Free |
| Stock photos | Unsplash / Pexels | Free |
| Logo (quick) | Canva | Free |
| Form backend | Formspree or Web3Forms | Free tier available |
| Speed testing | Google PageSpeed Insights | Free |
| SEO basics | Yoast SEO (WordPress) or manual meta tags | Free |
| Analytics | Google Analytics 4 | Free |

---

### Phase 6: What to Hand Over at Launch

```
[ ] Hosting account login (client already has this — confirm they can log in)
[ ] Domain registrar login (client already has this — confirm they can log in)
[ ] WordPress admin login (if WordPress) — new password set by client
[ ] Google Analytics account access (if set up)
[ ] Google Search Console access (if set up)
[ ] Source code ZIP file or GitHub repo link (if custom build)
[ ] Short video walkthrough — how to edit basic content (Loom or screen record)
[ ] List of what's on each page (so they know what they own)
```

---

### Phase 7: After Launch

**Day 1 after launch:**
- Send client the live URL + confirmation message
- Confirm they can log in to all accounts
- Ask them to test the contact form from their phone

**Within 1 week:**
- Ask if they noticed anything to fix (minor tweaks — within included revision scope)
- Submit site to Google Search Console so it starts getting indexed

**After 2–4 weeks:**
- Ask for a testimonial
- Offer monthly maintenance retainer
- Ask for a referral

---

---

## CATEGORY 2 — Ecommerce Stores (Shopify / WooCommerce)

### What It Is
Online stores where customers can browse products, add to cart, and pay online.  
Built on Shopify (recommended for most) or WooCommerce on WordPress.

---

### When to Use Which Platform

| Situation | Recommended |
|---|---|
| Client wants simple, easy-to-manage store | **Shopify** |
| Client already has WordPress and wants to add selling | **WooCommerce** |
| Client wants full custom store experience | Custom MERN (Category 3) |
| Client is selling digital products | Shopify or WooCommerce with Easy Digital Downloads |

---

### Phase 1: Discovery & Planning

**Collect from the client:**

| Item | Why | How |
|---|---|---|
| Business name & tagline | Store branding | Ask |
| Product list | To set up products | Ask for a spreadsheet or photos on WhatsApp |
| Product photos | Product listings | Ask them to send (minimum 1 photo per product) |
| Product names | Product page titles | With product list |
| Product prices | Listing prices | With product list |
| Product descriptions | Product pages | Client provides or you write based on product |
| Shipping zones | Delivery setup | Ask: Do you ship across India? Only locally? |
| Shipping rates | Per order / weight-based | Ask their preferred model |
| Payment method | Razorpay / Stripe / COD | Discuss — Razorpay for India, Stripe for global |
| Return/refund policy | Required legal page | Client writes or you help draft |
| Bank account details | Payment gateway KYC | Client handles — you guide |
| Logo file | Store header | Ask for PNG/SVG |
| Brand colours (if any) | Store theme customization | Ask or decide together |
| Social media handles | Store footer | Ask |

---

### Phase 2: Shopify Specific Setup

**Account Setup (in client's name):**
1. Client creates Shopify account at shopify.com using their email
2. Choose plan: **Basic** (~₹1,500/mo) is enough to start
3. Client connects their bank account (for payouts)

**Payment Gateway:**
- **Razorpay** (best for India): client creates account at razorpay.com, completes KYC, connects to Shopify
- **Stripe** (for global): client creates account at stripe.com
- **Cash on Delivery**: enable in Shopify settings — no KYC needed

**Domain Setup:**
- Buy domain on Namecheap in client name
- Connect via Shopify: Settings → Domains → Connect existing domain
- Point DNS to Shopify nameservers

---

### Phase 3: What to Build

**Required pages on every store:**

| Page | Content |
|---|---|
| Home | Hero banner + featured products + categories + trust badges |
| Shop / All Products | Product grid with filters |
| Individual Product Pages | Photos, description, price, add to cart, size/variant options |
| Cart | Standard Shopify cart |
| Checkout | Standard Shopify checkout |
| About Us | Brand story, who you are |
| Contact | Form + WhatsApp + email + address |
| Shipping Policy | Where you ship, how long, who pays |
| Return/Refund Policy | Return window, conditions |
| Privacy Policy | (Auto-generated by Shopify) |

---

### Phase 4: Standard Ecommerce Checklist

```
[ ] All products uploaded with correct photos, prices, descriptions
[ ] Product variants set up (size, colour, etc.) if applicable
[ ] Payment gateway connected and test order successful
[ ] Shipping zones set up (India-wide or local or international)
[ ] Tax settings configured (GST for Indian stores)
[ ] SSL active (Shopify includes this automatically)
[ ] Mobile tested — all pages, cart, checkout
[ ] Domain connected and live (not .myshopify.com)
[ ] Favicon and store logo set
[ ] Email notifications set up (order confirmation to customer + store owner)
[ ] WhatsApp button on site
[ ] Returns/Refund policy page live
[ ] Privacy policy page live
[ ] Speed test run (Shopify is generally fast but theme matters)
[ ] Test purchase completed end-to-end
[ ] Google Analytics connected (or Shopify analytics confirmed working)
```

---

### Phase 5: What to Hand Over

```
[ ] Shopify admin login (client already owns — confirm access)
[ ] Razorpay / payment gateway login confirmation
[ ] Domain registrar login (client owns)
[ ] Short walkthrough video: how to add/edit products, view orders
[ ] List of all apps installed on the Shopify store (so they know what's running)
[ ] Invoice / proposal copy
```

---

### Phase 6: After Launch

- Submit domain to Google Search Console
- Set up basic Google Shopping feed (optional — Growth add-on)
- Ask for testimonial
- Offer maintenance/update retainer (₹3,000–₹5,000/mo for ecommerce — slightly higher as stores need more updates)

---

---

## CATEGORY 3 — Custom Web Apps & MVPs (MERN Stack)

### What It Is
Fully custom applications built with MongoDB, Express, React, and Node.js.
Typical projects: admin dashboards, booking systems, SaaS MVPs, internal tools, client portals.

---

### Phase 1: Discovery & Scoping (Longest Phase)

This phase is more detailed than websites. You cannot skip it.

**Collect/define with the client:**

| Item | Why It Matters |
|---|---|
| Core problem being solved | Everything else flows from this |
| Who the users are | Determines flows (admin, customer, staff, etc.) |
| How many user types/roles | Login system complexity |
| List of core features (MVP only) | Scope control — what's in v1 |
| What's out of scope for v1 | Prevents scope creep |
| Data that needs to be stored | Database schema planning |
| Any third-party integrations needed | Payment, SMS, email, maps, WhatsApp API |
| Expected number of users at launch | Hosting/infra planning |
| Any existing design or branding | UI direction |
| Business logic / workflows | The rules the system follows |
| Budget and timeline | Reality check on what v1 can include |

**Deliverable before starting:** A **Scope Document** listing:
- User roles
- All features with description
- What is explicitly excluded
- High-level data model
- Tech stack decision
- Timeline with milestone dates
- Payment terms

> ⚠️ Do NOT start any development without a signed scope document. This is where custom projects go wrong.

---

### Phase 2: Tech Stack Decisions

**Standard MERN Stack:**

| Layer | Technology | Why |
|---|---|---|
| Frontend | React (Vite) | Fast, component-based, familiar |
| Styling | Tailwind CSS or CSS Modules | Rapid UI development |
| Backend | Node.js + Express.js | Fast API development |
| Database | MongoDB Atlas | Flexible schema, free tier available |
| Auth | JWT tokens or NextAuth | Secure login system |
| File storage | Cloudinary (images) or AWS S3 | File uploads |
| Email | Nodemailer + Gmail SMTP or Resend | Transactional emails |
| SMS / WhatsApp | Twilio or WATI API | OTP, notifications |
| Payments | Razorpay API | India-first payments |
| Deployment (frontend) | Vercel | Auto-deploy from GitHub |
| Deployment (backend) | Render or Railway | Free tier, simple deploy |
| Environment variables | .env files | Keep secrets out of code |

---

### Phase 3: What to Build — by Feature Type

#### User Authentication
- Register / Login with email + password
- JWT token stored in HTTP-only cookie
- Role-based access control (admin vs. user vs. staff)
- Password reset via email OTP
- Protected routes on frontend

#### Admin Dashboard
- Login restricted to admin role
- Stats overview cards (total users, orders, revenue, etc.)
- Data tables with search, filter, pagination
- CRUD operations (Create, Read, Update, Delete) on core entities
- Export to CSV (if needed)

#### Booking / Scheduling System
- Calendar view of available slots
- User selects date + time
- Booking confirmation email sent to user and business
- Admin sees all bookings in dashboard
- Status updates (Pending → Confirmed → Completed → Cancelled)

#### Payment Integration (Razorpay)
- Create order on backend
- Razorpay checkout on frontend
- Verify payment signature on backend
- Update order status on success
- Email receipt to customer

#### File Uploads
- Frontend: file input → Cloudinary upload → get URL
- Backend: store URL in MongoDB
- Display images from Cloudinary URL wherever needed

---

### Phase 4: Development Workflow

```
Week 1: Setup + Auth
  - Initialize frontend (React + Vite) and backend (Express)
  - Connect MongoDB Atlas
  - Build user registration, login, JWT auth
  - Set up basic route protection

Week 2: Core Feature 1
  - Build the most critical feature first (the one without which the app is useless)
  - Frontend UI + backend API + database together

Week 3: Core Feature 2 + Admin
  - Second priority feature
  - Admin panel with management views

Week 4: Integrations + Polish
  - Payments, email, SMS if included in scope
  - UI polish, loading states, error handling

Week 5: Testing + Deployment
  - End-to-end testing of all flows
  - Deploy frontend to Vercel, backend to Render
  - Connect custom domain
  - Final client review
```

---

### Phase 5: Standard App Checklist Before Launch

```
[ ] All user flows tested end-to-end
[ ] Auth tested: register, login, logout, protected routes
[ ] Password reset flow tested
[ ] All forms validated (frontend + backend)
[ ] Error states handled (what happens when API fails)
[ ] Loading states shown for all async actions
[ ] Mobile responsive on all core screens
[ ] Payment flow tested with test mode keys
[ ] Switch to production keys before live (NOT test keys in production)
[ ] Environment variables set on Render/Vercel (NOT in code)
[ ] CORS configured correctly (only allow your frontend domain)
[ ] Rate limiting on API endpoints
[ ] MongoDB Atlas IP whitelist configured
[ ] SSL active on both frontend (Vercel handles) and backend (Render handles)
[ ] Basic error logging set up (console.error at minimum, better: Sentry free tier)
[ ] Admin account created and tested
[ ] Client has tested all main flows themselves before sign-off
```

---

### Phase 6: Deployment — Step by Step

**Frontend (Vercel):**
1. Push code to GitHub (separate repos for frontend and backend)
2. Connect GitHub repo to Vercel
3. Set environment variables in Vercel dashboard (REACT_APP_API_URL, etc.)
4. Deploy — Vercel builds automatically
5. Connect custom domain in Vercel → Domains

**Backend (Render):**
1. Create new "Web Service" on Render
2. Connect GitHub repo (backend)
3. Set environment variables in Render dashboard:
   - MONGO_URI
   - JWT_SECRET
   - RAZORPAY_KEY_ID
   - RAZORPAY_KEY_SECRET
   - EMAIL credentials
   - Any other API keys
4. Set build command: `npm install`
5. Set start command: `node server.js` or `npm start`
6. Deploy — Render builds automatically

**Database (MongoDB Atlas):**
1. Create cluster (free M0 tier is fine for MVP)
2. Create database user
3. Whitelist IP: `0.0.0.0/0` (allow all — simpler for MVP)
4. Get connection string → paste in MONGO_URI environment variable

---

### Phase 7: What to Hand Over

```
[ ] GitHub repository access (transfer ownership or add client as admin)
[ ] Vercel project access (add client email as team member)
[ ] Render service access (add client email)
[ ] MongoDB Atlas access (add client email as project member)
[ ] Razorpay account access (client already owns — confirm)
[ ] Cloudinary account access (client already owns — confirm)
[ ] All API keys documented (in a secure shared note — NOT in chat or email)
[ ] Admin login credentials for the app itself
[ ] Deployment guide: how to redeploy after changes
[ ] Basic documentation of the key routes/features
[ ] .env example file (with variable names, not actual secrets) in the repo
```

> ⚠️ Never share actual API keys over WhatsApp plain text. Use a password manager shared link (e.g., Bitwarden Send) or a private encrypted note.

---

### Phase 8: After Launch

**Week 1:**
- Monitor for any production bugs (Render logs, MongoDB Atlas metrics)
- Fix any critical issues immediately (no charge if within original scope)
- Confirm client has tested all main flows in production

**Month 1:**
- Gather feedback from actual users
- Note any UX confusion points
- Plan v1.1 improvements

**Ongoing:**
- Offer a monthly retainer for bug fixes, small features, and monitoring
- Pricing: ₹5,000–₹10,000/month depending on complexity
- Always recommend maintaining dev + production environments separately

---

---

## Quick Reference — What Every Project Needs From the Client

| Item | Business Website | Ecommerce | Custom App |
|---|---|---|---|
| Business name + logo | ✅ | ✅ | ✅ |
| Contact details | ✅ | ✅ | ✅ |
| Photos of business/products | ✅ | ✅ | — |
| Services / product list | ✅ | ✅ | — |
| Domain + hosting account | ✅ | ✅ | ✅ |
| Payment gateway account | — | ✅ | If payments needed |
| Written testimonials | Optional | Optional | — |
| Detailed feature scope doc | — | — | ✅ Required |
| Bank account for KYC | — | ✅ | If payments needed |
| Shipping policy (written) | — | ✅ | — |
| Return/refund policy | — | ✅ | — |
| Admin user credentials decided | — | — | ✅ |

---

## What Gets You Stuck (Common Beginner Mistakes)

| Mistake | Impact | Fix |
|---|---|---|
| Starting without written scope | Endless free changes demanded | Always write and confirm scope first |
| Client delaying content delivery | Project stalls for weeks | Set a content deadline in the agreement |
| Hosting under your personal account | Chaos at scale | Always client's name, always |
| Sharing API keys over WhatsApp | Security risk | Use Bitwarden Send or encrypted notes |
| No test purchase before ecommerce launch | Payment issues on day 1 | Always test full checkout before launch |
| Using test Razorpay keys in production | Payments fail silently | Checklist: switch to live keys before launch |
| No .env file — hardcoding secrets in code | Security breach if repo is public | Use .env for all secrets, add .env to .gitignore |
| Not collecting testimonial right after delivery | Missed social proof | Ask within 48 hours of launch — enthusiasm is highest |
| Not setting up Google Search Console | Site takes longer to appear on Google | Submit sitemap within 1 week of launch |

---

*Keep this document updated as you complete more projects and discover what works in your market.*
