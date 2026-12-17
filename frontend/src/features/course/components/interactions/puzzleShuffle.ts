function hash(value: string) {
  let result = 2166136261
  for (let index = 0; index < value.length; index += 1) {
    result ^= value.charCodeAt(index)
    result = Math.imul(result, 16777619)
  }
  return result >>> 0
}

/**
 * Mezcla estable: el orden cambia según el contenido, pero es el mismo en cada
 * visita, y nunca deja las piezas en su orden original cuando hay más de una.
 */
export function shufflePieces<T extends { id: string }>(items: T[]): T[] {
  if (items.length < 2) return [...items]
  const shuffled = [...items].sort((left, right) => hash(`${left.id}·mezcla`) - hash(`${right.id}·mezcla`))
  const unchanged = shuffled.every((item, index) => item.id === items[index].id)
  return unchanged ? [...shuffled.slice(1), shuffled[0]] : shuffled
}
