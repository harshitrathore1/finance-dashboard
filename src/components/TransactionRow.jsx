import { Pencil, Trash2 } from 'lucide-react'
import { formatDisplayDate } from '../utils/dateHelpers'
import { formatCurrency } from '../utils/formatCurrency'
import { getCategoryBadgeClass } from '../utils/categoryColors'

export function TransactionRow({ tx, isAdmin, onEdit, onDelete }) {
  const income = tx.type === 'income'

  return (
    <tr className="border-b border-[#1E2330] transition-colors duration-200 hover:bg-[#151820]/80">
      <td className="whitespace-nowrap px-3 py-3 text-xs text-[#6B7A99] md:px-4 md:text-sm">
        {formatDisplayDate(tx.date)}
      </td>
      <td className="max-w-[100px] px-2 py-3 md:max-w-[220px] md:px-4">
        <p className="truncate text-sm text-[#E8EBF0]">{tx.description}</p>
      </td>
      <td className="hidden px-4 py-3 md:table-cell">
        <span
          className={`inline-flex rounded-md border px-2 py-0.5 text-xs font-medium ${getCategoryBadgeClass(tx.category)}`}
        >
          {tx.category}
        </span>
      </td>
      <td className="hidden px-4 py-3 text-sm capitalize text-[#6B7A99] lg:table-cell">{tx.type}</td>
      <td
        className={`font-mono-nums whitespace-nowrap px-3 py-3 text-right text-sm font-semibold md:px-4 ${income ? 'text-[#4FFFB0]' : 'text-[#FF4F6A]'}`}
      >
        {income ? '+' : '−'}
        {formatCurrency(tx.amount)}
      </td>
      {isAdmin && (
        <td className="hidden px-4 py-3 md:table-cell">
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => onEdit(tx)}
              className="interactive rounded-lg p-2 text-[#6B7A99] hover:bg-[#1E2330] hover:text-[#4FFFB0]"
              aria-label="Edit"
            >
              <Pencil className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => onDelete(tx)}
              className="interactive rounded-lg p-2 text-[#6B7A99] hover:bg-[#1E2330] hover:text-[#FF4F6A]"
              aria-label="Delete"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        </td>
      )}
    </tr>
  )
}
