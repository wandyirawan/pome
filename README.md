# Pome → Pomegranate Reference Head

> *From the Spanish "pome" (pomegranate) + Granate (body/CMS). This is a **sample implementation** of a Pomegranate Head.*

**Pomegranate** = **Pome** (Reference Frontend) + **Granate** (CMS API) + **Mangosteen** (Auth) + **Salak** (Inventory).

**Don't like Bun/HTMX?** Fork this repo and rebuild it with **React, Vue, or Next.js**. The APIs are open.

A lightweight headless CMS frontend built with **Bun + Elysia + HTMX + Alpine.js + Pico CSS**.

## Philosophy

- **Reference Implementation** — This is how you *can* do it. You do it your way.
- **Lightweight** — Bun runtime (15MB), Pico CSS (no-build), minimal JS
- **Startup vibe** — Clean, modern design with light palette (#4A90E2 primary)
- **No SPA bloat** — HTMX for partial updates, Alpine.js for interactivity
- **Server-Side Rendering** — Elysia renders HTML, CMS data via fetch
- **Seamless Auth** — Proxy to Granate/Mangosteen (JWT in localStorage)
- **Bring Your Own Frontend** — MIT License. Fork it, change it, or build from scratch.

## Stack

| Layer | Choice |
|---|---|
| Runtime | [Bun](https://bun.sh) v1.3+ |
| Framework | [Elysia](https://elysiajs.com) (Bun-native, type-safe) |
| Frontend | [HTMX](https://htmx.org) + [Alpine.js](https://alpinejs.dev) |
| CSS | [Pico CSS](https://picocss.com) (light theme, no-build) |
| Backend API | [Granate](https://github.com/wandyirawan/granate) (Rust headless CMS) |
| Auth Provider | [Mangosteen](https://github.com/wandyirawan/mangosteen) (Go IAM) |

## Architecture

```
POMEGRANATE (Delima) - Full Stack CMS
│
├── Pome (Head/Frontend) - Bun + Elysia + HTMX + Alpine.js + Pico CSS
│   └── SSR HTML pages, auth UI, interactive components
│
├── Granate (CMS API) - Rust + Axum + PostgreSQL  
│   └── Content API: /api/v1/* (JSON)
│
└── Mangosteen (Auth Provider) - Go + Fiber + SQLite
    └── Auth API: /api/auth/* (JWT)
```

## Quick Start

### Prerequisites

- Bun 1.3+ installed
- Granate running (localhost:3000) with PostgreSQL
- Mangosteen running (localhost:4000)

### Setup

```bash
# 1. Clone and enter
git clone https://github.com/wandyirawan/pome && cd pome

# 2. Install dependencies
bun install

# 3. Configure environment
cp .env.example .env
# Edit .env:
# PORT=4021
# GRANATE_URL=http://localhost:3000

# 4. Run (with hot reload)
bun run dev
```

The server starts on `http://localhost:4021`.

### Environment Variables

| Variable | Description | Default |
|---|---|---|
| `PORT` | HTTP listen port | `4021` |
| `GRANATE_URL` | Granate CMS API URL | `http://localhost:3000` |

## Features

### 🎨 Light Startup Theme
- **Primary**: `#4A90E2` (clean blue)
- **Background**: `#FFFFFF` (pure white)
- **Text**: `#212529` (dark gray)
- **Muted**: `#6C757D` (secondary text)

### 📄 Pages
- **Home** (`/`) — Hero section, links to content/login
- **Login** (`/login`) — Alpine.js form, proxy to Granate
- **Register** (`/register`) — Alpine.js form, proxy to Granate  
- **Dashboard** (`/dashboard`) — Requires auth, lists entries via HTMX

### 🔐 Auth Flow
1. User clicks Login/Register → Alpine.js form submission
2. Pome proxies to Granate API (`/api/v1/auth/login` or `/register`)
3. Granate proxies to Mangosteen → returns JWT tokens
4. Pome stores `access_token` in `localStorage`
5. Dashboard checks token → redirects if missing

### 🔄 HTMX Integration
- **View Content** button → `hx-get="/entries"` → loads entries into `#content`
- **Dashboard entries** → `hx-get="/entries"` on load → renders entry cards
- **Alpine.js** → toggle info, form handling, token management

## API Proxy Endpoints

Pome proxies auth requests to Granate:

| Pome Endpoint | Granate Endpoint | Method |
|---|---|---|
| `/api/auth/login` | `/api/v1/auth/login` | POST |
| `/api/auth/register` | `/api/v1/auth/register` | POST |

## Development Milestones (Commits)

1. ✅ **feat(step-1)**: Base Elysia app with Pico CSS light theme
2. ✅ **feat(step-2)**: Integrate HTMX + Alpine.js  
3. ✅ **feat(step-3)**: Homepage fetching from Granate API
4. ✅ **feat(step-4)**: Auth pages (login/register) with Alpine.js
5. ✅ **feat(step-5)**: Dashboard page with auth check

## Why This Stack?

- **Bun vs Node** — 10x faster startup, native TypeScript, no node_modules bloat
- **HTMX vs React** — No virtual DOM, no build step, 14KB vs 140KB+
- **Pico CSS vs Tailwind** — No build step, semantic HTML, 8KB vs 3MB+
- **Alpine.js vs Vue/React** — Minimal JS for interactivity (10KB vs 100KB+)

## License

MIT
