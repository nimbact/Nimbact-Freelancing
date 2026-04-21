# Nimbact — Hosting, Domain, Security & Ownership Transfer Guide
### For: Akshay | Solo Full-Stack Developer | Kerala, India
### Last Updated: 2026

---

## PART 1 — DOMAINS

---

### What Is a Domain and Who Should Own It

A domain is the website address — e.g. `sunrisedental.in` or `ironforgegym.com`.

**Rule #1: The domain must always be registered in the CLIENT'S name (The Ultimate Owner).**

Never register a client's domain under your own account. If the relationship breaks down, they lose their business identity. 

**Professional Standard (The Generic Admin Strategy):**
Instead of using the owner's personal email (e.g., `doctor123@gmail.com`), create or use a dedicated **Business Admin Email** (e.g., `admin.clinicname@gmail.com`). This ensures:
- **Business Continuity**: The account isn't tied to a personal inbox.
- **Privacy**: The owner's personal data stays separate from business infrastructure.
- **Easy Handoff**: You hand over one master login that controls all business tech.

---

### Where to Register Domains

| Registrar | Best For | Notes |
|---|---|---|
| **GoDaddy India** | Most clients recognize the name | Slightly pricier, good support |
| **Namecheap** | Best value, clean UI | Recommended for tech-aware clients |
| **Hostinger India** | If also hosting with them | Bundled deals available |
| **Google Domains (via Squarespace)** | Clean, reliable | Good for international clients |
| **BigRock** | Indian clients, INR billing | Decent, widely used in India |

**Recommended default:** Namecheap for most projects. GoDaddy if the client insists on a known brand.

---

### Domain Pricing Reference (Annual)

| Extension | Approx Cost | When to Use |
|---|---|---|
| `.com` | ₹800–₹1,200/yr | Default for most businesses |
| `.in` | ₹600–₹900/yr | India-specific local businesses |
| `.co.in` | ₹500–₹700/yr | Budget option for local shops |
| `.net` | ₹900–₹1,300/yr | If .com is taken |
| `.io` | ₹3,000–₹5,000/yr | Startups and tech products only |

**Important:** First-year pricing is often heavily discounted. Warn clients that renewal rates are higher — typically 2x to 3x the first-year price. Do this before they pay, not after.

---

### How to Set Up the Domain for the Client

**Option A — Client creates the account themselves (Preferred)**
1. Walk them through registrar signup on a call or via WhatsApp screen share
2. They enter their own name, email, and payment details
3. You get access as a technical contact or they share login temporarily
4. After project completion, change password back — client owns it fully

**Option B — You register under your account temporarily**
- Only do this if the client is completely non-technical and cannot manage it
- Transfer the domain to their account immediately after launch
- Document this in your contract as a required step
- Never leave a client's domain under your account long-term

---

### Domain Best Practices

- Always recommend `.com` first — it's the most trusted globally
- If `.com` is taken, try `.in` before suggesting unusual extensions
- Recommend 2-year registration upfront — it's cheaper and avoids forgetting renewal
- Enable **auto-renew** on the client's account from day one
- Enable **domain lock / transfer lock** to prevent accidental transfers
- Enable **WHOIS privacy** (usually free on Namecheap) — hides their personal contact details from public WHOIS lookup

---

## PART 2 — HOSTING

---

### Types of Hosting — What to Use When

| Type | Best For | Monthly Cost |
|---|---|---|
| **Shared Hosting** | WordPress sites, small businesses | ₹100–₹300/month |
| **VPS Hosting** | Custom apps, medium traffic | ₹500–₹2,000/month |
| **Managed WordPress Hosting** | WordPress-only, performance focused | ₹300–₹800/month |
| **Cloud Hosting (Vercel/Netlify)** | React / Next.js static sites | Free–₹500/month |
| **Render / Railway** | Node.js / MERN backend | Free–₹800/month |

---

### Recommended Hosting by Project Type

#### WordPress Business Website
**Host:** Hostinger Business or SiteGround Startup

- Hostinger Business Plan: ~₹200–₹250/month (renews higher)
- SiteGround Startup: ~₹300–₹400/month (more reliable, better support)
- Both include free SSL, 1-click WordPress install, daily backups

**Setup steps:**
1. Client creates Hostinger/SiteGround account in their name
2. Purchase hosting plan
3. Point domain DNS to hosting nameservers
4. Install WordPress via control panel
5. Install theme and build
6. Hand over WordPress admin credentials at launch

---

#### Next.js / React Static Site
**Host:** Vercel (best option, purpose-built for Next.js)

- Free tier is sufficient for most small business sites
- Paid plan: ~$20/month if needed for more bandwidth
- Deploy directly from GitHub — zero server management
- Auto HTTPS, global CDN, instant deployments

**Setup steps:**
1. Create Vercel account in client's name (or transfer project after build)
2. Connect GitHub repo
3. Add custom domain in Vercel dashboard
4. Vercel auto-provisions SSL certificate

---

#### MERN Stack Application
**Frontend:** Vercel
**Backend:** Render or Railway
**Database:** MongoDB Atlas (free tier for MVPs)

| Service | Free Tier | Paid |
|---|---|---|
| Vercel (frontend) | Yes — sufficient for most | $20/month |
| Render (backend) | Yes — spins down after 15min idle | $7/month for always-on |
| Railway (backend) | $5 credit/month free | $5–$20/month |
| MongoDB Atlas | 512MB free | $9/month for 2GB |

**For production client projects:** Use Render paid ($7/month) or Railway so the backend doesn't sleep. Explain this cost to the client upfront.

---

#### Shopify Store
Shopify is fully managed — no separate hosting needed.

| Plan | Cost | When |
|---|---|---|
| Basic | $29/month (~₹2,400) | Starting stores |
| Shopify | $79/month (~₹6,600) | Growing stores with more staff |
| Advanced | $299/month | High-volume stores |

**Important:** This is the client's ongoing cost paid directly to Shopify. Make this crystal clear before they agree to a Shopify build. Some clients think they pay you once and it's done — it's not.

---

### Hosting Account Ownership Rule

Same as domains — **always in the client's name.**

If you set it up under your account for convenience:
- Create a sub-account or client account under their email
- Transfer access before launch
- Remove your own admin access after handoff if they prefer

---

### DNS Configuration — What You Need to Know

DNS connects the domain to the hosting. You will do this on every project.

**Common DNS records you'll set:**

| Record | Purpose | Example |
|---|---|---|
| `A Record` | Points domain to server IP | `@ → 145.14.50.1` |
| `CNAME` | Points subdomain to another domain | `www → yoursite.vercel.app` |
| `MX Record` | Email routing | Set by Google Workspace / Zoho |
| `TXT Record` | Domain verification | Used by Google, Facebook, etc. |
| `NS Record` | Nameserver — controls all DNS | Set at registrar level |

**Propagation:** DNS changes take 15 minutes to 48 hours to go live globally. Tell this to the client so they don't panic.

---

## PART 3 — SSL / HTTPS (Security)

---

### What SSL Is and Why It Matters

SSL (Secure Sockets Layer) is what gives a site the padlock icon and `https://` prefix. It encrypts data between the browser and the server.

**Why it matters for your clients:**
- Google ranks HTTPS sites higher than HTTP
- Browsers show "Not Secure" warning on HTTP sites — kills trust immediately
- Required for any site taking payments or form submissions
- WhatsApp link previews work better on HTTPS sites

**Rule:** Every site you launch must have HTTPS. No exceptions.

---

### How to Get SSL — By Hosting Type

| Hosting | How to Get SSL | Cost |
|---|---|---|
| Hostinger | One-click in control panel (Let's Encrypt) | Free |
| SiteGround | Auto-provisioned on setup | Free |
| Vercel | Auto-provisioned when you add domain | Free |
| Render | Auto-provisioned | Free |
| cPanel hosting | Let's Encrypt via cPanel SSL section | Free |
| Custom VPS | Install Certbot manually | Free |

**Let's Encrypt** is the free SSL standard used by most modern hosts. It auto-renews every 90 days. You never need to pay for SSL on standard projects.

**Only pay for SSL if:**
- Client needs an Extended Validation (EV) certificate (banks, large enterprises)
- Wildcard SSL needed for multiple subdomains on VPS

---

### SSL Checklist After Setup

- [ ] `https://` loads correctly
- [ ] `http://` redirects to `https://` automatically (set 301 redirect)
- [ ] `www` redirects to non-www or vice versa (pick one, stay consistent)
- [ ] No mixed content warnings (check browser console)
- [ ] SSL certificate expiry date noted (should auto-renew)

---

## PART 4 — SECURITY BASICS

---

### WordPress Security (Most Common Attack Target)

WordPress powers 40%+ of the web — which means it's the most targeted platform. These steps are non-negotiable for every WordPress site you deliver.

**Essential Security Checklist:**

- [ ] Install **Wordfence** (free) — firewall + malware scanner
- [ ] Change default login URL from `/wp-admin` to something custom (Wordfence does this)
- [ ] Use a strong admin password — minimum 16 characters, mixed case + numbers
- [ ] Do NOT use `admin` as the username — delete it, create a new admin user
- [ ] Enable two-factor authentication on admin account
- [ ] Disable XML-RPC if not needed (Wordfence handles this)
- [ ] Install **UpdraftPlus** for automated backups to Google Drive
- [ ] Keep WordPress core, themes, and plugins updated
- [ ] Delete unused themes and plugins — they're attack vectors
- [ ] Set file permissions correctly: folders 755, files 644

**Plugins to install on every WordPress project:**
1. **Wordfence Security** — firewall and malware scanning
2. **UpdraftPlus** — automated backups
3. **WP Super Cache or LiteSpeed Cache** — performance
4. **Yoast SEO** — SEO basics
5. **WPForms Lite** — contact forms with spam protection

---

### General Security for All Projects

**Passwords:**
- Use a password manager — Bitwarden (free) or 1Password
- Never reuse passwords across client accounts
- Never store passwords in WhatsApp chats or plain text files

**Environment Variables:**
- Never commit API keys, database passwords, or secret tokens to GitHub
- Use `.env` files locally and environment variable settings on Vercel/Render
- Add `.env` to `.gitignore` on every project

**Backups:**
- WordPress: UpdraftPlus to Google Drive, weekly automated backups
- MERN apps: MongoDB Atlas auto-backup (enabled on paid plans), export manually on free tier
- Static sites: Source code on GitHub is your backup — no server files to lose

**Database:**
- MongoDB Atlas: Enable IP Whitelist — only allow your server's IP to connect
- Never expose your database publicly
- Use strong, randomly generated passwords for DB users

---

### MERN Stack Security Checklist

- [ ] Use `helmet.js` middleware — sets secure HTTP headers
- [ ] Use `express-rate-limit` — prevents brute force attacks
- [ ] Validate and sanitize all user inputs (never trust client-side data)
- [ ] Use `bcrypt` for password hashing — minimum 10 salt rounds
- [ ] Use `jsonwebtoken` with short expiry + refresh token pattern
- [ ] Store JWT secret in environment variables, not in code
- [ ] Use HTTPS on all API endpoints (Render/Railway handles this)
- [ ] Enable CORS only for your frontend domain, not `*`
- [ ] Never log sensitive data (passwords, tokens) to console in production

---

## PART 5 — OWNERSHIP TRANSFER

---

### What Full Ownership Means

When you hand over a project, the client must receive:

1. Domain account access (registrar login or transfer to their account)
2. Hosting account access (their own account, or admin credentials)
3. WordPress admin login (or CMS credentials)
4. Source code (GitHub repo access or ZIP file)
5. All third-party tool logins (Google Analytics, Search Console, email service, etc.)
6. SSL certificate (auto-managed by host, but confirm it's on their account)
7. Any API keys used in the project

---

### The Handoff Process — Step by Step

**Step 1: Final payment first**
Do not begin handoff until Invoice #2 is cleared. Your source code and credentials are your leverage. This is stated in your contract — enforce it calmly.

> *"Once the final payment clears, I'll send over everything in a structured handoff document. Usually takes about 30 minutes to walk through together."*

**Step 2: Prepare the Handoff Document**
Create a simple Google Doc for each client:

```
PROJECT HANDOFF — [Client Business Name]
Date: [Date]
Developer: Akshay | Nimbact

DOMAIN
Registrar: Namecheap
Login Email: [client email]
Domain: clientbusiness.com
Renewal Date: [date]
Auto-renew: Enabled

HOSTING
Provider: Hostinger
Login Email: [client email]
Control Panel: https://hpanel.hostinger.com
Plan: Business
Renewal Date: [date]

WEBSITE
Platform: WordPress
Admin URL: https://clientbusiness.com/wp-admin
Admin Username: [username]
Admin Password: [password]
(Change this after receiving it)

DATABASE (if applicable)
Provider: MongoDB Atlas
Login Email: [client email]
Project: [project name]

GOOGLE SERVICES
Google Analytics: [property ID]
Google Search Console: [verified]

OTHER TOOLS
[List any other services — email, WhatsApp API, etc.]

SUPPORT
For questions or changes after launch:
WhatsApp: +91 90745 92275
Email: nimbact@gmail.com
Monthly maintenance available from ₹2,000/month
```

**Step 3: Walk Through It Together**
Book a 30-minute call (Google Meet or WhatsApp video). Go through every item live. Confirm they can log in to each account. This prevents "I can't access my website" messages 3 months later.

**Step 4: Change Sensitive Passwords**
After the call, ask the client to:
- Change their WordPress admin password
- Change their hosting control panel password
- Change their domain registrar password

This ensures you no longer have access unless they explicitly share it again for support.

**Step 5: Remove Your Own Access**
If you were added as an admin or collaborator:
- Remove yourself from WordPress admin
- Remove yourself from Vercel team (if applicable)
- Remove yourself from Google Analytics (unless they want you to stay for maintenance)

This is the professional thing to do and actually builds more trust — it signals you're not holding anything over them.

---

### Source Code Handover

**For WordPress sites:**
- Source code is WordPress itself — no custom code to hand over usually
- Export the site using **All-in-One WP Migration** plugin as a backup ZIP
- Hand over that ZIP file via Google Drive

**For Next.js / React sites:**
- Share the GitHub repository (transfer ownership or add them as owner)
- Also provide a ZIP of the final build via Google Drive

**For MERN apps:**
- Transfer the GitHub repository to their GitHub account
- Provide `.env.example` file showing all environment variables needed
- Document the deployment process in a README

---

### What to Do When Client Wants to Move to Another Developer

This will happen eventually. Handle it professionally:

> *"No problem. I'll prepare a full handoff document. Once your outstanding balance is cleared, I'll transfer everything and make sure the new developer has everything they need."*

Then do exactly that. Your reputation is built on how you behave when business ends, not just when it starts. A graceful handoff often leads to referrals even from departing clients.

---

## PART 6 — HOSTING COST GUIDE FOR CLIENTS

---

### What to Tell Clients About Ongoing Costs

Be upfront about this in discovery. Never let a client be surprised by costs after you've been paid.

**Script:**
> *"Beyond my one-time fee, there are two small ongoing costs you pay directly — your domain renewal (around ₹800–₹1,200 per year) and your hosting (around ₹150–₹300 per month depending on the plan). I'll help you set up both in your name and find the most cost-effective option."*

---

### Typical Annual Cost Summary for a Standard WordPress Site

| Item | First Year | Renewal |
|---|---|---|
| Domain (.com) | ₹800 | ₹1,000/yr |
| Hostinger Business | ₹2,400 (₹200/mo) | ₹4,800/yr |
| SSL Certificate | Free | Free |
| Email (Google Workspace) | ₹1,080/yr | ₹1,080/yr |
| **Total Approx.** | **₹4,280** | **₹6,880/yr** |

For a Next.js site on Vercel free tier, hosting is ₹0 — just the domain cost applies.

**Warn about renewal shock:** Many hosts offer first-year prices as low as ₹99–₹199/month, which jump to ₹400–₹600/month on renewal. Hostinger is known for this. Tell clients during onboarding so it's never a surprise.

---

## PART 7 — QUICK REFERENCE CHECKLISTS

---

### Pre-Launch Checklist (Every Project)

- [ ] Domain registered in client's name
- [ ] Hosting account in client's name
- [ ] SSL certificate active and auto-renewing
- [ ] www and non-www redirect working
- [ ] Mobile responsiveness tested on 3 devices
- [ ] Page speed tested (Google PageSpeed Insights — aim for 85+ mobile)
- [ ] Contact form tested and working
- [ ] WhatsApp button working and linking to correct number
- [ ] Google Analytics installed
- [ ] Google Search Console verified
- [ ] All images compressed (WebP format preferred)
- [ ] Meta titles and descriptions set on all pages
- [ ] Favicon uploaded
- [ ] 404 page configured
- [ ] Privacy policy page added (basic, required for GDPR/Indian law compliance)

---

### Handoff Checklist

- [ ] Final payment received
- [ ] Handoff document prepared
- [ ] 30-minute walkthrough call done
- [ ] Client confirmed access to domain account
- [ ] Client confirmed access to hosting account
- [ ] Client confirmed access to WordPress/CMS
- [ ] Source code handed over (GitHub or ZIP)
- [ ] All third-party tool logins shared
- [ ] Client changed all passwords
- [ ] Your admin access removed
- [ ] Maintenance offer made and noted

---

### Security Checklist (WordPress)

- [ ] Wordfence installed and configured
- [ ] Admin username is NOT "admin"
- [ ] Strong admin password set
- [ ] Login URL changed from default /wp-admin
- [ ] Two-factor authentication enabled
- [ ] UpdraftPlus installed — weekly backups to Google Drive
- [ ] All unused themes and plugins deleted
- [ ] WordPress core updated to latest version
- [ ] HTTPS enforced with redirect

---

## PART 8 — DOMAIN & HOSTING RECOMMENDATIONS SUMMARY

---

| Use Case | Domain | Hosting |
|---|---|---|
| WordPress business site | Namecheap | Hostinger Business or SiteGround |
| Next.js / React static site | Namecheap | Vercel (free tier) |
| Shopify store | Via Shopify or Namecheap | Shopify (included) |
| MERN full stack app | Namecheap | Vercel (frontend) + Render (backend) + MongoDB Atlas |
| High traffic / performance critical | Namecheap | DigitalOcean or AWS (quote separately) |

---

*Nimbact · Kerala, India · nimbact@gmail.com · wa.me/919074592275*
