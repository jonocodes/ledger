import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useItems } from '../../hooks/useItems'
import { useDeleteItem } from '../../hooks/useAdminItems'
import { supabase } from '../../lib/supabase'
import type { ItemType } from '../../lib/types'

const TYPES: Array<{ value: ItemType | ''; label: string }> = [
  { value: '', label: 'All types' },
  { value: 'podcast_episode', label: 'Podcast' },
  { value: 'article', label: 'Article' },
  { value: 'book', label: 'Book' },
  { value: 'video', label: 'Video' },
  { value: 'other', label: 'Other' },
]

export function AdminItems() {
  const navigate = useNavigate()
  const [typeFilter, setTypeFilter] = useState<ItemType | ''>('')
  const [search, setSearch] = useState('')
  const { data = [], isLoading } = useItems(typeFilter ? { type: typeFilter } : {})
  const deleteMutation = useDeleteItem()

  const filtered = search
    ? data.filter(
        (i) =>
          i.title.toLowerCase().includes(search.toLowerCase()) ||
          i.url.toLowerCase().includes(search.toLowerCase()),
      )
    : data

  async function handleSignOut() {
    await supabase.auth.signOut()
    navigate('/admin/login')
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Admin</h1>
        <button onClick={handleSignOut} className="text-sm text-gray-500 hover:text-gray-900">
          Sign out
        </button>
      </div>

      <div className="flex gap-3 mb-6">
        <input
          type="search"
          placeholder="Search title or URL…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 border border-gray-300 rounded px-3 py-2 text-sm"
        />
        <select
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value as ItemType | '')}
          className="border border-gray-300 rounded px-3 py-2 text-sm"
        >
          {TYPES.map((t) => (
            <option key={t.value} value={t.value}>
              {t.label}
            </option>
          ))}
        </select>
      </div>

      {isLoading && <p className="text-gray-500">Loading…</p>}

      <table className="w-full text-sm">
        <thead>
          <tr className="text-left text-gray-500 border-b">
            <th className="pb-2 font-medium">Title</th>
            <th className="pb-2 font-medium">Type</th>
            <th className="pb-2 font-medium">Fav</th>
            <th className="pb-2 font-medium">Done</th>
            <th className="pb-2 font-medium">Added</th>
            <th className="pb-2 font-medium"></th>
          </tr>
        </thead>
        <tbody>
          {filtered.map((item) => (
            <tr key={item.id} className="border-b hover:bg-gray-50">
              <td className="py-2 pr-4 max-w-xs truncate">
                <Link to={`/admin/item/${item.id}`} className="hover:underline">
                  {item.title}
                </Link>
              </td>
              <td className="py-2 pr-4 text-gray-500">{item.type}</td>
              <td className="py-2 pr-4">{item.favorite ? '★' : ''}</td>
              <td className="py-2 pr-4">{item.consumed ? '✓' : ''}</td>
              <td className="py-2 pr-4 text-gray-400">
                {new Date(item.created_at).toLocaleDateString()}
              </td>
              <td className="py-2">
                <button
                  onClick={() => {
                    if (confirm('Delete this item?')) deleteMutation.mutate(item.id)
                  }}
                  className="text-red-500 hover:text-red-700 text-xs"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
