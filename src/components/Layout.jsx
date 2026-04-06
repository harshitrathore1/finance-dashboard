import { Outlet, useLocation } from 'react-router-dom'
import { useState } from 'react'
import { Menu, LayoutDashboard, ListOrdered, Lightbulb } from 'lucide-react'
import { NavLink } from 'react-router-dom'
import { Sidebar } from './Sidebar'
import { Topbar } from './Topbar'
import { useFinanceStore } from '../store/useFinanceStore'

const titles = {
  '/': 'Dashboard',
  '/transactions': 'Transactions',
  '/insights': 'Insights',
}

const bottomNav = [
  { to: '/', label: 'Home', icon: LayoutDashboard, end: true },
  { to: '/transactions', label: 'Txns', icon: ListOrdered },
  { to: '/insights', label: 'Insights', icon: Lightbulb },
]

export function Layout() {
  const location = useLocation()
  const role = useFinanceStore((s) => s.role)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const title = titles[location.pathname] ?? 'FinSight'

  return (
    <div className="min-h-dvh bg-[#0D0F14] text-[#E8EBF0]">
      <Sidebar mobileOpen={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} />

      <div className="lg:pl-[240px]">
        <div className="flex items-center gap-2 border-b border-[#1E2330] bg-[#0D0F14]/90 px-3 py-2 lg:hidden">
          <button
            type="button"
            aria-label="Open menu"
            onClick={() => setMobileMenuOpen(true)}
            className="interactive rounded-lg border border-[#1E2330] p-2 text-[#E8EBF0] hover:border-[#4FFFB0]/40"
          >
            <Menu className="h-5 w-5" />
          </button>
          <span className="font-semibold">
            Fin<span className="text-[#4FFFB0]">Sight</span>
          </span>
        </div>

        <Topbar title={title} />

        {role === 'viewer' && (
          <div className="border-b border-sky-500/20 bg-sky-500/5 px-4 py-2 text-center text-xs text-sky-200/90 md:px-6 md:text-left">
            You are in View-only mode. Switch to Admin in the sidebar to add or edit transactions.
          </div>
        )}

        <main className="p-4 pb-24 md:p-6 md:pb-6">
          <Outlet />
        </main>
      </div>

      <nav className="fixed bottom-0 left-0 right-0 z-40 flex items-stretch justify-around border-t border-[#1E2330] bg-[#151820]/95 px-2 py-2 backdrop-blur-xl md:hidden">
        {bottomNav.map((item) => {
          const NavIcon = item.icon
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `interactive flex flex-1 flex-col items-center gap-0.5 rounded-lg py-2 text-[10px] font-medium ${
                  isActive ? 'text-[#4FFFB0]' : 'text-[#6B7A99]'
                }`
              }
            >
              <NavIcon className="h-5 w-5" strokeWidth={1.75} />
              {item.label}
            </NavLink>
          )
        })}
      </nav>
    </div>
  )
}
