import { ItemCard } from './ItemCard'
import type { Item } from '../lib/types'

interface Props {
  items: Item[]
  isLoading: boolean
  error: Error | null
}

export function FeedList({ items, isLoading, error }: Props) {
  if (isLoading) return <p className="text-gray-500 py-8 text-center">Loading…</p>
  if (error) return <p className="text-red-500 py-8 text-center">Error: {error.message}</p>
  if (items.length === 0) return <p className="text-gray-400 py-8 text-center">Nothing here yet.</p>
  return (
    <div>
      {items.map((item) => (
        <ItemCard key={item.id} item={item} />
      ))}
    </div>
  )
}
