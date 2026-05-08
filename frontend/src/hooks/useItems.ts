import { useQuery } from '@tanstack/react-query'
import { supabase } from '../lib/supabase'
import type { Item, ItemsFilter } from '../lib/types'

export function useItems(filter: ItemsFilter = {}) {
  const { type, favorite, consumed, page = 1, limit = 20 } = filter
  const from = (page - 1) * limit
  const to = from + limit - 1

  return useQuery<Item[]>({
    queryKey: ['items', filter],
    queryFn: async () => {
      let q = supabase
        .from('items')
        .select('*')
        .order('created_at', { ascending: false })
        .range(from, to)

      if (type !== undefined) q = q.eq('type', type)
      if (favorite !== undefined) q = q.eq('favorite', favorite)
      if (consumed !== undefined) q = q.eq('consumed', consumed)

      const { data, error } = await q
      if (error) throw error
      return data as Item[]
    },
  })
}

export function useItem(id: string) {
  return useQuery<Item>({
    queryKey: ['item', id],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('items')
        .select('*')
        .eq('id', id)
        .single()
      if (error) throw error
      return data as Item
    },
    enabled: !!id,
  })
}
