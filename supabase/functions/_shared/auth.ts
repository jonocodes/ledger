import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

export function serviceClient() {
  return createClient(
    Deno.env.get('SUPABASE_URL')!,
    Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!,
  )
}

export async function validateToken(req: Request, supabase: ReturnType<typeof serviceClient>): Promise<boolean> {
  let token: string | null = null

  const url = new URL(req.url)
  token = url.searchParams.get('token')

  if (!token) {
    const auth = req.headers.get('Authorization')
    if (auth?.startsWith('Bearer ')) token = auth.slice(7)
  }

  if (!token) return false

  const { data } = await supabase
    .from('capture_tokens')
    .select('id')
    .eq('token', token)
    .single()

  return !!data
}
