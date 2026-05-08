import { corsResponse, json, err } from '../_shared/cors.ts'
import { serviceClient, validateToken } from '../_shared/auth.ts'

const supabase = serviceClient()

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return corsResponse()

  if (req.method !== 'POST') return err('Method not allowed', 405)

  if (!await validateToken(req, supabase)) return err('Unauthorized', 401)

  let body: {
    url?: string
    title?: string
    type?: string
    source?: string
    favorite?: boolean
    consumed?: boolean
    notes?: string
    metadata?: Record<string, unknown>
  }

  try {
    body = await req.json()
  } catch {
    return err('Invalid JSON')
  }

  const { url, title, type, source = 'api' } = body

  if (!url) return err('url is required')
  if (!title) return err('title is required')
  if (!type) return err('type is required')

  const validTypes = ['podcast_episode', 'article', 'book', 'video', 'other']
  if (!validTypes.includes(type)) return err(`type must be one of: ${validTypes.join(', ')}`)

  const payload: Record<string, unknown> = {
    url,
    title,
    type,
    source,
  }
  if (body.favorite !== undefined) payload.favorite = body.favorite
  if (body.consumed !== undefined) {
    payload.consumed = body.consumed
    if (body.consumed) payload.consumed_at = new Date().toISOString()
  }
  if (body.notes !== undefined) payload.notes = body.notes
  if (body.metadata !== undefined) payload.metadata = body.metadata

  const { data: existing } = await supabase
    .from('items')
    .select('id')
    .eq('url', url)
    .single()

  let item: Record<string, unknown>
  let eventType: string

  if (existing) {
    const { data, error } = await supabase
      .from('items')
      .update(payload)
      .eq('id', existing.id)
      .select()
      .single()
    if (error) return err(error.message, 500)
    item = data
    eventType = 'updated'
  } else {
    const { data, error } = await supabase
      .from('items')
      .insert(payload)
      .select()
      .single()
    if (error) return err(error.message, 500)
    item = data
    eventType = 'created'
  }

  await supabase.from('events').insert({
    item_id: item.id,
    type: eventType,
    source,
    payload,
  })

  return json({ item }, existing ? 200 : 201)
})
