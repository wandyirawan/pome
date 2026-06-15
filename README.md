# Pome → Rumman ERP Dashboard

> *From the Spanish "pome" (pomegranate) + Rumman (enterprise resource planning). This is a **reference dashboard for Rumman ERP**.*

**Rumman ERP** = **Pome** (Dashboard) + **Salak** (Inventory) + **Orange** (Sales) + **Lime** (Accounting).

**Don't like Bun/HTMX?** Fork this repo and rebuild it with **React, Vue, or Next.js**. The APIs are open.

A lightweight ERP dashboard built with **Bun + Hono + HTMX + Alpine.js + Pico CSS**.

## Philosophy

- **Reference Implementation** — This is how you *can* do it. You do it your way.
- **Lightweight** — Bun runtime (15MB), Pico CSS (no-build), minimal JS
- **Enterprise Design** — Professional look and feel for business applications
- **No SPA bloat** — HTMX for partial updates, Alpine.js for interactivity
- **Server-Side Rendering** — Hono renders HTML, ERP data via fetch
- **Single Page Application** — Clean, responsive interface for ERP tasks

## Stack

| Layer | Choice |
|---|---|
| Runtime | [Bun](https://bun.sh) v1.3+ |
| Framework | [Hono](https://hono.dev) (Bun-native, type-safe) |
| Frontend | [HTMX](https://htmx.org) + [Alpine.js](https://alpinejs.dev) |
| CSS | [Pico CSS](https://picocss.com) (light theme, no-build) |
| Backend APIs | [Salak](https://github.com/wandyirawan/salak) (Inventory), [Orange](https://github.com/wandyirawan/orange) (Sales), [Lime](https://github.com/wandyirawan/lime) (Accounting) |

## Architecture

```
RUMMAN ERP DASHBOARD (POME)
│
├── Pome (Dashboard/Frontend) - Bun + Hono + HTMX + Alpine.js + Pico CSS
│   └── SSR HTML pages, ERP UI components
│
├── Salak (Inventory) - Rust + Axum + PostgreSQL  
│   └── Inventory API: /products (JSON)
│
├── Orange (Sales) - Rust + Axum + PostgreSQL
│   └── Sales API: /sales-orders (JSON)
│
└── Lime (Accounting) - Rust + Axum + PostgreSQL
    └── Accounting API: /profit-loss (JSON)
```

## Quick Start

### Prerequisites

- Bun 1.3+ installed
- Salak running (localhost:4002) with PostgreSQL
- Orange running (localhost:4003) with PostgreSQL
- Lime running (localhost:4005) with PostgreSQL

### Setup

```bash
# 1. Clone and enter
git clone https://github.com/wandyirawan/pome && cd pome

# 2. Install dependencies
bun install

# 3. Configure environment
cp .env.example .env
# Edit .env:
# PORT=4007
# SALAK_URL=http://localhost:4002
# ORANGE_URL=http://localhost:4003
# LIME_URL=http://localhost:4005

# 4. Run (with hot reload)
bun run dev
```

The server starts on `http://localhost:4007`.

### Environment Variables

| Variable | Description | Default |
|---|---|---|
| `PORT` | HTTP listen port | `4007` |
| `SALAK_URL` | Salak Inventory API URL | `http://localhost:4002` |
| `ORANGE_URL` | Orange Sales API URL | `http://localhost:4003` |
| `LIME_URL` | Lime Accounting API URL | `http://localhost:4005` |

## Features

### 🎨 Professional Theme
- **Primary**: `#4A90E2` (blue for business)
- **Background**: `#FFFFFF` (clean white)
- **Text**: `#212529` (dark gray)
- **Muted**: `#6C757D` (secondary text)

### 📊 Pages
- **Home** (`/`) — Dashboard with service health, navigation links
- **Inventory** (`/inventory`) — Product list with stock info
- **Sales** (`/sales`) — Recent orders with status
- **Accounting** (`/accounting`) — Profit/loss statement

### 🔍 Service Discovery
- Automatically checks `/health` on all services
- Shows status cards for each service (green/red)
- Handles service unavailability gracefully

### 🔄 HTMX Integration
- **Dynamic UI updates** with HTMX
- **Alpine.js** for interactivity

## Development Milestones (Commits)

1. ✅ **feat(step-1)**: Base Hono app with Pico CSS
2. ✅ **feat(step-2)**: Integrate HTMX + Alpine.js
3. ✅ **feat(step-3)**: Homepage with service status
4. ✅ **feat(step-4)**: Inventory page from Salak
5. ✅ **feat(step-5)**: Sales page from Orange
6. ✅ **feat(step-6)**: Accounting page from Lime

## Why This Stack?

- **Bun vs Node** — 10x faster startup, native TypeScript, no node_modules bloat
- **HTMX vs React** — No virtual DOM, no build step, 14KB vs 140KB+
- **Pico CSS vs Tailwind** — No build step, semantic HTML, 8KB vs 3MB+
- **Alpine.js vs Vue/React** — Minimal JS for interactivity (10KB vs 100KB+)

## License

MIT
