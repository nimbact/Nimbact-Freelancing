# How to Setup Contact Form, Professional Email, and Calendly for FREE

This guide explains exactly how to connect the placeholders on your website to real, free services. Do this before you start accepting clients.

---

## 1. Setup the Contact Form (Using Web3Forms)

I have already updated your `App.jsx` code to handle real submissions. Now you just need to get the API key.

**Why this method?** It requires no backend server, it's 100% free, and emails go straight to your inbox.

**Steps:**
1. Go to [Web3Forms](https://web3forms.com/).
2. Click **"Create Access Key"** (It's free).
3. Enter your email address (the one where you want to receive client messages, e.g., `nimbact@gmail.com`).
4. Web3Forms will immediately email you an `Access Key` (it looks like a long string of letters and numbers).
5. Open your `src/App.jsx` file.
6. Scroll down to line `518` (inside the `handleSubmit` function).
7. Look for this line:
   ```javascript
   formData.append("access_key", "YOUR_ACCESS_KEY_HERE")
   ```
8. Replace `"YOUR_ACCESS_KEY_HERE"` with the actual key you received in your email.
9. Save the file. Your contact form now works! When someone fills it out, you will get an email instantly.

---

## 2. Setup `hello@nimbact.com` for FREE

You cannot get Google Workspace (Gmail with a custom domain) for free. It costs at least ₹150/month. But you **can** get a professional email completely free using **Zoho Mail**.

**Steps:**
1. Make sure you have purchased your domain (`nimbact.com` or `nimbact.in`).
2. Go to [Zoho Mail Pricing](https://www.zoho.com/mail/zohomail-pricing.html).
3. Scroll down past all the paid plans. Look for the small text that says **"Forever Free Plan"** (Up to 5 users, 5GB per user, web access only). Click "Sign Up Now".
4. Enter your domain name and follow their verification steps (you will need to add a TXT record to your domain's DNS settings where you bought the domain, like GoDaddy or Hostinger).
5. Once verified, create your email address: `hello@nimbact.com`.
6. You can now log into the Zoho Mail app on your phone or browser to check client emails for free.

**Alternative (Even easier, but you reply from Gmail):**
If you bought your domain on **Hostinger**, they usually provide 1 free email account with the domain. Just go to your Hostinger dashboard and click "Emails" to set it up!

---

## 3. Setup Calendly for "Book a 15-min call"

**Why this matters:** International or startup clients hate filling out forms. They prefer to just pick a time on your calendar.

**Steps:**
1. Go to [Calendly.com](https://calendly.com/) and sign up for the **Basic Free account**.
2. Connect it to your personal Google Calendar (so clients can't book you when you are busy at your day job!).
3. Create a single "Event Type" called: **"15 Minute Discovery Call"**.
4. Important: Under "When can people book this event?", restrict the hours to your evenings or weekends (e.g., Mon-Fri 7:00 PM - 9:00 PM, Sat 10:00 AM - 4:00 PM). This protects your day job hours.
5. Save the event and copy the link (e.g., `https://calendly.com/akshay-nimbact/15min`).
6. Open your `src/App.jsx` file.
7. Scroll down to the `Contact` component (around line `540`).
8. Replace the Calendly link:
   ```jsx
   <a href="https://calendly.com/YOUR_USERNAME" ...>
   ```
   with your actual URL.
9. Save the file.

---

### You are now ready for business.
Your site looks premium, your contact form works, your email is professional, and clients can book time directly on your calendar without interrupting your day job.
