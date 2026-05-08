# Ledger

A public personal consumption ledger. Records podcasts, articles, books, videos, and other URL-addressable media.

**Public by default. Append-first. API-first.**

---

## What it is

- A permanent, public record of things you've consumed or favorited
- A simple REST API for capturing items from anywhere (browser, mobile, CLI)
- A clean public feed at `/`, `/favorites`, `/consumed`
- A private admin UI for editing and curating items

## What it isn't

A social network, recommendation engine, note-taking app, or read-later app.

---

## Stack

| Layer | Tech |
|-------|------|
| Frontend | React + Vite + TypeScript + Tailwind + TanStack Query |
| Backend | Supabase (Postgres + Edge Functions + Auth) |
| Hosting | GitHub Pages (frontend) + Supabase (backend) |
| Dev env | Flox (bun + nodejs) |

---

## Local Development

### Prerequisites

- [Flox](https://flox.dev) installed
- [Supabase CLI](https://supabase.com/docs/guides/cli) installed (`brew install supabase/tap/supabase` or equivalent)
- [Deno](https://deno.com) installed (for edge function tests)

### Setup

```bash
# Activate the flox environment (provides bun + node)
flox activate

# Install frontend dependencies
cd frontend && bun install && cd ..

# Copy env file and fill in values from supabase start output
cp frontend/.env.example frontend/.env
```

### Start the local stack

```bash
# Start local Supabase (Postgres + Auth + Edge Functions + Studio)
just db-start
# or: supabase start

# Start frontend dev server (in another terminal)
just dev
# or: cd frontend && bun dev
```

The frontend runs at `http://localhost:5173`.  
Supabase Studio is at `http://localhost:54323`.

After running `supabase start`, copy the printed `Publishable` key and `Project URL` into `frontend/.env`:

```
VITE_SUPABASE_URL=http://127.0.0.1:54321
VITE_SUPABASE_ANON_KEY=sb_publishable_<from supabase status>
```

### Reset the database

```bash
just db-reset
# or: supabase db reset
```

This re-runs all migrations and seeds a local capture token (`dev-token-local`).

---

## Running Tests

```bash
# Frontend component tests
just test
# or: cd frontend && bun run test

# Edge function unit tests (requires Deno)
just test-edge
# or: deno test --allow-env supabase/tests/

# All tests
just test-all
```

---

## REST API

All endpoints are Supabase Edge Functions.

### Authentication

Capture/favorite/consume endpoints require a capture token:

```
# Query param
POST /capture?token=YOUR_TOKEN

# Or Authorization header
POST /capture
Authorization: Bearer YOUR_TOKEN
```

### POST /capture

Create or update an item (upserts by URL).

```bash
curl -X POST "https://PROJECT.functions.supabase.co/capture?token=TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "url": "https://example.com/article",
    "title": "Example Article",
    "type": "article",
    "source": "api",
    "favorite": true,
    "consumed": false
  }'
```

**Types:** `podcast_episode` | `article` | `book` | `video` | `other`  
**Sources:** `bookmarklet` | `antennapod` | `manual` | `api`

### POST /favorite

```bash
curl -X POST ".../favorite?token=TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"url": "https://example.com/article", "favorite": true}'
```

### POST /consume

```bash
curl -X POST ".../consume?token=TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"url": "https://example.com/article"}'
```

### GET /items

```bash
# All items (paginated)
curl ".../items"

# Filter by type
curl ".../items?type=article"

# Favorites only
curl ".../items?favorite=true"

# Consumed only
curl ".../items?consumed=true"

# Pagination
curl ".../items?page=2&limit=10"
```

---

## Bookmarklet

Paste this into a browser bookmark to capture the current page:

```javascript
javascript:fetch("https://PROJECT.functions.supabase.co/capture?token=TOKEN",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({url:location.href,title:document.title,type:"article",source:"bookmarklet"})})
```

Replace `PROJECT` and `TOKEN` with your Supabase project ref and a capture token.

Variants — **favorite** (add `"favorite":true`) or **consumed** (add `"consumed":true`) — work the same way.

---

## Admin UI

Navigate to `/admin` in the browser. Sign in with Supabase Auth (email/password).

Features:
- List and search all items
- Edit title, notes, type, favorite, consumed flags
- Delete items

Create an admin user via the Supabase Dashboard → Authentication → Users.

---

## Deployment

### 1. Create a Supabase project

Go to [supabase.com](https://supabase.com), create a project, note the project ref.

### 2. Push database migrations

```bash
supabase link --project-ref YOUR_PROJECT_REF
supabase db push
```

### 3. Deploy Edge Functions

```bash
just deploy-functions
# or individually:
supabase functions deploy capture
supabase functions deploy favorite
supabase functions deploy consume
supabase functions deploy items
```

### 4. Create a capture token

In Supabase Studio → Table Editor → `capture_tokens`, insert a row with a secure token value.

### 5. Deploy frontend

Update `frontend/.env` (or GitHub Actions secrets) with your production Supabase URL and anon key, then build:

```bash
just build
# or: cd frontend && bun run build
```

Deploy `frontend/dist/` to GitHub Pages or any static host.

---

## Project Structure

```
ledger/
├── PLAN.md                    # Product spec
├── CHECKLIST.md               # Build progress
├── Justfile                   # Common commands
├── frontend/                  # React SPA
│   ├── src/
│   │   ├── components/        # ItemCard, FeedList, Nav, RequireAuth
│   │   ├── hooks/             # useItems, useAdminItems
│   │   ├── lib/               # supabase client, types
│   │   ├── pages/             # Feed, Favorites, Consumed, ItemDetail
│   │   └── pages/admin/       # Login, AdminItems, AdminItemEdit
│   └── .env.example
└── supabase/
    ├── config.toml
    ├── migrations/            # Postgres schema + seed
    ├── functions/
    │   ├── _shared/           # cors.ts, auth.ts helpers
    │   ├── capture/
    │   ├── favorite/
    │   ├── consume/
    │   └── items/
    └── tests/                 # Deno unit tests for edge functions
```
