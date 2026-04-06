import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { TRANSACTIONS } from '../data/mockData'

const defaultFilters = {
  search: '',
  category: 'All',
  type: 'All',
  sortBy: 'date-desc',
}

export const useFinanceStore = create(
  persist(
    (set) => ({
      transactions: TRANSACTIONS,
      role: 'viewer',
      filters: { ...defaultFilters },

      setRole: (role) => set({ role: role === 'admin' ? 'admin' : 'viewer' }),

      setFilter: (key, value) =>
        set((s) => ({
          filters: { ...s.filters, [key]: value },
        })),

      addTransaction: (tx) =>
        set((s) => ({
          transactions: [
            {
              id: tx.id ?? `tx-${Date.now()}`,
              date: tx.date,
              description: tx.description,
              category: tx.category,
              amount: Number(tx.amount),
              type: tx.type,
            },
            ...s.transactions,
          ],
        })),

      editTransaction: (id, updates) =>
        set((s) => ({
          transactions: s.transactions.map((t) =>
            t.id === id ? { ...t, ...updates, amount: updates.amount != null ? Number(updates.amount) : t.amount } : t
          ),
        })),

      deleteTransaction: (id) =>
        set((s) => ({
          transactions: s.transactions.filter((t) => t.id !== id),
        })),

      resetFilters: () => set({ filters: { ...defaultFilters } }),
    }),
    {
      name: 'finance-storage',
      partialize: (state) => ({
        transactions: state.transactions,
        role: state.role,
      }),
    }
  )
)
