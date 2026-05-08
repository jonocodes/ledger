# Ledger — Implementation Specification (MVP)

## Overview

Ledger is a public personal consumption ledger.

It records:

* podcast episodes
* articles
* books
* videos
* other URL-addressable media

The system is:

* append-first
* public by default
* URL-centric
* API-first

Initial ingestion is REST push only.

Future sync adapters (gPodder/AntennaPod/etc.) will be added later.

---

# Product Goals

Ledger should:

* make it extremely easy to save things from anywhere
* provide a permanent public record of consumed/favorited media
* support simple REST ingestion
* support bookmarklets and mobile share targets
* expose a clean public UI
* provide a private admin UI for curation

Ledger is NOT:

* a social network
* a recommendation engine
* a podcast player
* a read-later app
* a note-taking app

---

# MVP Scope

## Included

### Public UI

* global feed
* favorites feed
* consumed feed
* individual item pages

### Admin UI

* login
* list items
* edit item
* delete item
* toggle favorite
* toggle consumed

### REST API

* capture item
* favorite item
* consume item
* list items

### Authentication

* Supabase Auth for admin
* token auth for capture/bookmarklet

### Metadata

* store URL
* title
* timestamps
* type
* optional metadata JSON

---

# Architecture

## Frontend

Static SPA hosted on GitHub Pages.

Recommended stack:

* React
* Vite
* TypeScript
* Tailwind

The SPA talks directly to:

* Supabase Auth
* Supabase Postgres
* Supabase Edge Functions

---

## Backend

Supabase:

* Postgres
* Edge Functions
* Auth

No dedicated server hosting.

---

# Data Model

## Table: items

```sql
create table items (
  id uuid primary key default gen_random_uuid(),

  url text not null unique,
  canonical_url text,

  title text not null,

  type text not null,
  -- podcast_episode
  -- article
  -- book
  -- video
  -- other

  source text not null,
  -- bookmarklet
  -- antennapod
  -- manual
  -- api
  -- gpodder (future)

  favorite boolean not null default false,

  consumed boolean not null default false,

  consumed_at timestamptz,

  notes text,

  metadata jsonb,

  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
```

---

## Table: events

Append-only audit log.

```sql
create table events (
  id uuid primary key default gen_random_uuid(),

  item_id uuid references items(id) on delete cascade,

  type text not null,
  -- created
  -- updated
  -- favorited
  -- unfavorited
  -- consumed
  -- deleted

  source text not null,

  payload jsonb,

  created_at timestamptz not null default now()
);
```

---

## Table: capture_tokens

```sql
create table capture_tokens (
  id uuid primary key default gen_random_uuid(),

  token text not null unique,

  label text,

  created_at timestamptz not null default now()
);
```

---

# Identity Model

## URL is identity

Items are matched by URL.

Initial MVP behavior:

* exact URL match only
* no canonicalization
* no fuzzy matching
* no duplicate merging

Future enhancement:

* canonical URL normalization
* duplicate merge UI
* alias URLs
* redirect handling

---

# API Design

## POST /capture

Creates or updates an item.

### Auth

Capture token required.

Options:

* query parameter token
* Authorization Bearer token

### Request

```json
{
  "url": "https://example.com/article",
  "title": "Example Article",
  "type": "article",
  "favorite": true,
  "consumed": true,
  "source": "bookmarklet"
}
```

### Behavior

If URL exists:

* update existing item

Else:

* create new item

Always:

* append event

---

## POST /favorite

Mark item favorite.

```json
{
  "url": "https://example.com/article"
}
```

---

## POST /consume

Mark item consumed.

```json
{
  "url": "https://example.com/article"
}
```

---

## GET /items

List public items.

Supports:

* pagination
* filtering by type
* filtering by favorite
* filtering by consumed

---

# Public UI

## Routes

```text
/
```

Global reverse-chronological feed.

---

```text
/favorites
```

Favorite items only.

---

```text
/consumed
```

Consumed items only.

---

```text
/item/:id
```

Single item page.

---

# Admin UI

## Features

### Item list

* reverse chronological
* filter/search

### Item edit

Editable:

* title
* notes
* type
* favorite
* consumed

### Delete item

Hard delete acceptable for MVP.

### Login

Supabase Auth email/password.

---

# Bookmarklet

Example:

```javascript
javascript:fetch("https://PROJECT.functions.supabase.co/capture?token=TOKEN", {
  method: "POST",
  headers: {
    "Content-Type": "application/json"
  },
  body: JSON.stringify({
    url: location.href,
    title: document.title,
    type: "article",
    source: "bookmarklet"
  })
})
```

Future variants:

* save
* favorite
* consumed

---

# CORS

Edge Functions must support:

* OPTIONS
* Access-Control-Allow-Origin: *
* Access-Control-Allow-Headers
* Access-Control-Allow-Methods

Required for bookmarklets.

---

# Future Features

## Podcast Sync

gPodder-compatible API adapter.

### Future endpoints

```text
/api/2/auth
/api/2/devices
/api/2/subscriptions
/api/2/episode_actions
```

Initial goal:

* AntennaPod compatibility

---

## Metadata Enrichment

Background fetch:

* OpenGraph
* podcast metadata
* feed title
* images

---

## URL Canonicalization

Future support:

* remove tracking params
* normalize URLs
* canonical link detection

---

## Duplicate Merge

Google Contacts-style merge UI.

Features:

* merge duplicate items
* alias URLs
* redirect handling

---

## Search

Full-text search.

Possible:

* Postgres FTS
* Meilisearch later

---

## Export

Public:

* RSS
* JSON Feed
* Atom

---

# Suggested Stack

## Frontend

* React
* Vite
* TypeScript
* Tailwind
* TanStack Query

---

## Backend

* Supabase
* Edge Functions
* Postgres

---

# Development Priorities

## Phase 1

* database schema
* capture endpoint
* public feed
* admin login
* item editing

---

## Phase 2

* bookmarklets
* metadata fetching
* favorites feed
* consumed feed

---

## Phase 3

* gPodder adapter
* AntennaPod sync
* podcast ingestion

---

# Design Principles

* URLs are durable identity
* public by default
* append-first
* simple over clever
* API-first
* no hidden state
* avoid over-modeling early
* preserve history where possible

