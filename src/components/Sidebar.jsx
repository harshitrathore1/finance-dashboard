import { NavLink } from 'react-router-dom'
import { LayoutDashboard, ListOrdered, Lightbulb, ChevronDown } from 'lucide-react'
import { useState, useRef, useEffect } from 'react'
import { useFinanceStore } from '../store/useFinanceStore'

const nav = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/transactions', label: 'Transactions', icon: ListOrdered },
  { to: '/insights', label: 'Insights', icon: Lightbulb },
]

export function Sidebar({ mobileOpen, onClose }) {
  const role = useFinanceStore((s) => s.role)
  const setRole = useFinanceStore((s) => s.setRole)
  const [ddOpen, setDdOpen] = useState(false)
  const ddRef = useRef(null)

  useEffect(() => {
    function handleClick(e) {
      if (ddRef.current && !ddRef.current.contains(e.target)) setDdOpen(false)
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  const linkClass = ({ isActive }) =>
    `interactive flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-[box-shadow,background-color,color] duration-200 ease-out ${
      isActive
        ? 'bg-[#1E2330] text-[#4FFFB0] shadow-[0_0_16px_rgba(79,255,176,0.12)]'
        : 'text-[#6B7A99] hover:bg-[#151820] hover:text-[#E8EBF0]'
    }`

  return (
    <>
      {mobileOpen && (
        <button
          type="button"
          aria-label="Close menu"
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
          onClick={onClose}
        />
      )}
      <aside
        className={`fixed bottom-0 left-0 top-0 z-50 flex w-[240px] flex-col border-r border-[#1E2330] bg-[#151820]/95 backdrop-blur-xl transition-transform duration-200 ease-out lg:translate-x-0 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="flex h-14 items-center border-b border-[#1E2330] px-4">
          <span className="font-semibold tracking-tight text-[#E8EBF0]">
            Fin<span className="text-[#4FFFB0]">Sight</span>
          </span>
        </div>
        <nav className="flex flex-1 flex-col gap-1 p-3">
          {nav.map((item) => {
            const NavIcon = item.icon
            return (
              <NavLink key={item.to} to={item.to} end={item.end} className={linkClass} onClick={onClose}>
                <NavIcon className="h-5 w-5 shrink-0 opacity-90" strokeWidth={1.75} />
                {item.label}
              </NavLink>
            )
          })}
        </nav>
        <div className="border-t border-[#1E2330] p-3" ref={ddRef}>
          <p className="mb-2 px-1 text-[10px] font-medium uppercase tracking-wider text-[#6B7A99]">Role</p>
          <div className="relative">
            <button
              type="button"
              onClick={() => setDdOpen((o) => !o)}
              className="interactive flex w-full items-center justify-between rounded-lg border border-[#1E2330] bg-[#0D0F14] px-3 py-2 text-left text-sm text-[#E8EBF0] hover:border-[#4FFFB0]/35"
            >
              <span>{role === 'admin' ? 'Admin' : 'Viewer'}</span>
              <ChevronDown className={`h-4 w-4 text-[#6B7A99] transition-transform duration-200 ${ddOpen ? 'rotate-180' : ''}`} />
            </button>
            {ddOpen && (
              <ul className="absolute bottom-full left-0 right-0 z-10 mb-1 overflow-hidden rounded-lg border border-[#1E2330] bg-[#151820] py-1 shadow-xl">
                {['viewer', 'admin'].map((r) => (
                  <li key={r}>
                    <button
                      type="button"
                      className={`interactive w-full px-3 py-2 text-left text-sm hover:bg-[#1E2330] ${
                        role === r ? 'text-[#4FFFB0]' : 'text-[#E8EBF0]'
                      }`}
                      onClick={() => {
                        setRole(r)
                        setDdOpen(false)
                      }}
                    >
                      {r === 'admin' ? 'Admin' : 'Viewer'}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </aside>
    </>
  )
}
