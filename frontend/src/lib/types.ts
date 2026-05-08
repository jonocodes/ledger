export type ItemType = 'podcast_episode' | 'article' | 'book' | 'video' | 'other'
export type ItemSource = 'bookmarklet' | 'antennapod' | 'manual' | 'api'

export interface Item {
  id: string
  url: string
  canonical_url: string | null
  title: string
  type: ItemType
  source: ItemSource
  favorite: boolean
  consumed: boolean
  consumed_at: string | null
  notes: string | null
  metadata: Record<string, unknown> | null
  created_at: string
  updated_at: string
}

export interface ItemsFilter {
  type?: ItemType
  favorite?: boolean
  consumed?: boolean
  page?: number
  limit?: number
}
