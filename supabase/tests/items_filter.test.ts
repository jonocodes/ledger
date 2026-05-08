// Unit tests for the items endpoint query param parsing logic
import { assertEquals } from 'https://deno.land/std@0.208.0/assert/mod.ts'

function parseItemsParams(searchParams: URLSearchParams) {
  const page = Math.max(1, parseInt(searchParams.get('page') ?? '1', 10))
  const limit = Math.min(100, Math.max(1, parseInt(searchParams.get('limit') ?? '20', 10)))
  const from = (page - 1) * limit
  const to = from + limit - 1
  const type = searchParams.get('type')
  const favorite = searchParams.get('favorite')
  const consumed = searchParams.get('consumed')

  return { page, limit, from, to, type, favorite, consumed }
}

Deno.test('defaults to page 1, limit 20', () => {
  const p = parseItemsParams(new URLSearchParams())
  assertEquals(p.page, 1)
  assertEquals(p.limit, 20)
  assertEquals(p.from, 0)
  assertEquals(p.to, 19)
})

Deno.test('page 2 with limit 10 gives range 10-19', () => {
  const p = parseItemsParams(new URLSearchParams('page=2&limit=10'))
  assertEquals(p.from, 10)
  assertEquals(p.to, 19)
})

Deno.test('limit is capped at 100', () => {
  const p = parseItemsParams(new URLSearchParams('limit=999'))
  assertEquals(p.limit, 100)
})

Deno.test('limit minimum is 1', () => {
  const p = parseItemsParams(new URLSearchParams('limit=0'))
  assertEquals(p.limit, 1)
})

Deno.test('page minimum is 1', () => {
  const p = parseItemsParams(new URLSearchParams('page=-5'))
  assertEquals(p.page, 1)
})

Deno.test('parses type filter', () => {
  const p = parseItemsParams(new URLSearchParams('type=article'))
  assertEquals(p.type, 'article')
})

Deno.test('parses favorite filter', () => {
  const p = parseItemsParams(new URLSearchParams('favorite=true'))
  assertEquals(p.favorite, 'true')
})
