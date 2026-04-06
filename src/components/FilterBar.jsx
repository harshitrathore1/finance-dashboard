import { Search } from 'lucide-react'
import { CATEGORIES } from '../data/mockData'
import { useFinanceStore } from '../store/useFinanceStore'

const sortOptions = [
  { value: 'date-desc', label: 'Date — Newest' },
  { value: 'date-asc', label: 'Date — Oldest' },
  { value: 'amount-high', label: 'Amount — High to Low' },
  { value: 'amount-low', label: 'Amount — Low to High' },
]

const selectClass =
  'interactive w-full rounded-lg border border-[#1E2330] bg-[#0D0F14] px-3 py-2 text-sm text-[#E8EBF0] hover:border-[#4FFFB0]/35 focus:border-[#4FFFB0]/50 focus:outline-none md:min-w-0'

export function FilterBar() {
  const filters = useFinanceStore((s) => s.filters)
  const setFilter = useFinanceStore((s) => s.setFilter)
  const resetFilters = useFinanceStore((s) => s.resetFilters)

  return (
    <div className="glass-card mb-6 rounded-xl p-4">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-6 lg:items-end">
        <div className="relative lg:col-span-2">
          <label className="mb-1 block text-xs font-medium text-[#6B7A99]">Search</label>
          <Search className="pointer-events-none absolute left-3 top-[30px] h-4 w-4 text-[#6B7A99]" />
          <input
            type="search"
            placeholder="Filter by description…"
            value={filters.search}
            onChange={(e) => setFilter('search', e.target.value)}
            className={`${selectClass} pl-9`}
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-medium text-[#6B7A99]">Category</label>
          <select
            className={selectClass}
            value={filters.category}
            onChange={(e) => setFilter('category', e.target.value)}
          >
            <option value="All">All</option>
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="mb-1 block text-xs font-medium text-[#6B7A99]">Type</label>
          <select
            className={selectClass}
            value={filters.type}
            onChange={(e) => setFilter('type', e.target.value)}
          >
            <option value="All">All</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
        </div>
        <div>
          <label className="mb-1 block text-xs font-medium text-[#6B7A99]">Sort</label>
          <select
            className={selectClass}
            value={filters.sortBy}
            onChange={(e) => setFilter('sortBy', e.target.value)}
          >
            {sortOptions.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </div>
        <div className="flex items-end">
          <button
            type="button"
            onClick={resetFilters}
            className="interactive w-full rounded-lg border border-[#1E2330] bg-[#151820] px-4 py-2 text-sm font-medium text-[#E8EBF0] hover:border-[#4FFFB0]/40 hover:text-[#4FFFB0]"
          >
            Reset Filters
          </button>
        </div>
      </div>
    </div>
  )
}
