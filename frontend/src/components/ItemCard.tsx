import { Link } from 'react-router-dom'
import type { Item } from '../lib/types'

const TYPE_LABEL: Record<string, string> = {
  podcast_episode: 'Podcast',
  article: 'Article',
  book: 'Book',
  video: 'Video',
  other: 'Other',
}

interface Props {
  item: Item
}

export function ItemCard({ item }: Props) {
  return (
    <article className="border-b border-gray-200 py-4">
      <div className="flex items-baseline gap-2">
        <span className="text-xs uppercase tracking-wide text-gray-400 font-medium">
          {TYPE_LABEL[item.type] ?? item.type}
        </span>
        {item.favorite && <span className="text-xs text-yellow-500">★</span>}
        {item.consumed && <span className="text-xs text-green-500">✓</span>}
      </div>
      <h2 className="mt-1 text-lg font-semibold leading-snug">
        <Link to={`/item/${item.id}`} className="hover:underline text-gray-900">
          {item.title}
        </Link>
      </h2>
      <a
        href={item.url}
        target="_blank"
        rel="noopener noreferrer"
        className="text-sm text-blue-600 hover:underline truncate block mt-1"
      >
        {item.url}
      </a>
      <time className="text-xs text-gray-400 mt-1 block">
        {new Date(item.created_at).toLocaleDateString()}
      </time>
    </article>
  )
}
