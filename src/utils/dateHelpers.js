import { format, parseISO, isValid } from 'date-fns'

export function formatDisplayDate(iso) {
  if (!iso) return '—'
  const d = typeof iso === 'string' ? parseISO(iso) : iso
  return isValid(d) ? format(d, 'dd MMM yyyy') : '—'
}

export function formatShortDate(iso) {
  if (!iso) return '—'
  const d = typeof iso === 'string' ? parseISO(iso) : iso
  return isValid(d) ? format(d, 'dd MMM') : '—'
}

export function monthKeyFromIso(iso) {
  const d = typeof iso === 'string' ? parseISO(iso) : iso
  return isValid(d) ? format(d, 'yyyy-MM') : null
}
