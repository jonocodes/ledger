import { corsResponse, json, err } from '../_shared/cors.ts'
import { serviceClient } from '../_shared/auth.ts'

const supabase = serviceClient()

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return corsResponse()
  if (req.method !== 'GET') return err('Method not allowed', 405)

  const url = new URL(req.url)
  const page = Math.max(1, parseInt(url.searchParams.get('page') ?? '1', 10))
  const limit = Math.min(100, Math.max(1, parseInt(url.searchParams.get('limit') ?? '20', 10)))
  const from = (page - 1) * limit
  const to = from + limit - 1

  let q = supabase
    .from('items')
    .select('*', { count: 'exact' })
    .order('created_at', { ascending: false })
    .range(from, to)

  const type = url.searchParams.get('type')
  const favorite = url.searchParams.get('favorite')
  const consumed = url.searchParams.get('consumed')

  const validTypes = ['podcast_episode', 'article', 'book', 'video', 'other']
  if (type) {
    if (!validTypes.includes(type)) return err(`type must be one of: ${validTypes.join(', ')}`)
    q = q.eq('type', type)
  }
  if (favorite !== null) q = q.eq('favorite', favorite === 'true')
  if (consumed !== null) q = q.eq('consumed', consumed === 'true')

  const { data, error, count } = await q
  if (error) return err(error.message, 500)

  return json({ items: data, total: count, page, limit })
})
