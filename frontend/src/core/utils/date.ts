const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

/** Parses an ISO date (YYYY-MM-DD) without time zone shifts. */
function parseIsoDate(value: string): { year: number; month: number } {
  const [year, month] = value.split('-').map(Number)
  return { year, month: month - 1 }
}

/** "2025-06-01" -> "Jun 2025" */
export function formatMonthYear(value: string): string {
  const { year, month } = parseIsoDate(value)
  return `${MONTHS[month]} ${year}`
}

/** Whole months between two ISO dates, counting both the start and end month. */
export function monthsBetween(start: string, end: string | null, now: Date = new Date()): number {
  const s = parseIsoDate(start)
  const e = end ? parseIsoDate(end) : { year: now.getFullYear(), month: now.getMonth() }
  return Math.max(1, (e.year - s.year) * 12 + (e.month - s.month) + 1)
}

/** 19 -> "1 yr 7 mos", 24 -> "2 yrs", 5 -> "5 mos" */
export function formatDuration(totalMonths: number): string {
  const years = Math.floor(totalMonths / 12)
  const months = totalMonths % 12
  const parts: string[] = []
  if (years > 0) parts.push(`${years} ${years === 1 ? 'yr' : 'yrs'}`)
  if (months > 0) parts.push(`${months} ${months === 1 ? 'mo' : 'mos'}`)
  return parts.join(' ')
}
