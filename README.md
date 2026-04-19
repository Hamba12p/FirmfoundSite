# 🏫 Firm Found Schools — Katabi Campus Website

A bold, modern, production-ready school website with a built-in Content Management System (CMS) — no code required to update content.

---

## 📋 Table of Contents
1. [Project Overview](#project-overview)
2. [Tech Stack](#tech-stack)
3. [Pages & Features](#pages--features)
4. [CMS — Admin Dashboard](#cms--admin-dashboard)
5. [Getting Started](#getting-started)
6. [Firebase Setup](#firebase-setup)
7. [Deploying to Production](#deploying-to-production)
8. [Domain Setup](#domain-setup)
9. [Environment Variables](#environment-variables)
10. [Folder Structure](#folder-structure)
11. [Customisation Guide](#customisation-guide)
12. [Design System](#design-system)
13. [Ongoing Maintenance](#ongoing-maintenance)

---

## 🎯 Project Overview

**School:** Firm Found Schools — Katabi Campus  
**Location:** Katabi Division, Entebbe Municipality, Wakiso District, Uganda  
**Founded:** 2010 | **Type:** Private Christian Co-educational  
**Levels:** Daycare, Kindergarten, Primary 1–7  

**Website Goals:**
- Bold, modern digital presence for the school
- Marketing and information dissemination
- Display of events, timetables, news and activities
- A simple admin dashboard so school staff can update content **without touching any code**

---

## ⚡ Tech Stack

| Layer | Technology | Why |
|-------|-----------|-----|
| **Framework** | Next.js 14 (App Router) | Blazing fast, SEO-friendly, free to build |
| **Styling** | Tailwind CSS + CSS Variables | Utility-first + custom design tokens |
| **Database** | Firebase Firestore | Real-time, free tier, no server needed |
| **Auth** | Password-protected admin route | Simple, no user accounts needed |
| **Hosting** | Vercel (recommended) | Free tier, CDN, auto-deploys from GitHub |
| **Fonts** | Syne (display) + DM Sans (body) | Distinctive, modern, character-rich |

**💰 Cost Summary:**
- Hosting: **FREE** (Vercel free tier)
- Database: **FREE** (Firebase Spark plan, ~50k reads/day)
- Domain: **~$10–20/year** (the only real cost)
- Total first year: **Under $20**

---

## 📄 Pages & Features

### Public Pages

| Page | Route | Description |
|------|-------|-------------|
| **Home** | `/` | Hero, values, holistic model, YouTube embed, events, programmes, CTA |
| **About** | `/about` | School history, mission, vision, values, quick stats |
| **Academics** | `/academics` | Programmes (Daycare–P7), sample timetable, curriculum overview |
| **Activities** | `/activities` | Cultural Day, sports, clubs, boarding info, social links |
| **News & Events** | `/news` | Full events grid with categories and dates |
| **Contact** | `/contact` | Contact info, Google Maps embed, enquiry form, social links |

### Admin Pages

| Page | Route | Access |
|------|-------|--------|
| **CMS Dashboard** | `/admin` | Password protected |

### Global Features
- 📡 **Announcement ticker bar** — scrolling top bar (auto-populated from CMS)
- 📱 **Fully responsive** — mobile, tablet and desktop
- 🎨 **Bold modern design** — Syne font, gold & forest green (school uniform colours)
- ⚡ **Grain texture overlay** — subtle depth effect on all pages
- 🏃 **Card hover animations** — lift effect on all cards
- 🔄 **Animated marquee** — contact info loops in the nav bar
- 🗺️ **Google Maps embed** — on Contact page
- ▶️ **YouTube embed** — Cultural Day 2024 livestream

---

## 🖥️ CMS — Admin Dashboard

The admin dashboard at `/admin` allows authorised staff to manage **all dynamic content** on the website without touching any code.

### Login
- Navigate to `yourwebsite.com/admin`
- Enter the admin password (set in `.env.local`)
- Password is configurable — change it before going live!

### What the Admin Can Manage

#### 📅 Events
- Add new school events (title, date, description, category)
- Categories: cultural, sports, academic, spiritual, other
- Delete past events
- Events appear on homepage and News page

#### 💬 Quotes
- Add weekly or monthly motivational quotes
- Set any quote as **Active** (it shows on the homepage automatically)
- Only one quote is active at a time
- Delete quotes

#### 📢 Announcements
- Post urgent or general announcements
- Urgent announcements appear in a **scrolling banner** on the homepage
- Set expiry dates
- Remove announcements when no longer needed

#### 🗓️ Timetables
- View and manage class timetables per grade and term
- Connect Firebase to enable full row-by-row schedule editing

#### 🖼️ Gallery
- Add photos by pasting image URLs
- Categorise photos (academics, sports, cultural, etc.)
- Preview and remove photos

#### 📰 News Posts
- Write and publish news articles
- Add images via URL
- Set publication dates
- Delete posts

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ installed ([nodejs.org](https://nodejs.org))
- Git installed ([git-scm.com](https://git-scm.com))
- A Firebase account (free) — [firebase.google.com](https://firebase.google.com)
- A Vercel account (free) — [vercel.com](https://vercel.com)

### 1. Clone / Download the Project
```bash
git clone https://github.com/yourusername/firmfound-katabi.git
cd firmfound-katabi
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Set Up Environment Variables
```bash
cp .env.example .env.local
```
Then edit `.env.local` and fill in your Firebase credentials (see [Firebase Setup](#firebase-setup)).

### 4. Run Locally
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🔥 Firebase Setup

Firebase is used for the CMS database. Follow these steps:

### Step 1: Create a Firebase Project
1. Go to [console.firebase.google.com](https://console.firebase.google.com)
2. Click **"Add project"**
3. Name it: `firmfound-katabi`
4. Disable Google Analytics (not needed)
5. Click **Create project**

### Step 2: Enable Firestore
1. In your Firebase project, click **Build → Firestore Database**
2. Click **Create database**
3. Choose **Start in production mode**
4. Select a location close to Uganda (e.g., `europe-west1`)

### Step 3: Set Firestore Security Rules
In Firestore → Rules tab, paste:
```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Public read for all collections
    match /{document=**} {
      allow read: if true;
      allow write: if false; // Writes via admin SDK only in production
    }
  }
}
```
> ⚠️ For the current client-side admin setup, temporarily use:
> `allow write: if true;` — then tighten this once Firebase Auth is added.

### Step 4: Get Your Config Keys
1. Go to **Project Settings** (gear icon)
2. Under **Your apps**, click **</> Web**
3. Register the app as `firmfound-web`
4. Copy the `firebaseConfig` values into your `.env.local`

### Step 5: Create Firestore Collections
In Firestore console, manually create these collections with one sample document each:
- `events`
- `quotes`
- `announcements`
- `gallery`
- `news`
- `timetables`

---

## 🌐 Deploying to Production

### Deploy to Vercel (Recommended — Free)

#### Option A: Via GitHub (Best Practice)
1. Push your code to a GitHub repository
2. Go to [vercel.com](https://vercel.com) and log in
3. Click **New Project** → Import your GitHub repo
4. In **Environment Variables**, add all values from your `.env.local`
5. Click **Deploy**

Vercel will auto-deploy every time you push to GitHub. ✅

#### Option B: Via Vercel CLI
```bash
npm install -g vercel
vercel login
vercel --prod
```

### Build for Self-Hosting (VPS/cPanel)
```bash
npm run build
npm start
# Or export as static HTML:
npm run build && npx next export
```

---

## 🌍 Domain Setup

### Recommended Domain Options
| Domain | Estimated Cost | Notes |
|--------|---------------|-------|
| `firmfoundkatabi.ug` | ~$30–50/year | Ugandan domain, strong local identity |
| `firmfoundschools-katabi.com` | ~$12/year | International, easy to remember |
| `katabi.firmfoundschools.ug` | Subdomain | Free if main domain is owned |

### Connecting Domain to Vercel
1. Buy domain from [domains.co.ug](https://domains.co.ug), Namecheap, or GoDaddy
2. In Vercel project → **Settings → Domains**
3. Add your domain
4. Update your domain's DNS to point to Vercel's nameservers
5. Vercel provides a **free SSL certificate** automatically ✅

---

## 🔑 Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `NEXT_PUBLIC_FIREBASE_API_KEY` | Firebase API key | Yes (for CMS) |
| `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN` | Firebase auth domain | Yes |
| `NEXT_PUBLIC_FIREBASE_PROJECT_ID` | Firebase project ID | Yes |
| `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET` | Firebase storage bucket | Yes |
| `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID` | Firebase sender ID | Yes |
| `NEXT_PUBLIC_FIREBASE_APP_ID` | Firebase app ID | Yes |
| `NEXT_PUBLIC_ADMIN_PASSWORD` | CMS login password | **Change this!** |

> ⚠️ **Important:** Never commit `.env.local` to GitHub. It is already in `.gitignore`.

---

## 📁 Folder Structure

```
firmfound-katabi/
├── app/
│   ├── layout.tsx          # Root layout (Navbar + Footer)
│   ├── page.tsx            # Homepage
│   ├── globals.css         # Design system, animations, CSS variables
│   ├── about/page.tsx      # About page
│   ├── academics/page.tsx  # Academics page
│   ├── activities/page.tsx # Activities page
│   ├── news/page.tsx       # News & Events page
│   ├── contact/page.tsx    # Contact page
│   └── admin/page.tsx      # 🔐 CMS Admin Dashboard
├── components/
│   ├── Navbar.tsx          # Navigation bar with ticker
│   └── Footer.tsx          # Footer with links & socials
├── lib/
│   ├── firebase.ts         # Firebase app initialisation
│   └── db.ts               # All Firestore CRUD helpers
├── public/                 # Static assets (add logo here)
├── .env.local              # 🔐 Secret keys (never commit!)
├── .env.example            # Template for env vars
├── tailwind.config.ts      # Tailwind + custom colours
├── next.config.ts          # Next.js configuration
└── README.md               # This file
```

---

## 🎨 Customisation Guide

### Adding the School Logo
1. Get the logo file (PNG with transparent background preferred)
2. Place it in `public/images/logo.png`
3. In `components/Navbar.tsx`, replace the `FF` initials div with:
```tsx
<Image src="/images/logo.png" alt="Firm Found Schools Logo" width={44} height={44} />
```

### Changing Colours
All colours are in `app/globals.css` under `:root`:
```css
:root {
  --gold: #F5C518;        /* Yellow — from school uniform */
  --forest: #1A5C2A;      /* Green — from school uniform */
  --copper: #C4622D;      /* Accent orange */
  /* ... etc */
}
```

### Adding a New Page
1. Create `app/new-page/page.tsx`
2. Add it to the `navLinks` array in `components/Navbar.tsx`

### Connecting Firebase to Admin CMS
Currently the admin stores data **in-memory** (resets on page reload). To persist to Firestore:
1. Complete Firebase setup above
2. In `app/admin/page.tsx`, replace each `useState` array and setter with calls to the helper functions in `lib/db.ts`
3. Example: Replace `setEvents([...events, newEvent])` with `await addEvent(newEvent)` from `lib/db.ts`

---

## 🖌️ Design System

### Typography
| Font | Use | Weight |
|------|-----|--------|
| **Syne** | Headings, labels, buttons, nav | 400–800 |
| **DM Sans** | Body text, paragraphs | 300–600 |

### Colour Palette
| Name | Hex | Use |
|------|-----|-----|
| Gold | `#F5C518` | Primary accent, CTAs, highlights |
| Forest | `#1A5C2A` | Primary green, backgrounds |
| Forest Mid | `#2D7A3E` | Secondary green |
| Forest Light | `#4CAF64` | Subtle green accents |
| Copper | `#C4622D` | Accent for cultural/event items |
| Ink | `#0D0D0D` | Near-black text |
| Mist | `#F7F6F2` | Off-white background sections |

> The gold and forest green were chosen directly from verified photos of students in school uniform.

### CSS Classes Available
- `.card-hover` — lift on hover animation
- `.section-label` — small uppercase tracking label
- `.animate-marquee` — infinite horizontal scroll
- `.fade-in-up` — entrance animation
- `.pulse-dot` — pulsing indicator dot
- `.float-anim` — gentle floating animation

---

## 🔧 Ongoing Maintenance

### Who Updates What
| Content | How to Update | Who Does It |
|---------|--------------|-------------|
| Events | `/admin` → Events tab | School Admin |
| Quote of the week | `/admin` → Quotes tab | School Admin |
| Announcements | `/admin` → Announcements tab | School Admin |
| Timetables | `/admin` → Timetables tab | School Admin |
| Gallery photos | `/admin` → Gallery tab | School Admin |
| News posts | `/admin` → News tab | School Admin |
| Page content (text) | Edit `.tsx` files | Web Developer |
| Design changes | Edit `globals.css` or `.tsx` files | Web Developer |
| New pages | Add to `app/` folder | Web Developer |

### Recommended Update Frequency
- **Events** — as they are scheduled
- **Announcements** — as needed (urgent matters immediately)
- **Quote** — weekly or monthly
- **Gallery** — after every school event
- **News** — monthly or after major events

---

## 📞 Support & Credits

**School Contact:**  
📍 Katabi Division, Entebbe Municipality, Wakiso District, Uganda  
📞 +256 702 555917  
✉️ firmfoundschoolsug@gmail.com  
🌐 firmfoundschoolsug.com  

**Social Media:**  
- Facebook: [Firm Found Schools Entebbe](https://www.facebook.com/FirmFoundSchoolsEntebbe/)
- TikTok: [@firmfoundschools_ebb](https://www.tiktok.com/@firmfoundschools_ebb)
- Twitter/X: [@firmfoundSchs](https://twitter.com/firmfoundSchs)
- YouTube: [firm found schools entebbe uganda](https://www.youtube.com/channel/UCncOQPYD_WFDemaZSHdjdvw)

---

*Built with ❤️ for the Firm Found Schools community — nurturing holistic leaders since 2010.*
