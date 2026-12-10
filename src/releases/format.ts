const sizeFmt = new Intl.NumberFormat('ru-RU', { maximumFractionDigits: 1 })
const dateFmt = new Intl.DateTimeFormat('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' })

export function formatSize(bytes: number): string {
  if (bytes < 1024 * 1024) return `${sizeFmt.format(bytes / 1024)} КБ`
  return `${sizeFmt.format(bytes / 1024 / 1024)} МБ`
}

export function formatDate(iso: string): string {
  // Date-only ISO strings parse as UTC; pin the time so the day doesn't shift west of UTC.
  return dateFmt.format(new Date(`${iso}T12:00:00`))
}
