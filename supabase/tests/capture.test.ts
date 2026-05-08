// deno test --allow-env supabase/tests/capture.test.ts
// These are unit tests for the capture function logic, not integration tests.
// They test the request validation and response shape without a live DB.

import { assertEquals } from 'https://deno.land/std@0.208.0/assert/mod.ts'
import { corsResponse, json, err } from '../functions/_shared/cors.ts'

Deno.test('corsResponse returns 204 with CORS headers', () => {
  const res = corsResponse()
  assertEquals(res.status, 204)
  assertEquals(res.headers.get('Access-Control-Allow-Origin'), '*')
  assertEquals(res.headers.get('Access-Control-Allow-Methods'), 'GET, POST, OPTIONS')
})

Deno.test('json wraps data with correct content-type', async () => {
  const res = json({ hello: 'world' })
  assertEquals(res.status, 200)
  assertEquals(res.headers.get('Content-Type'), 'application/json')
  const body = await res.json()
  assertEquals(body, { hello: 'world' })
})

Deno.test('json accepts custom status', async () => {
  const res = json({ id: '1' }, 201)
  assertEquals(res.status, 201)
})

Deno.test('err returns error JSON with correct status', async () => {
  const res = err('bad input', 400)
  assertEquals(res.status, 400)
  const body = await res.json()
  assertEquals(body, { error: 'bad input' })
})

Deno.test('err defaults to 400', async () => {
  const res = err('oops')
  assertEquals(res.status, 400)
})

Deno.test('CORS headers are present on json responses', () => {
  const res = json({})
  assertEquals(res.headers.get('Access-Control-Allow-Origin'), '*')
})

Deno.test('CORS headers are present on err responses', () => {
  const res = err('fail')
  assertEquals(res.headers.get('Access-Control-Allow-Origin'), '*')
})
