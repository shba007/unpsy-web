export function useResponseEntry(count: number, options: ScaleOption[]) {
  const values = ref<(number | null)[]>(Array.from({ length: count }, () => null))
  const current = ref(0)

  const answered = computed(() => values.value.filter((value) => value !== null).length)
  const firstMissing = computed(() => values.value.indexOf(null))
  const responses = computed(() => values.value.map((value, position) => ({ index: position + 1, value: value! })))

  const keys = new Map(options.map(({ value }) => [String(value), value]))
  if (options.some(({ name }) => name === 'True')) keys.set('t', 1).set('f', 0)

  function move(position: number) {
    current.value = Math.min(Math.max(position, 0), count - 1)
  }

  function answer(position: number, value: number) {
    values.value[position] = value
    move(position + 1)
  }

  function erase() {
    if (values.value[current.value] === null) move(current.value - 1)
    values.value[current.value] = null
  }

  function onKey(key: string): boolean {
    const value = keys.get(key.toLowerCase())

    if (value !== undefined) answer(current.value, value)
    else if (key === 'ArrowUp') move(current.value - 1)
    else if (key === 'ArrowDown') move(current.value + 1)
    else if (key === 'ArrowLeft') move(current.value - 10)
    else if (key === 'ArrowRight') move(current.value + 10)
    else if (key === 'Backspace' || key === 'Delete') erase()
    else return false

    return true
  }

  function reset() {
    values.value = values.value.map(() => null)
    current.value = 0
  }

  return { values, current, answered, firstMissing, responses, move, answer, onKey, reset }
}