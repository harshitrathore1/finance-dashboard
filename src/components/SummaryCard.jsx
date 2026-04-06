import { TrendingUp, TrendingDown, Minus } from 'lucide-react'
import { formatCurrency, formatPercent } from '../utils/formatCurrency'

export function SummaryCard({ label, value, subValue, trend, trendLabel, isPercent }) {
  const display = isPercent ? formatPercent(value) : formatCurrency(value)
  const TrendIcon = trend === 'up' ? TrendingUp : trend === 'down' ? TrendingDown : Minus
  const trendColor =
    trend === 'up' ? 'text-[#4FFFB0]' : trend === 'down' ? 'text-[#FF4F6A]' : 'text-[#6B7A99]'

  return (
    <div className="glass-card interactive group rounded-xl p-4 transition-[box-shadow,transform] duration-200 ease-out hover:-translate-y-0.5 hover:shadow-[0_0_24px_rgba(79,255,176,0.12)] md:p-5">
      <p className="text-xs font-medium uppercase tracking-wider text-[#6B7A99]">{label}</p>
      <div className="mt-2 flex items-end justify-between gap-2">
        <p className="font-mono-nums text-2xl font-bold tracking-tight text-[#E8EBF0] md:text-3xl">{display}</p>
        <div className={`flex items-center gap-1 ${trendColor}`} title={trendLabel}>
          <TrendIcon className="h-4 w-4 shrink-0" strokeWidth={2} />
          {subValue != null && (
            <span className="font-mono-nums text-xs font-medium">{subValue}</span>
          )}
        </div>
      </div>
      {trendLabel && <p className="mt-2 text-xs text-[#6B7A99]">{trendLabel}</p>}
    </div>
  )
}
