# Ledger — Build Checklist

## Phase 1 — Foundation

### Infrastructure
- [x] Supabase project config (`supabase/config.toml`)
- [x] Database migrations (items, events, capture_tokens)
- [x] RLS policies (public read on items, service role for writes)
- [x] Seed: example capture token for local dev

### Edge Functions
- [x] `POST /capture` — upsert by URL, append event, token auth
- [x] `POST /favorite` — mark favorite, append event, token auth
- [x] `POST /consume` — mark consumed, append event, token auth
- [x] `GET /items` — paginated list, filter by type/favorite/consumed
- [x] CORS support on all functions
- [x] Tests for each edge function (Deno unit tests)

### Frontend — Public UI
- [x] Vite + React + TypeScript + Tailwind + TanStack Query scaffold
- [x] Supabase client setup
- [x] `GET /items` data fetching hook
- [x] `/` — global feed (reverse chrono)
- [x] `/favorites` — favorites feed
- [x] `/consumed` — consumed feed
- [x] `/item/:id` — single item page
- [x] Tests for feed components (ItemCard, FeedList)

### Frontend — Admin UI
- [x] Supabase Auth (email/password login)
- [x] `/admin/login` — login page
- [x] `/admin` — item list with filter/search
- [x] `/admin/item/:id` — edit form (title, notes, type, favorite, consumed)
- [x] Delete item action
- [x] Auth guard (redirect to login if not authenticated)
- [ ] Tests for admin components

### Docs
- [x] PLAN.md
- [x] README.md
- [x] Bookmarklet snippet in README

---

## Phase 2 — Enhancement

- [ ] Bookmarklet variants (save / favorite / consumed)
- [ ] Background metadata enrichment (OpenGraph, title fallback)
- [ ] `GET /feed.rss` — RSS export
- [ ] `GET /feed.json` — JSON Feed export

---

## Phase 3 — Podcast Sync

- [ ] gPodder `/api/2/auth` endpoint
- [ ] gPodder `/api/2/devices` endpoint
- [ ] gPodder `/api/2/subscriptions` endpoint
- [ ] gPodder `/api/2/episode_actions` endpoint
- [ ] AntennaPod end-to-end test
