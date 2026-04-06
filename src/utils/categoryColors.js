/** Tailwind classes for category badges (dark theme) */
export const categoryBadgeClass = {
  Food: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
  Entertainment: 'bg-violet-500/15 text-violet-300 border-violet-500/30',
  Transport: 'bg-sky-500/15 text-sky-300 border-sky-500/30',
  Utilities: 'bg-blue-500/15 text-blue-300 border-blue-500/30',
  Health: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
  Shopping: 'bg-pink-500/15 text-pink-300 border-pink-500/30',
  Income: 'bg-[#4FFFB0]/15 text-[#4FFFB0] border-[#4FFFB0]/30',
  Freelance: 'bg-cyan-500/15 text-cyan-300 border-cyan-500/30',
}

export function getCategoryBadgeClass(category) {
  return categoryBadgeClass[category] ?? 'bg-[#1E2330] text-[#6B7A99] border-[#1E2330]'
}
