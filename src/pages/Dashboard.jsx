import { useMemo } from 'react'
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts'
import {
  Wallet,
  TrendingUp,
  TrendingDown,
  PiggyBank,
  Utensils,
  Clapperboard,
  Bus,
  Zap,
  HeartPulse,
  ShoppingBag,
  Banknote,
  Briefcase,
} from 'lucide-react'
import { SummaryCard } from '../components/SummaryCard'
import { useFinanceStore } from '../store/useFinanceStore'
import { MONTHS } from '../data/mockData'
import { monthKeyFromIso, formatDisplayDate } from '../utils/dateHelpers'
import { formatCurrency } from '../utils/formatCurrency'
import { chartTooltipProps, DONUT_COLORS } from '../utils/chartTheme'
import { getCategoryBadgeClass } from '../utils/categoryColors'

const categoryIcons = {
  Food: Utensils,
  Entertainment: Clapperboard,
  Transport: Bus,
  Utilities: Zap,
  Health: HeartPulse,
  Shopping: ShoppingBag,
  Income: Banknote,
  Freelance: Briefcase,
}

function comparePeriods(transactions) {
  const byMonth = (key) =>
    transactions.filter((t) => monthKeyFromIso(t.date) === key)

  const keys = MONTHS.map((m) => m.key)
  const lastKey = keys[keys.length - 1]
  const prevKey = keys[keys.length - 2]

  const sumIncome = (list) => list.filter((t) => t.type === 'income').reduce((a, t) => a + t.amount, 0)
  const sumExpense = (list) => list.filter((t) => t.type === 'expense').reduce((a, t) => a + t.amount, 0)

  const last = byMonth(lastKey)
  const prev = byMonth(prevKey)
  const incLast = sumIncome(last)
  const incPrev = sumIncome(prev)
  const expLast = sumExpense(last)
  const expPrev = sumExpense(prev)
  const rateLast = incLast === 0 ? 0 : ((incLast - expLast) / incLast) * 100
  const ratePrev = incPrev === 0 ? 0 : ((incPrev - expPrev) / incPrev) * 100

  return { incLast, incPrev, expLast, expPrev, rateLast, ratePrev }
}

export default function Dashboard() {
  const transactions = useFinanceStore((s) => s.transactions)

  const totals = useMemo(() => {
    const income = transactions.filter((t) => t.type === 'income').reduce((a, t) => a + t.amount, 0)
    const expense = transactions.filter((t) => t.type === 'expense').reduce((a, t) => a + t.amount, 0)
    const balance = income - expense
    const savingsRate = income === 0 ? 0 : ((income - expense) / income) * 100
    return { income, expense, balance, savingsRate }
  }, [transactions])

  const period = useMemo(() => comparePeriods(transactions), [transactions])

  const balanceTrend = useMemo(() => {
    return MONTHS.reduce(
      (acc, m) => {
        const monthTx = transactions.filter((t) => monthKeyFromIso(t.date) === m.key)
        const net = monthTx.reduce(
          (sum, t) => sum + (t.type === 'income' ? t.amount : -t.amount),
          0
        )
        const balance = acc.running + net
        acc.rows.push({ name: m.label, balance, net })
        return { running: balance, rows: acc.rows }
      },
      { running: 0, rows: [] }
    ).rows
  }, [transactions])

  const runningPrev = useMemo(() => {
    if (balanceTrend.length < 2) return 0
    return balanceTrend[balanceTrend.length - 2].balance
  }, [balanceTrend])
  const runningLast = balanceTrend.length ? balanceTrend[balanceTrend.length - 1].balance : 0
  const balanceTrendDir = runningLast >= runningPrev ? 'up' : 'down'

  const categorySpend = useMemo(() => {
    const map = {}
    transactions
      .filter((t) => t.type === 'expense')
      .forEach((t) => {
        map[t.category] = (map[t.category] ?? 0) + t.amount
      })
    const entries = Object.entries(map)
      .map(([name, value]) => ({ name, value }))
      .filter((x) => x.value > 0)
    const total = entries.reduce((a, x) => a + x.value, 0)
    return { entries, total }
  }, [transactions])

  const pieData = useMemo(
    () =>
      categorySpend.entries.map((e) => ({
        ...e,
        pct: categorySpend.total ? (e.value / categorySpend.total) * 100 : 0,
      })),
    [categorySpend]
  )

  const recent = useMemo(() => {
    return [...transactions]
      .sort((a, b) => new Date(b.date) - new Date(a.date))
      .slice(0, 5)
  }, [transactions])

  const incTrend = period.incLast >= period.incPrev ? 'up' : 'down'
  const expTrend = period.expLast <= period.expPrev ? 'up' : 'down'
  const rateTrend = period.rateLast >= period.ratePrev ? 'up' : 'down'

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <SummaryCard
          label="Total Balance"
          value={totals.balance}
          trend={balanceTrendDir}
          trendLabel={`vs end of ${MONTHS[MONTHS.length - 2]?.label ?? 'prior month'}`}
          subValue={runningLast >= runningPrev ? 'Up' : 'Down'}
        />
        <SummaryCard
          label="Total Income"
          value={totals.income}
          trend={incTrend}
          trendLabel="Last month vs previous"
          subValue={incTrend === 'up' ? 'Up' : 'Down'}
        />
        <SummaryCard
          label="Total Expenses"
          value={totals.expense}
          trend={expTrend}
          trendLabel="Lower is better"
          subValue={expTrend === 'up' ? 'Down' : 'Up'}
        />
        <SummaryCard
          label="Savings Rate"
          value={totals.savingsRate}
          isPercent
          trend={rateTrend}
          trendLabel="Of total income retained"
          subValue={rateTrend === 'up' ? 'Up' : 'Down'}
        />
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <div className="glass-card interactive rounded-xl p-4 md:p-6">
          <h2 className="mb-4 text-sm font-semibold text-[#E8EBF0]">Balance trend</h2>
          <div className="h-[280px] w-full min-w-0">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={balanceTrend} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
                <defs>
                  <filter id="lineGlow" x="-20%" y="-20%" width="140%" height="140%">
                    <feGaussianBlur stdDeviation="4" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                  <linearGradient id="balanceStroke" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#4FFFB0" stopOpacity={0.85} />
                    <stop offset="100%" stopColor="#22D3EE" stopOpacity={0.9} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1E2330" vertical={false} />
                <XAxis dataKey="name" tick={{ fill: '#6B7A99', fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis
                  tick={{ fill: '#6B7A99', fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`}
                />
                <Tooltip
                  {...chartTooltipProps}
                  formatter={(val) => [formatCurrency(val), 'Balance']}
                />
                <Line
                  type="monotone"
                  dataKey="balance"
                  stroke="url(#balanceStroke)"
                  strokeWidth={2.5}
                  dot={{ fill: '#4FFFB0', strokeWidth: 0, r: 3 }}
                  activeDot={{ r: 5, fill: '#4FFFB0', stroke: '#0D0F14' }}
                  filter="url(#lineGlow)"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass-card interactive rounded-xl p-4 md:p-6">
          <h2 className="mb-4 text-sm font-semibold text-[#E8EBF0]">Spending by category</h2>
          {pieData.length === 0 ? (
            <p className="py-12 text-center text-sm text-[#6B7A99]">No expense data for charts yet.</p>
          ) : (
            <div className="flex flex-col items-stretch gap-4 md:flex-row md:items-start md:gap-8">
              <div className="mx-auto h-[240px] w-full max-w-[280px] shrink-0">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={pieData}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      innerRadius={68}
                      outerRadius={96}
                      paddingAngle={2}
                    >
                      {pieData.map((_, i) => (
                        <Cell key={i} fill={DONUT_COLORS[i % DONUT_COLORS.length]} stroke="#0D0F14" strokeWidth={2} />
                      ))}
                    </Pie>
                    <Tooltip
                      {...chartTooltipProps}
                      formatter={(val, _name, item) => {
                        const p = item?.payload
                        const pct = p?.pct
                        return [`${formatCurrency(val)} (${pct != null ? pct.toFixed(1) : 0}%)`, p?.name ?? 'Amount']
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <ul className="flex min-w-0 flex-1 flex-col gap-2 text-sm">
                {pieData.map((d, i) => (
                  <li
                    key={d.name}
                    className="flex items-center justify-between gap-2 rounded-lg border border-[#1E2330]/80 bg-[#0D0F14]/40 px-3 py-2"
                  >
                    <span className="flex min-w-0 items-center gap-2">
                      <span
                        className="h-2.5 w-2.5 shrink-0 rounded-full"
                        style={{ backgroundColor: DONUT_COLORS[i % DONUT_COLORS.length] }}
                      />
                      <span className="truncate text-[#E8EBF0]">{d.name}</span>
                    </span>
                    <span className="font-mono-nums shrink-0 text-xs text-[#6B7A99]">
                      {formatCurrency(d.value)} ({d.pct.toFixed(1)}%)
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>

      <div className="glass-card interactive rounded-xl p-4 md:p-6">
        <h2 className="mb-4 text-sm font-semibold text-[#E8EBF0]">Recent transactions</h2>
        <ul className="space-y-3">
          {recent.map((tx) => {
            const Icon = categoryIcons[tx.category] ?? Wallet
            const inc = tx.type === 'income'
            return (
              <li
                key={tx.id}
                className="flex items-center gap-3 rounded-lg border border-[#1E2330] bg-[#0D0F14]/50 px-3 py-3 transition-[box-shadow,border-color] duration-200 hover:border-[#4FFFB0]/25 hover:shadow-[0_0_16px_rgba(79,255,176,0.06)]"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#1E2330] bg-[#151820] text-[#4FFFB0]">
                  <Icon className="h-5 w-5" strokeWidth={1.75} />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-medium text-[#E8EBF0]">{tx.description}</p>
                  <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-[#6B7A99]">
                    <span
                      className={`rounded border px-1.5 py-0.5 ${getCategoryBadgeClass(tx.category)}`}
                    >
                      {tx.category}
                    </span>
                    <span>{formatDisplayDate(tx.date)}</span>
                  </div>
                </div>
                <span
                  className={`font-mono-nums shrink-0 text-sm font-semibold ${inc ? 'text-[#4FFFB0]' : 'text-[#FF4F6A]'}`}
                >
                  {inc ? '+' : '−'}
                  {formatCurrency(tx.amount)}
                </span>
              </li>
            )
          })}
        </ul>
      </div>
    </div>
  )
}
