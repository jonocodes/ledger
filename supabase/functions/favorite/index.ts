import { corsResponse, json, err } from '../_shared/cors.ts'
import { serviceClient, validateToken } from '../_shared/auth.ts'

const supabase = serviceClient()

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return corsResponse()
  if (req.method !== 'POST') return err('Method not allowed', 405)
  if (!await validateToken(req, supabase)) return err('Unauthorized', 401)

  let body: { url?: string; favorite?: boolean }
  try {
    body = await req.json()
  } catch {
    return err('Invalid JSON')
  }

  if (!body.url) return err('url is required')
  const favorite = body.favorite !== false

  const { data: existing, error: findError } = await supabase
    .from('items')
    .select('id')
    .eq('url', body.url)
    .single()

  if (findError || !existing) return err('Item not found', 404)

  const { data, error } = await supabase
    .from('items')
    .update({ favorite })
    .eq('id', existing.id)
    .select()
    .single()

  if (error) return err(error.message, 500)

  await supabase.from('events').insert({
    item_id: existing.id,
    type: favorite ? 'favorited' : 'unfavorited',
    source: 'api',
  })

  return json({ item: data })
})
