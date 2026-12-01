// Argentine number format: dot = thousands separator, comma = decimal separator
// e.g. "1500" → "1.500", "1500,50" → "1.500,50"
export function formatARS(raw: string): string {
  if (!raw) return ''
  const [intPart, decPart] = raw.split(',')
  const formatted = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, '.')
  return decPart !== undefined ? `${formatted},${decPart}` : formatted
}
