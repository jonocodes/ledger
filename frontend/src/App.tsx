import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { Nav } from './components/Nav'
import { Feed } from './pages/Feed'
import { Favorites } from './pages/Favorites'
import { Consumed } from './pages/Consumed'
import { ItemDetail } from './pages/ItemDetail'
import { Login } from './pages/admin/Login'
import { AdminItems } from './pages/admin/AdminItems'
import { AdminItemEdit } from './pages/admin/AdminItemEdit'
import { RequireAuth } from './components/RequireAuth'

const queryClient = new QueryClient()

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          <Route
            path="/"
            element={<><Nav /><Feed /></>}
          />
          <Route
            path="/favorites"
            element={<><Nav /><Favorites /></>}
          />
          <Route
            path="/consumed"
            element={<><Nav /><Consumed /></>}
          />
          <Route
            path="/item/:id"
            element={<><Nav /><ItemDetail /></>}
          />
          <Route path="/admin/login" element={<Login />} />
          <Route
            path="/admin"
            element={<RequireAuth><AdminItems /></RequireAuth>}
          />
          <Route
            path="/admin/item/:id"
            element={<RequireAuth><AdminItemEdit /></RequireAuth>}
          />
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  )
}
