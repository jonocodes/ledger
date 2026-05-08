import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { ItemCard } from './ItemCard'
import type { Item } from '../lib/types'

const base: Item = {
  id: 'abc-123',
  url: 'https://example.com/article',
  canonical_url: null,
  title: 'Test Article',
  type: 'article',
  source: 'manual',
  favorite: false,
  consumed: false,
  consumed_at: null,
  notes: null,
  metadata: null,
  created_at: '2024-01-15T10:00:00Z',
  updated_at: '2024-01-15T10:00:00Z',
}

function render_(item: Item) {
  return render(
    <MemoryRouter>
      <ItemCard item={item} />
    </MemoryRouter>,
  )
}

test('renders title as link to item page', () => {
  render_(base)
  const link = screen.getByRole('link', { name: 'Test Article' })
  expect(link).toHaveAttribute('href', '/item/abc-123')
})

test('renders type label', () => {
  render_(base)
  expect(screen.getByText('Article')).toBeInTheDocument()
})

test('shows favorite star when favorite', () => {
  render_({ ...base, favorite: true })
  expect(screen.getByText('★')).toBeInTheDocument()
})

test('shows consumed checkmark when consumed', () => {
  render_({ ...base, consumed: true })
  expect(screen.getByText('✓')).toBeInTheDocument()
})

test('no star or check by default', () => {
  render_(base)
  expect(screen.queryByText('★')).not.toBeInTheDocument()
  expect(screen.queryByText('✓')).not.toBeInTheDocument()
})
