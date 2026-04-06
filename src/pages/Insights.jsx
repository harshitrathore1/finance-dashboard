import { useMemo } from 'react'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts'
import {
  PieChart as PieIcon,
  BarChart3,
  Medal,
  Receipt,
  Calculator,
  Flame,
} from 'lucide-react'
import { InsightCard, InsightCardCurrency } from '../components/InsightCard'
import { useFinanceStore } from '../store/useFinanceStore'
import { MONTHS } from '../data/mockData'
import { monthKeyFromIso } from '../utils/dateHelpers'
import { formatCurrency } from '../utils/formatCurrency'
import { chartTooltipProps } from '../utils/chartTheme'

const STREAK_THRESHOLD = 5000

export default function Insights() {
  const transactions = useFinanceStore((s) => s.transactions)

  const expenseByCategory = useMemo(() => {
    const m = {}
    transactions
      .filter((t) => t.type === 'expense')
      .forEach((t) => {
        m[t.category] = (m[t.category] ?? 0) + t.amount
      })
    return m
  }, [transactions])

  const totalExpense = useMemo(
    () => Object.values(expenseByCategory).reduce((a, v) => a + v, 0),
    [expenseByCategory]
  )

  const highestCategory = useMemo(() => {
    const entries = Object.entries(expenseByCategory)
    if (!entries.length) return null
    return entries.reduce((best, cur) => (cur[1] > best[1] ? cur : best))
  }, [expenseByCategory])

  const top3Categories = useMemo(() => {
    return Object.entries(expenseByCategory)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 3)
      .map(([name, amount]) => ({
        name,
        amount,
        pct: totalExpense ? (amount / totalExpense) * 100 : 0,
      }))
  }, [expenseByCategory, totalExpense])

  const monthlyBars = useMemo(() => {
    return MONTHS.map((m) => {
      const monthTx = transactions.filter((t) => monthKeyFromIso(t.date) === m.key)
      const income = monthTx.filter((t) => t.type === 'income').reduce((a, t) => a + t.amount, 0)
      const expense = monthTx.filter((t) => t.type === 'expense').reduce((a, t) => a + t.amount, 0)
      return { name: m.label, income, expense }
    })
  }, [transactions])

  const biggestExpense = useMemo(() => {
    const expenses = transactions.filter((t) => t.type === 'expense')
    if (!expenses.length) return null
    return expenses.reduce((max, t) => (t.amount > max.amount ? t : max))
  }, [transactions])

  const avgMonthlySpend = useMemo(() => {
    const sums = MONTHS.map((m) =>
      transactions
        .filter((t) => t.type === 'expense' && monthKeyFromIso(t.date) === m.key)
        .reduce((a, t) => a + t.amount, 0)
    )
    const nonZero = sums.filter((s) => s > 0).length
    const total = sums.reduce((a, s) => a + s, 0)
    return nonZero ? total / MONTHS.length : 0
  }, [transactions])

  const spendingStreak = useMemo(() => {
    const expensePerMonth = MONTHS.map((m) =>
      transactions
        .filter((t) => t.type === 'expense' && monthKeyFromIso(t.date) === m.key)
        .reduce((a, t) => a + t.amount, 0)
    )
    let streak = 0
    for (let i = expensePerMonth.length - 1; i >= 0; i--) {
      if (expensePerMonth[i] > STREAK_THRESHOLD) streak += 1
      else break
    }
    return streak
  }, [transactions])

  const maxBar = useMemo(() => {
    return Math.max(
      1,
      ...monthlyBars.flatMap((d) => [d.income, d.expense])
    )
  }, [monthlyBars])

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {highestCategory ? (
          <InsightCardCurrency
            icon={PieIcon}
            label="Highest spending category"
            amount={highestCategory[1]}
            description={`${highestCategory[0]} leads your expense breakdown in the tracked window.`}
          >
            <div className="mt-3 h-2 overflow-hidden rounded-full bg-[#1E2330]">
              <div
                className="h-full rounded-full bg-[#4FFFB0] transition-all duration-500"
                style={{
                  width: `${totalExpense ? (highestCategory[1] / totalExpense) * 100 : 0}%`,
                }}
              />
            </div>
          </InsightCardCurrency>
        ) : (
          <InsightCard
            icon={PieIcon}
            label="Highest spending category"
            value="—"
            description="No expense transactions yet."
          />
        )}

        <InsightCard
          icon={Medal}
          label="Biggest single transaction"
          value={biggestExpense ? formatCurrency(biggestExpense.amount) : '—'}
          description={
            biggestExpense
              ? `${biggestExpense.description} · ${biggestExpense.category}`
              : 'No expenses recorded.'
          }
        />

        <InsightCardCurrency
          icon={Calculator}
          label="Average monthly spend"
          amount={avgMonthlySpend}
          description="Total expenses divided by the six-month window (includes months with no spend)."
        />

        <InsightCard
          icon={Flame}
          label="Spending streak insight"
          value={
            spendingStreak > 0
              ? `${spendingStreak} consecutive month${spendingStreak === 1 ? '' : 's'}`
              : 'No active streak'
          }
          description={
            spendingStreak > 0
              ? `You've spent more than ${formatCurrency(STREAK_THRESHOLD)} in ${spendingStreak} consecutive month${spendingStreak === 1 ? '' : 's'} (most recent months first).`
              : `No streak ending this month above ${formatCurrency(STREAK_THRESHOLD)} per month.`
          }
        />
      </div>

      <div className="glass-card interactive rounded-xl p-4 md:p-6">
        <div className="mb-4 flex items-center gap-2">
          <BarChart3 className="h-5 w-5 text-[#4FFFB0]" />
          <h2 className="text-sm font-semibold text-[#E8EBF0]">Monthly comparison</h2>
        </div>
        <div className="h-[300px] w-full min-w-0">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={monthlyBars} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1E2330" vertical={false} />
              <XAxis dataKey="name" tick={{ fill: '#6B7A99', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis
                tick={{ fill: '#6B7A99', fontSize: 11 }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`}
                domain={[0, maxBar]}
              />
              <Tooltip
                {...chartTooltipProps}
                formatter={(val) => formatCurrency(val)}
              />
              <Legend
                wrapperStyle={{ fontSize: 12, color: '#6B7A99' }}
                formatter={(value) => <span className="text-[#E8EBF0]">{value}</span>}
              />
              <Bar dataKey="income" name="Income" fill="#4FFFB0" radius={[4, 4, 0, 0]} maxBarSize={28} />
              <Bar dataKey="expense" name="Expenses" fill="#FF4F6A" radius={[4, 4, 0, 0]} maxBarSize={28} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="glass-card interactive rounded-xl p-4 md:p-6">
        <div className="mb-4 flex items-center gap-2">
          <Receipt className="h-5 w-5 text-[#4FFFB0]" />
          <h2 className="text-sm font-semibold text-[#E8EBF0]">Top 3 expense categories</h2>
        </div>
        {top3Categories.length === 0 ? (
          <p className="text-sm text-[#6B7A99]">No expenses to rank yet.</p>
        ) : (
          <ol className="space-y-4">
            {top3Categories.map((c, i) => (
              <li key={c.name} className="flex items-center gap-4">
                <span className="font-mono-nums flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#1E2330] text-sm font-bold text-[#4FFFB0]">
                  {i + 1}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-medium text-[#E8EBF0]">{c.name}</span>
                    <span className="font-mono-nums text-sm text-[#6B7A99]">
                      {formatCurrency(c.amount)} · {c.pct.toFixed(1)}%
                    </span>
                  </div>
                  <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-[#1E2330]">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#FF4F6A] to-[#4FFFB0]/60"
                      style={{ width: `${c.pct}%` }}
                    />
                  </div>
                </div>
              </li>
            ))}
          </ol>
        )}
      </div>
    </div>
  )
}
