import { useParams, Link } from 'react-router-dom'
import { useItem } from '../hooks/useItems'

const TYPE_LABEL: Record<string, string> = {
  podcast_episode: 'Podcast Episode',
  article: 'Article',
  book: 'Book',
  video: 'Video',
  other: 'Other',
}

export function ItemDetail() {
  const { id } = useParams<{ id: string }>()
  const { data: item, isLoading, error } = useItem(id ?? '')

  if (isLoading) return <p className="text-gray-500 py-8 text-center">Loading…</p>
  if (error) return <p className="text-red-500 py-8 text-center">Error: {(error as Error).message}</p>
  if (!item) return null

  return (
    <div className="max-w-2xl mx-auto px-4">
      <Link to="/" className="text-sm text-gray-500 hover:text-gray-900 mb-6 block">← Back</Link>
      <div className="flex items-center gap-2 mb-2">
        <span className="text-xs uppercase tracking-wide text-gray-400 font-medium">
          {TYPE_LABEL[item.type] ?? item.type}
        </span>
        {item.favorite && <span className="text-yellow-500">★</span>}
        {item.consumed && <span className="text-green-500">✓ Consumed</span>}
      </div>
      <h1 className="text-3xl font-bold leading-tight mb-3">{item.title}</h1>
      <a
        href={item.url}
        target="_blank"
        rel="noopener noreferrer"
        className="text-blue-600 hover:underline break-all"
      >
        {item.url}
      </a>
      {item.notes && (
        <p className="mt-6 text-gray-700 whitespace-pre-wrap">{item.notes}</p>
      )}
      <dl className="mt-6 text-sm text-gray-500 space-y-1">
        <div>
          <dt className="inline font-medium">Added: </dt>
          <dd className="inline">{new Date(item.created_at).toLocaleString()}</dd>
        </div>
        {item.consumed_at && (
          <div>
            <dt className="inline font-medium">Consumed: </dt>
            <dd className="inline">{new Date(item.consumed_at).toLocaleString()}</dd>
          </div>
        )}
        <div>
          <dt className="inline font-medium">Source: </dt>
          <dd className="inline">{item.source}</dd>
        </div>
      </dl>
    </div>
  )
}
