# Architecture Overview

> This document describes the high-level system architecture of ScreenVault.  
> Implementation details of proprietary systems are intentionally omitted.

---

## System Overview

ScreenVault is a two-sided marketplace connecting screen owners with advertisers. The system handles the full lifecycle: onboarding screens, matching them with relevant advertisers, executing ad delivery, and verifying proof-of-play.

```
                           ┌──────────────────────────────────┐
                           │         ScreenVault Cloud        │
                           │                                  │
┌──────────┐    HTTPS      │  ┌───────────┐  ┌────────────┐  │     ┌──────────────┐
│  Owner   │──────────────▶│  │  Web App   │  │  REST API  │  │◀────│  Advertiser  │
│  (Web)   │               │  │ (Next.js)  │  │ (Express)  │  │     │   (Web)      │
└──────────┘               │  └─────┬─────┘  └──────┬─────┘  │     └──────────────┘
                           │        │                │        │
                           │        ▼                ▼        │
                           │  ┌─────────────────────────────┐ │
                           │  │       Service Layer          │ │
                           │  │                              │ │
                           │  │  ┌─────────┐ ┌───────────┐  │ │
                           │  │  │ Screen  │ │  Booking   │  │ │
                           │  │  │ Service │ │  Service   │  │ │
                           │  │  └────┬────┘ └─────┬─────┘  │ │
                           │  │       │             │        │ │
                           │  │  ┌────▼─────────────▼────┐   │ │
                           │  │  │   🔒 Marketplace      │   │ │
                           │  │  │      Engine           │   │ │
                           │  │  │  (pricing, matching,  │   │ │
                           │  │  │   optimization)       │   │ │
                           │  │  └───────────┬───────────┘   │ │
                           │  └──────────────│───────────────┘ │
                           │                 ▼                 │
                           │  ┌─────────────────────────────┐  │
                           │  │        Data Layer            │  │
                           │  │  PostgreSQL  │  Redis  │ S3  │  │
                           │  └─────────────────────────────┘  │
                           └──────────┬───────────────────────┘
                                      │
                                      │ gRPC / MQTT
                                      ▼
                           ┌──────────────────────┐
                           │    Device Layer       │
                           │  (Android Players)    │
                           │                       │
                           │  • Content sync       │
                           │  • Ad playback        │
                           │  • Heartbeat          │
                           │  • Proof-of-play      │
                           └──────────────────────┘
```

---

## Core Components

### 1. Web Application (Frontend)

| Aspect | Detail |
|--------|--------|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| Animations | Framer Motion |
| Deployment | Vercel (Edge) |

**Key pages:**
- **Landing** — Product marketing, social proof
- **Dashboard** — Real-time analytics for screen owners
- **List Screen** — Multi-step onboarding flow
- **Marketplace** — Discovery and booking for advertisers

### 2. API Layer (Backend)

| Aspect | Detail |
|--------|--------|
| Runtime | Node.js |
| Framework | Express |
| Auth | JWT + RBAC (abstracted) |
| Database | PostgreSQL |
| Caching | Redis |

**API surface (public):**
- `GET/POST /api/users` — User management
- `GET/POST/PUT /api/screens` — Screen CRUD
- `GET/POST /api/bookings` — Booking management

### 3. Marketplace Engine (🔒 Proprietary)

This is the core of ScreenVault. It handles:

- **Dynamic Pricing** — Real-time price computation based on demand, time, location, screen quality, and advertiser tier
- **Matching** — Relevance scoring between advertiser requirements and available screens
- **Slot Optimization** — Maximizing yield while resolving scheduling conflicts
- **Trust Scoring** — Quality and reliability scoring for screens based on verification data and historical performance

> *This component is not included in this repository.*

### 4. Device Layer (🔒 Not Included)

The Android-based player application that runs on physical screens:

- Receives scheduled content from the cloud
- Plays ads at the right time slots
- Sends heartbeat signals for monitoring
- Captures proof-of-play data
- Handles offline mode and content caching

> *This component is not included in this repository.*

---

## Data Flow

### Screen Onboarding

```
Owner submits screen
        │
        ▼
┌─────────────────┐
│  API validates   │
│  basic fields    │
└────────┬────────┘
         │
         ▼
┌─────────────────┐     ┌──────────────────┐
│  🔒 Verification │────▶│  🔒 Trust Score   │
│     Pipeline     │     │    Assignment     │
└────────┬────────┘     └──────────────────┘
         │
         ▼
┌─────────────────┐
│  Screen goes     │
│  LIVE            │
└─────────────────┘
```

### Booking Flow

```
Advertiser selects screen + dates
              │
              ▼
     ┌─────────────────┐
     │  Check slot      │
     │  availability    │
     └────────┬────────┘
              │
              ▼
     ┌─────────────────┐
     │  🔒 Compute      │
     │     price        │
     └────────┬────────┘
              │
              ▼
     ┌─────────────────┐
     │  Reserve slot    │
     │  atomically      │
     └────────┬────────┘
              │
              ▼
     ┌─────────────────┐
     │  Process payment │
     │  + confirm       │
     └────────┬────────┘
              │
              ▼
     ┌─────────────────┐
     │  Schedule        │
     │  creative → device│
     └─────────────────┘
```

---

## Infrastructure

```
┌──────────────────────────────────────────────┐
│                  Vercel Edge                  │
│            (Frontend + SSR)                   │
└──────────────────────┬───────────────────────┘
                       │
              ┌────────▼────────┐
              │   API Gateway   │
              │   (Rate Limit)  │
              └────────┬────────┘
                       │
         ┌─────────────┼─────────────┐
         ▼             ▼             ▼
   ┌──────────┐  ┌──────────┐  ┌──────────┐
   │  Screen  │  │ Booking  │  │  User    │
   │ Service  │  │ Service  │  │ Service  │
   └────┬─────┘  └────┬─────┘  └────┬─────┘
        │              │              │
        └──────────────┼──────────────┘
                       ▼
              ┌────────────────┐
              │   PostgreSQL   │
              │  + Redis Cache │
              └────────────────┘
```

**Key infrastructure decisions:**
- **Edge-first frontend** — SSR at the edge for performance
- **Stateless API** — Horizontal scaling via containerization
- **Event-driven device layer** — MQTT for real-time device communication
- **Multi-region ready** — Database and cache topology supports geo-distribution

---

## Security Model

| Layer | Approach |
|-------|----------|
| Authentication | JWT with short-lived access + refresh tokens |
| Authorization | Role-based (owner, advertiser, admin) + resource-scoped |
| API Protection | Rate limiting, input validation, CORS |
| Device Auth | Device-specific tokens with certificate pinning |
| Data | Encryption at rest (AES-256) + in transit (TLS 1.3) |

---

## What's Not Here (And Why)

| Component | Why It's Excluded |
|-----------|-------------------|
| Pricing Engine | Core competitive advantage — dynamic, multi-factor pricing |
| Matching Algorithm | Proprietary relevance scoring between ads and screens |
| Trust Scoring | Screen quality assessment and fraud detection pipeline |
| Device Player | Hardware-specific player app with DRM and offline support |
| Billing System | Multi-party settlement with escrow and dispute resolution |
| Analytics Pipeline | Real-time ingestion and aggregation of play data |

> These components represent years of domain-specific engineering.  
> They're the reason this isn't "just another CRUD app."

---

## Scale Targets

| Metric | Current | Target (12mo) |
|--------|---------|---------------|
| Active Screens | 2,400 | 25,000 |
| Monthly Impressions | 340M | 2B+ |
| Cities | 86 | 200+ |
| Uptime SLA | 99.5% | 99.9% |

---

<div align="center">

*This document is part of the ScreenVault showcase repository.*  
*For questions about architecture decisions, reach out to the maintainers.*

</div>
