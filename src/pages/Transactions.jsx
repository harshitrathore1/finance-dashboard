import { useMemo, useState } from 'react'
import { Plus, Inbox } from 'lucide-react'
import { FilterBar } from '../components/FilterBar'
import { TransactionRow } from '../components/TransactionRow'
import { TransactionModal } from '../components/TransactionModal'
import { useFinanceStore } from '../store/useFinanceStore'

export default function Transactions() {
  const transactions = useFinanceStore((s) => s.transactions)
  const filters = useFinanceStore((s) => s.filters)
  const deleteTransaction = useFinanceStore((s) => s.deleteTransaction)
  const resetFilters = useFinanceStore((s) => s.resetFilters)
  const role = useFinanceStore((s) => s.role)
  const isAdmin = role === 'admin'

  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState(null)

  const filtered = useMemo(() => {
    let list = [...transactions]
    const q = filters.search.trim().toLowerCase()
    if (q) list = list.filter((t) => t.description.toLowerCase().includes(q))
    if (filters.category !== 'All') list = list.filter((t) => t.category === filters.category)
    if (filters.type !== 'All') list = list.filter((t) => t.type === filters.type)

    const bySort = [...list]
    switch (filters.sortBy) {
      case 'date-asc':
        bySort.sort((a, b) => new Date(a.date) - new Date(b.date))
        break
      case 'amount-high':
        bySort.sort((a, b) => b.amount - a.amount)
        break
      case 'amount-low':
        bySort.sort((a, b) => a.amount - b.amount)
        break
      case 'date-desc':
      default:
        bySort.sort((a, b) => new Date(b.date) - new Date(a.date))
    }
    return bySort
  }, [transactions, filters])

  function handleEdit(tx) {
    setEditing(tx)
    setModalOpen(true)
  }

  function handleAdd() {
    setEditing(null)
    setModalOpen(true)
  }

  function closeModal() {
    setModalOpen(false)
    setEditing(null)
  }

  function handleDelete(tx) {
    if (window.confirm(`Delete “${tx.description}”? This cannot be undone.`)) {
      deleteTransaction(tx.id)
    }
  }

  return (
    <div className="relative">
      <FilterBar />

      {isAdmin && (
        <button
          type="button"
          onClick={handleAdd}
          className="interactive fixed bottom-20 right-4 z-30 flex h-14 w-14 items-center justify-center rounded-full border border-[#4FFFB0]/40 bg-[#4FFFB0]/15 text-[#4FFFB0] shadow-[0_0_24px_rgba(79,255,176,0.25)] hover:scale-105 hover:bg-[#4FFFB0]/25 md:bottom-auto md:right-8 md:top-24 md:h-11 md:w-auto md:rounded-lg md:px-4 md:py-2"
          aria-label="Add transaction"
        >
          <Plus className="h-6 w-6 md:hidden" strokeWidth={2} />
          <span className="hidden items-center gap-2 text-sm font-medium md:flex">
            <Plus className="h-4 w-4" />
            Add transaction
          </span>
        </button>
      )}

      <div className="glass-card overflow-hidden rounded-xl">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse text-left lg:min-w-0">
            <thead>
              <tr className="border-b border-[#1E2330] bg-[#0D0F14]/80 text-xs font-medium uppercase tracking-wider text-[#6B7A99]">
                <th className="px-3 py-3 md:px-4">Date</th>
                <th className="px-2 py-3 md:px-4">Description</th>
                <th className="hidden px-4 py-3 md:table-cell">Category</th>
                <th className="hidden px-4 py-3 lg:table-cell">Type</th>
                <th className="px-3 py-3 text-right md:px-4">Amount</th>
                {isAdmin && <th className="hidden px-4 py-3 md:table-cell">Actions</th>}
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={isAdmin ? 6 : 5} className="px-4 py-16 text-center">
                    <div className="mx-auto flex max-w-sm flex-col items-center gap-3">
                      <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[#1E2330] bg-[#151820] text-[#6B7A99]">
                        <Inbox className="h-8 w-8" strokeWidth={1.5} />
                      </div>
                      <p className="text-lg font-medium text-[#E8EBF0]">No transactions found</p>
                      <p className="text-sm text-[#6B7A99]">
                        Try adjusting filters or reset to see all activity.
                      </p>
                      <button
                        type="button"
                        onClick={resetFilters}
                        className="interactive mt-2 rounded-lg border border-[#4FFFB0]/40 bg-[#4FFFB0]/10 px-4 py-2 text-sm font-medium text-[#4FFFB0] hover:bg-[#4FFFB0]/20"
                      >
                        Reset filters
                      </button>
                    </div>
                  </td>
                </tr>
              ) : (
                filtered.map((tx) => (
                  <TransactionRow
                    key={tx.id}
                    tx={tx}
                    isAdmin={isAdmin}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                  />
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      <TransactionModal open={modalOpen} onClose={closeModal} initial={editing} />
    </div>
  )
}
