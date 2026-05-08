import { useState, useEffect, type FormEvent } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { useItem } from '../../hooks/useItems'
import { useUpdateItem, useDeleteItem } from '../../hooks/useAdminItems'
import type { ItemType } from '../../lib/types'

const TYPES: ItemType[] = ['podcast_episode', 'article', 'book', 'video', 'other']

export function AdminItemEdit() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { data: item, isLoading, error } = useItem(id ?? '')
  const updateMutation = useUpdateItem()
  const deleteMutation = useDeleteItem()

  const [title, setTitle] = useState('')
  const [notes, setNotes] = useState('')
  const [type, setType] = useState<ItemType>('article')
  const [favorite, setFavorite] = useState(false)
  const [consumed, setConsumed] = useState(false)

  useEffect(() => {
    if (item) {
      setTitle(item.title)
      setNotes(item.notes ?? '')
      setType(item.type)
      setFavorite(item.favorite)
      setConsumed(item.consumed)
    }
  }, [item])

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    if (!id) return
    await updateMutation.mutateAsync({ id, title, notes: notes || null, type, favorite, consumed })
    navigate('/admin')
  }

  async function handleDelete() {
    if (!id || !confirm('Delete this item?')) return
    await deleteMutation.mutateAsync(id)
    navigate('/admin')
  }

  if (isLoading) return <p className="text-gray-500 py-8 text-center">Loading…</p>
  if (error) return <p className="text-red-500 py-8 text-center">{(error as Error).message}</p>
  if (!item) return null

  return (
    <div className="max-w-2xl mx-auto px-4 py-6">
      <Link to="/admin" className="text-sm text-gray-500 hover:text-gray-900 mb-6 block">← Back</Link>
      <h1 className="text-xl font-bold mb-6">Edit Item</h1>

      <p className="text-sm text-gray-500 mb-6 break-all">{item.url}</p>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            className="w-full border border-gray-300 rounded px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Type</label>
          <select
            value={type}
            onChange={(e) => setType(e.target.value as ItemType)}
            className="w-full border border-gray-300 rounded px-3 py-2 text-sm"
          >
            {TYPES.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Notes</label>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            rows={4}
            className="w-full border border-gray-300 rounded px-3 py-2 text-sm"
          />
        </div>
        <div className="flex gap-6">
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={favorite} onChange={(e) => setFavorite(e.target.checked)} />
            Favorite
          </label>
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={consumed} onChange={(e) => setConsumed(e.target.checked)} />
            Consumed
          </label>
        </div>

        {updateMutation.error && (
          <p className="text-red-500 text-sm">{(updateMutation.error as Error).message}</p>
        )}

        <div className="flex justify-between pt-2">
          <button
            type="button"
            onClick={handleDelete}
            className="text-sm text-red-500 hover:text-red-700"
          >
            Delete item
          </button>
          <button
            type="submit"
            disabled={updateMutation.isPending}
            className="bg-gray-900 text-white rounded px-4 py-2 text-sm font-medium hover:bg-gray-700 disabled:opacity-50"
          >
            {updateMutation.isPending ? 'Saving…' : 'Save'}
          </button>
        </div>
      </form>
    </div>
  )
}
