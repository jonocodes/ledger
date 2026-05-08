import { useItems } from '../hooks/useItems'
import { FeedList } from '../components/FeedList'

export function Favorites() {
  const { data = [], isLoading, error } = useItems({ favorite: true })
  return (
    <div className="max-w-2xl mx-auto px-4">
      <h1 className="text-2xl font-bold mb-6">Favorites</h1>
      <FeedList items={data} isLoading={isLoading} error={error as Error | null} />
    </div>
  )
}
