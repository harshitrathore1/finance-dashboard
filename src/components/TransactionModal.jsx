import { useState } from 'react'
import { X } from 'lucide-react'
import { CATEGORIES } from '../data/mockData'
import { useFinanceStore } from '../store/useFinanceStore'

const emptyForm = {
  description: '',
  amount: '',
  category: 'Food',
  type: 'expense',
  date: '',
}

function formFromInitial(initial) {
  if (initial) {
    return {
      description: initial.description ?? '',
      amount: String(initial.amount ?? ''),
      category: initial.category ?? 'Food',
      type: initial.type ?? 'expense',
      date: initial.date?.slice(0, 10) ?? '',
    }
  }
  const today = new Date().toISOString().slice(0, 10)
  return { ...emptyForm, date: today }
}

function TransactionForm({ initial, onClose }) {
  const addTransaction = useFinanceStore((s) => s.addTransaction)
  const editTransaction = useFinanceStore((s) => s.editTransaction)
  const [form, setForm] = useState(() => formFromInitial(initial))
  const [errors, setErrors] = useState({})

  function validate() {
    const e = {}
    if (!form.description?.trim()) e.description = 'Required'
    if (form.amount === '' || Number.isNaN(Number(form.amount)) || Number(form.amount) < 0)
      e.amount = 'Valid amount required'
    if (!form.category) e.category = 'Required'
    if (!form.type) e.type = 'Required'
    if (!form.date) e.date = 'Required'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  function handleSubmit(ev) {
    ev.preventDefault()
    if (!validate()) return
    const payload = {
      description: form.description.trim(),
      amount: Number(form.amount),
      category: form.category,
      type: form.type,
      date: new Date(form.date + 'T12:00:00.000Z').toISOString(),
    }
    if (initial?.id) {
      editTransaction(initial.id, payload)
    } else {
      addTransaction(payload)
    }
    onClose()
  }

  return (
    <div className="glass-card relative z-10 w-full max-w-md rounded-xl p-6 shadow-[0_0_40px_rgba(79,255,176,0.08)]">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-[#E8EBF0]">{initial ? 'Edit transaction' : 'Add transaction'}</h2>
        <button
          type="button"
          onClick={onClose}
          className="interactive rounded-lg p-2 text-[#6B7A99] hover:bg-[#1E2330] hover:text-[#E8EBF0]"
        >
          <X className="h-5 w-5" />
        </button>
      </div>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="mb-1 block text-xs text-[#6B7A99]">Description</label>
          <input
            className="interactive w-full rounded-lg border border-[#1E2330] bg-[#0D0F14] px-3 py-2 text-sm text-[#E8EBF0] hover:border-[#4FFFB0]/35 focus:border-[#4FFFB0]/50 focus:outline-none"
            value={form.description}
            onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
          />
          {errors.description && <p className="mt-1 text-xs text-[#FF4F6A]">{errors.description}</p>}
        </div>
        <div>
          <label className="mb-1 block text-xs text-[#6B7A99]">Amount (₹)</label>
          <input
            type="number"
            min="0"
            step="1"
            className="font-mono-nums interactive w-full rounded-lg border border-[#1E2330] bg-[#0D0F14] px-3 py-2 text-sm text-[#E8EBF0] hover:border-[#4FFFB0]/35 focus:border-[#4FFFB0]/50 focus:outline-none"
            value={form.amount}
            onChange={(e) => setForm((f) => ({ ...f, amount: e.target.value }))}
          />
          {errors.amount && <p className="mt-1 text-xs text-[#FF4F6A]">{errors.amount}</p>}
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="mb-1 block text-xs text-[#6B7A99]">Category</label>
            <select
              className="interactive w-full rounded-lg border border-[#1E2330] bg-[#0D0F14] px-3 py-2 text-sm text-[#E8EBF0] hover:border-[#4FFFB0]/35"
              value={form.category}
              onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}
            >
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="mb-1 block text-xs text-[#6B7A99]">Type</label>
            <select
              className="interactive w-full rounded-lg border border-[#1E2330] bg-[#0D0F14] px-3 py-2 text-sm text-[#E8EBF0] hover:border-[#4FFFB0]/35"
              value={form.type}
              onChange={(e) => setForm((f) => ({ ...f, type: e.target.value }))}
            >
              <option value="income">Income</option>
              <option value="expense">Expense</option>
            </select>
          </div>
        </div>
        <div>
          <label className="mb-1 block text-xs text-[#6B7A99]">Date</label>
          <input
            type="date"
            className="interactive w-full rounded-lg border border-[#1E2330] bg-[#0D0F14] px-3 py-2 text-sm text-[#E8EBF0] hover:border-[#4FFFB0]/35"
            value={form.date}
            onChange={(e) => setForm((f) => ({ ...f, date: e.target.value }))}
          />
          {errors.date && <p className="mt-1 text-xs text-[#FF4F6A]">{errors.date}</p>}
        </div>
        <div className="flex justify-end gap-2 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="interactive rounded-lg border border-[#1E2330] px-4 py-2 text-sm text-[#6B7A99] hover:border-[#4FFFB0]/30 hover:text-[#E8EBF0]"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="interactive rounded-lg bg-[#4FFFB0]/15 px-4 py-2 text-sm font-medium text-[#4FFFB0] ring-1 ring-[#4FFFB0]/40 hover:bg-[#4FFFB0]/25 hover:shadow-[0_0_20px_rgba(79,255,176,0.2)]"
          >
            {initial ? 'Save changes' : 'Add transaction'}
          </button>
        </div>
      </form>
    </div>
  )
}

export function TransactionModal({ open, onClose, initial }) {
  if (!open) return null

  return (
    <div className="fixed inset-0 z-[100] flex items-end justify-center p-4 sm:items-center">
      <button
        type="button"
        aria-label="Close"
        className="absolute inset-0 bg-black/70 backdrop-blur-sm transition-opacity duration-200"
        onClick={onClose}
      />
      <TransactionForm key={initial?.id ?? 'new'} initial={initial} onClose={onClose} />
    </div>
  )
}
