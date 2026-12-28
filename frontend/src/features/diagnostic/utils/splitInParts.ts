/** Reparte la lista en partes seguidas de tamaño parecido: 18 en 4 → 5, 5, 4, 4. */
export function splitInParts<Item>(items: Item[], parts: number): { item: Item; index: number }[][] {
  const count = Math.min(parts, items.length)
  let start = 0
  return Array.from({ length: count }, (_, part) => {
    const size = Math.ceil((items.length - start) / (count - part))
    const group = items.slice(start, start + size).map((item, offset) => ({ item, index: start + offset }))
    start += size
    return group
  })
}
