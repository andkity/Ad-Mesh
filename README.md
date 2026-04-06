<div align="center">

# 🖥️ ScreenVault

### The DOOH Marketplace

**Turn any screen into a revenue stream.**

[![Live Demo](https://img.shields.io/badge/demo-live-brightgreen?style=flat-square)](https://screenvault-eight.vercel.app)
[![Built with](https://img.shields.io/badge/built%20with-Next.js%20%2B%20Node-black?style=flat-square)](https://nextjs.org)
[![Status](https://img.shields.io/badge/status-active%20development-blue?style=flat-square)]()

<br />

<img src="public/screenshots/hero-landing.png" alt="ScreenVault Landing" width="800" />

</div>

---

## The Problem

There are **millions of idle screens** — in cafés, malls, gyms, offices, transit stations — displaying nothing, earning nothing.

Meanwhile, advertisers are desperate for **hyperlocal, high-attention placements** that aren't social media.

Nobody connects the two.

## The Product

**ScreenVault** is a two-sided marketplace for Digital Out-of-Home (DOOH) advertising:

- **Screen Owners** list their idle TVs, signage, and displays → start earning
- **Advertisers** discover, book, and run ads on relevant screens → reach real audiences
- **The Platform** handles matching, pricing, scheduling, delivery, and proof-of-play

Think: **Airbnb for attention.**

---

## What's In This Repo

| Layer | What's Included | Status |
|-------|----------------|--------|
| **Frontend** | Landing page, Dashboard UI, Listing flow, Marketplace browser | ✅ Complete |
| **Backend** | API structure, schemas, sanitized controllers | ✅ Sanitized |
| **Docs** | Architecture overview, system design | ✅ Included |
| **Screenshots** | Dashboard, Marketplace, Listing flow | ✅ Included |

### What's Intentionally NOT Included

> **Core marketplace logic, pricing engine, matching algorithms, and optimization systems are intentionally abstracted.**

This includes:

- 🔒 **Dynamic pricing engine** — demand-based, time-aware, quality-adjusted
- 🔒 **Screen matching algorithm** — advertiser-screen relevance scoring
- 🔒 **Slot optimization** — conflict resolution, yield management
- 🔒 **Trust & verification pipeline** — screen quality scoring, fraud detection
- 🔒 **Proof-of-play verification** — device heartbeats, video-based validation
- 🔒 **Billing & settlement** — multi-party transaction handling

These are the moat. They stay private.

---

## Screenshots

<div align="center">

| Dashboard | Marketplace | List a Screen |
|:---------:|:-----------:|:-------------:|
| <img src="public/screenshots/dashboard.png" width="280" /> | <img src="public/screenshots/marketplace.png" width="280" /> | <img src="public/screenshots/list-screen.png" width="280" /> |

</div>

---

## Tech Stack

| Component | Technology |
|-----------|-----------|
| Frontend | Next.js 16, React 19, TypeScript, Tailwind CSS v4, Framer Motion |
| Backend | Node.js, Express (sanitized) |
| Database | PostgreSQL (not included) |
| Caching | Redis (not included) |
| Device Layer | Android Player App (not included) |
| Deployment | Vercel (frontend), Fly.io (backend) |

---

## Quick Start

```bash
# Frontend
cd frontend
npm install
npm run dev
# → http://localhost:3000

# Backend (sanitized)
cd backend
npm install
npm run dev
# → http://localhost:4000
```

---

## Project Structure

```
dooh-marketplace-showcase/
├── frontend/
│   ├── src/app/
│   │   ├── page.tsx              # Landing page
│   │   ├── dashboard/page.tsx    # Owner dashboard
│   │   ├── list-screen/page.tsx  # Screen listing flow
│   │   ├── marketplace/page.tsx  # Advertiser browsing
│   │   ├── layout.tsx            # Root layout
│   │   └── globals.css           # Design system
│   └── ...
├── backend/
│   ├── server.js                 # Express entry
│   ├── api/
│   │   ├── controllers/          # Sanitized handlers
│   │   ├── models/               # Schema definitions
│   │   ├── routes/               # Route definitions
│   │   └── middleware/           # Auth (abstracted)
│   └── config/
├── public/screenshots/           # UI screenshots
├── docs/
│   └── architecture.md           # System design
└── README.md
```

---

## Architecture

See [`docs/architecture.md`](docs/architecture.md) for the full system design overview.

**High-level:**

```
┌─────────────┐     ┌──────────────┐     ┌─────────────────┐
│  Advertiser  │────▶│  Marketplace │────▶│  Pricing Engine  │
│    App       │     │     API      │     │  (proprietary)   │
└─────────────┘     └──────┬───────┘     └────────┬────────┘
                           │                       │
                    ┌──────▼───────┐     ┌────────▼────────┐
                    │   Screen     │────▶│   Device Layer   │
                    │   Registry   │     │  (Android App)   │
                    └──────────────┘     └─────────────────┘
                           │
                    ┌──────▼───────┐
                    │  Screen      │
                    │  Owner App   │
                    └──────────────┘
```

---

## Deploy

### Frontend (Vercel)

```bash
cd frontend
npx vercel --prod
```

Or connect the repo to [Vercel](https://vercel.com) and set the root directory to `frontend/`.

### Backend

```bash
cd backend
# Deploy to your preferred platform
# Fly.io, Railway, Render, etc.
```

---

## Why This Exists

This repo is a **showcase** — a window into a product that's being built for real.

It's meant to demonstrate:
- Product thinking (the problem is real, the market is massive)
- Engineering capability (clean code, modern stack, real architecture)
- Design taste (premium UI, thoughtful UX)
- Strategic thinking (knowing what to show and what to protect)

The full system includes an Android device player, real-time ingestion pipeline, operator tools, and more. Those stay behind closed doors.

---

<div align="center">

**Built by [Ankit Singhvi](https://github.com/ankitsinghvi)**

*Turning dead pixels into daily revenue.*

</div>
