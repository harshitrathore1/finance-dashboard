import { useFinanceStore } from '../store/useFinanceStore'

export function Topbar({ title }) {
  const role = useFinanceStore((s) => s.role)
  const isAdmin = role === 'admin'

  return (
    <header className="sticky top-0 z-30 flex h-14 shrink-0 items-center justify-between border-b border-[#1E2330] bg-[#0D0F14]/80 px-4 backdrop-blur-md md:px-6">
      <h1 className="text-lg font-semibold tracking-tight text-[#E8EBF0] md:text-xl">{title}</h1>
      <span
        className={`interactive inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium ${
          isAdmin
            ? 'border-amber-500/40 bg-amber-500/10 text-amber-300'
            : 'border-sky-500/40 bg-sky-500/10 text-sky-300'
        }`}
      >
        {isAdmin ? 'Admin' : 'Viewer'}
      </span>
    </header>
  )
}
