import { describe, expect, it } from 'vite-plus/test'
import { useResponseEntry } from '~/composables/useResponseEntry'

const binary = [
  { name: 'False', value: 0 },
  { name: 'True', value: 1 },
]

describe('useResponseEntry', () => {
  it('records keys and advances', () => {
    const entry = useResponseEntry(3, binary)

    for (const key of ['t', 'F', '1']) entry.onKey(key)

    expect(entry.values.value).toEqual([1, 0, 1])
    expect(entry.current.value).toBe(2)
    expect(entry.firstMissing.value).toBe(-1)
  })

  it('ignores keys outside the scale', () => {
    const entry = useResponseEntry(2, binary)

    expect(entry.onKey('4')).toBe(false)
    expect(entry.answered.value).toBe(0)
  })

  it('steps back and clears on backspace', () => {
    const entry = useResponseEntry(3, binary)
    entry.onKey('t')

    entry.onKey('Backspace')

    expect(entry.current.value).toBe(0)
    expect(entry.values.value).toEqual([null, null, null])
  })
})