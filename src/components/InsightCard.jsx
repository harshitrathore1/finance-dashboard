import { formatCurrency } from '../utils/formatCurrency'

export function InsightCard({ icon: Icon, label, value, description, children }) {
  return (
    <div className="glass-card interactive rounded-xl p-5 transition-[box-shadow,transform] duration-200 ease-out hover:-translate-y-0.5 hover:shadow-[0_0_24px_rgba(79,255,176,0.1)]">
      <div className="flex items-start gap-3">
        {Icon && (
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#1E2330] bg-[#0D0F14] text-[#4FFFB0]">
            <Icon className="h-5 w-5" strokeWidth={1.75} />
          </div>
        )}
        <div className="min-w-0 flex-1">
          <p className="text-xs font-medium uppercase tracking-wider text-[#6B7A99]">{label}</p>
          <p className="font-mono-nums mt-1 text-xl font-bold text-[#E8EBF0]">{value}</p>
          {description && <p className="mt-2 text-sm leading-relaxed text-[#6B7A99]">{description}</p>}
          {children}
        </div>
      </div>
    </div>
  )
}

export function InsightCardCurrency({ icon, label, amount, description, children }) {
  return (
    <InsightCard
      icon={icon}
      label={label}
      value={formatCurrency(amount)}
      description={description}
    >
      {children}
    </InsightCard>
  )
}
