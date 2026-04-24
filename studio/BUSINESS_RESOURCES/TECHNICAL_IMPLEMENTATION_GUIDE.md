# Nimbact — Technical Implementation Guide (Deep Dive)

**Purpose**: This document provides a step-by-step technical blueprint for every project tier. Use this to ensure your builds are consistent, scalable, and "Elite" in quality.

---

## 1. Starter Website (₹5k - ₹12k)
*The "Local Business Launch" Tier.*

### Implementation Strategy
*   **The Choice**: Use **WordPress + Gutenberg** for clients who want to edit text themselves. Use **Static HTML/CSS (Vite)** for clients who just want speed and zero maintenance.
*   **Hosting**: Always use **Hostinger Shared Hosting** (India Server). It is the best price-to-performance ratio for local clients.

### Step-by-Step Build
1.  **Preparation**:
    *   Compress all client images using **Squoosh.app** (Target: WebP, <150KB per image).
    *   Select a clean, modern typography pair (e.g., **Outfit** for headings, **Inter** for body).
2.  **Implementation (WordPress)**:
    *   Install **Blocksy** or **Astra** theme (Lightweight).
    *   **Plugins**: 
        *   *Fluent Forms*: For the contact form.
        *   *Join.chat*: For the floating WhatsApp button.
        *   *Site Kit by Google*: For easy Analytics connection.
3.  **The "Elite" Polish**:
    *   **Google Maps**: Don't just link to maps; embed the "Share > Embed Map" iframe.
    *   **Favicon**: Always generate a custom browser icon. Clients notice this.

### Common Pitfalls
*   🚩 **Plugin Bloat**: Never install more than 8 plugins on a Starter site. It kills speed.
*   🚩 **Stock Photos**: Avoid generic white-people stock photos for Kerala clients. Use local-looking high-quality stock or client photos.

---

## 2. Growth Website (₹12k - ₹25k)
*The "High-Performance Lead Gen" Tier.*

### Implementation Strategy
*   **The Choice**: **Next.js (Static Export)**. By exporting as static HTML, you can host it on **Vercel** or **Hostinger** for almost zero cost, and it loads instantly.
*   **Styling**: Use **Tailwind CSS**. It ensures the design is perfectly mobile-responsive and professional.

### Step-by-Step Build
1.  **SEO Architecture**:
    *   Set up a `SEO.tsx` component that dynamically generates `<title>` and `<meta description>` for every page.
    *   Create an `og-image.jpg` so when they share the link on WhatsApp, a beautiful card appears.
2.  **Conversion Engineering**:
    *   Add **Framer Motion** for "Fade Up" animations on sections as the user scrolls.
    *   Set up **Web3Forms** or **Resend** to send form submissions directly to the client's phone/email.
3.  **Analytics Setup**:
    *   Connect **Google Search Console** and submit the `sitemap.xml`.
    *   Set up **GA4 Event Tracking**: Track every time someone clicks the "WhatsApp" button to prove the site is working.

### Toolbox
*   **Lucide React**: For sleek, thin-line icons.
*   **Framer Motion**: For smooth, premium-feel transitions.

---

## 3. Ecommerce Store (₹15k - ₹35k)
*The "Digital Sales Engine" Tier.*

### Implementation Strategy
*   **The Choice**: **Shopify** (Recommended). The monthly $25 fee is worth it because the client handles their own support. If the budget is very low, use **WooCommerce**.
*   **Payments**: **Razorpay** is the standard for India. Ensure you assist the client with the "KYC" process, as it takes 3-5 days.

### Step-by-Step Build
1.  **The Catalog (Safety Limit)**:
    *   Upload the first 10 products. Ensure every product has **Alt Text** for SEO.
    *   Create "Collections" (e.g., "New Arrivals," "Best Sellers").
2.  **The Checkout Flow**:
    *   Customize the Shopify/Woo checkout colors to match the brand.
    *   Add a "WhatsApp for Support" link on the Order Confirmation page.
3.  **Shipping & Logistics**:
    *   Integrate **Shiprocket**. It allows the client to click one button to call a courier for pickup.

### Common Pitfalls
*   🚩 **Inventory Nightmare**: Never promise to upload 100+ products. Give the client a CSV template and show them how to "Bulk Upload."
*   🚩 **Slow Checkouts**: Don't use too many "App" scripts on Shopify; they slow down the most important part (the sale).

---

## 4. Custom System / MVP (₹60k+)
*The "Business Automation" Tier.*

### Implementation Strategy
*   **The Choice**: **Vite + React + Supabase**. 
*   **Database**: Supabase provides a hosted PostgreSQL database, Authentication, and File Storage out of the box.

### Step-by-Step Build
1.  **Database Design**:
    *   Create tables with **Row Level Security (RLS)**. This ensures User A cannot see User B's data.
2.  **Authentication**:
    *   Use **Supabase Auth** or **Clerk**. It handles "Forgot Password," "Email Verification," and "Social Login" (Google) automatically.
3.  **The Admin Dashboard**:
    *   Build a "Manager View" where the client can see a table of all entries, delete/edit data, and export to CSV.

### Toolbox
*   **Shadcn/UI**: The gold standard for modern dashboards.
*   **React Query**: To handle data fetching and "Loading States" professionally.

---

## 🛠️ The "Expert" Handoff Checklist
When you finish a project, provide a **"Nimbact Launch Kit"** (a single PDF):
1.  **Credentials**: All login details for Hosting, Domain, and CMS.
2.  **The 5-Minute Video**: A screen-recording (use Loom or OBS) showing the client how to change a price or an image.
3.  **The Renewal Date**: A clear calendar date for when they need to pay for hosting again.
4.  **Ownership Document**: A signed letter stating they own the code and assets.

---
*Nimbact · Professional. Direct. Built to Last.*
