import { useMutation, useQueryClient } from '@tanstack/react-query'
import { supabase } from '../lib/supabase'
import type { Item, ItemType } from '../lib/types'

interface UpdatePayload {
  id: string
  title?: string
  notes?: string | null
  type?: ItemType
  favorite?: boolean
  consumed?: boolean
}

export function useUpdateItem() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async ({ id, ...fields }: UpdatePayload) => {
      const { data, error } = await supabase
        .from('items')
        .update({ ...fields, updated_at: new Date().toISOString() })
        .eq('id', id)
        .select()
        .single()
      if (error) throw error
      return data as Item
    },
    onSuccess: (item) => {
      qc.invalidateQueries({ queryKey: ['items'] })
      qc.setQueryData(['item', item.id], item)
    },
  })
}

export function useDeleteItem() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from('items').delete().eq('id', id)
      if (error) throw error
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['items'] })
    },
  })
}
