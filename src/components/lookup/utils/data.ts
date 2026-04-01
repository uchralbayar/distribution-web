export function dedupeByIdPreferLeft<TId extends string | number, T extends { id: TId }>(arr: T[]): T[] {
  const seen = new Set<TId>()
  const out: T[] = []
  for (const x of arr) {
    if (!seen.has(x.id)) {
      seen.add(x.id)
      out.push(x)
    }
  }
  return out
}
