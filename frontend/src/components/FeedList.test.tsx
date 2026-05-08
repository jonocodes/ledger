import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { FeedList } from './FeedList'
import type { Item } from '../lib/types'

const item: Item = {
  id: '1',
  url: 'https://example.com',
  canonical_url: null,
  title: 'Hello World',
  type: 'article',
  source: 'manual',
  favorite: false,
  consumed: false,
  consumed_at: null,
  notes: null,
  metadata: null,
  created_at: new Date().toISOString(),
  updated_at: new Date().toISOString(),
}

function render_(props: Partial<Parameters<typeof FeedList>[0]> = {}) {
  return render(
    <MemoryRouter>
      <FeedList items={[]} isLoading={false} error={null} {...props} />
    </MemoryRouter>,
  )
}

test('shows loading state', () => {
  render_({ isLoading: true })
  expect(screen.getByText(/loading/i)).toBeInTheDocument()
})

test('shows error message', () => {
  render_({ error: new Error('network error') })
  expect(screen.getByText(/network error/i)).toBeInTheDocument()
})

test('shows empty state', () => {
  render_()
  expect(screen.getByText(/nothing here yet/i)).toBeInTheDocument()
})

test('renders items', () => {
  render_({ items: [item] })
  expect(screen.getByText('Hello World')).toBeInTheDocument()
})
