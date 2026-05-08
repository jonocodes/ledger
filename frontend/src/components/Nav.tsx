import { NavLink } from 'react-router-dom'

const links = [
  { to: '/', label: 'All' },
  { to: '/favorites', label: 'Favorites' },
  { to: '/consumed', label: 'Consumed' },
]

export function Nav() {
  return (
    <nav className="border-b border-gray-200 mb-6">
      <div className="max-w-2xl mx-auto px-4 flex items-center gap-6 h-12">
        <span className="font-bold text-gray-900 mr-4">Ledger</span>
        {links.map(({ to, label }) => (
          <NavLink
            key={to}
            to={to}
            end
            className={({ isActive }) =>
              `text-sm font-medium ${isActive ? 'text-gray-900 border-b-2 border-gray-900' : 'text-gray-500 hover:text-gray-900'}`
            }
          >
            {label}
          </NavLink>
        ))}
      </div>
    </nav>
  )
}
