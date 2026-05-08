default:
  @just --list

# Start local Supabase (requires supabase CLI)
db-start:
  supabase start

# Stop local Supabase
db-stop:
  supabase stop

# Reset local DB and run migrations
db-reset:
  supabase db reset

# Start frontend dev server
dev:
  cd frontend && bun dev

# Run frontend tests
test:
  cd frontend && bun test

# Run frontend tests in watch mode
test-watch:
  cd frontend && bun run test:watch

# Run Deno edge function tests
test-edge:
  deno test --allow-env supabase/tests/

# Run all tests
test-all: test test-edge

# Build frontend for production
build:
  cd frontend && bun run build

# Type-check frontend
typecheck:
  cd frontend && bun run build --noEmit 2>&1 | head -50

# Deploy edge functions (requires supabase CLI and project linked)
deploy-functions:
  supabase functions deploy capture
  supabase functions deploy favorite
  supabase functions deploy consume
  supabase functions deploy items

# Push DB migrations to production
deploy-db:
  supabase db push
