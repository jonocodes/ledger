create table items (
  id uuid primary key default gen_random_uuid(),
  url text not null unique,
  canonical_url text,
  title text not null,
  type text not null check (type in ('podcast_episode','article','book','video','other')),
  source text not null check (source in ('bookmarklet','antennapod','manual','api')),
  favorite boolean not null default false,
  consumed boolean not null default false,
  consumed_at timestamptz,
  notes text,
  metadata jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table events (
  id uuid primary key default gen_random_uuid(),
  item_id uuid references items(id) on delete cascade,
  type text not null check (type in ('created','updated','favorited','unfavorited','consumed','deleted')),
  source text not null,
  payload jsonb,
  created_at timestamptz not null default now()
);

create table capture_tokens (
  id uuid primary key default gen_random_uuid(),
  token text not null unique,
  label text,
  created_at timestamptz not null default now()
);

-- public read on items
alter table items enable row level security;
create policy "public read" on items for select using (true);
create policy "service write" on items for all using (auth.role() = 'service_role');

-- events and tokens are service-only
alter table events enable row level security;
create policy "service all" on events for all using (auth.role() = 'service_role');

alter table capture_tokens enable row level security;
create policy "service all" on capture_tokens for all using (auth.role() = 'service_role');

-- updated_at trigger
create or replace function set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger items_updated_at
  before update on items
  for each row execute procedure set_updated_at();
