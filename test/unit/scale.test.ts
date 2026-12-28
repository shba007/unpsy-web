import { readFileSync } from 'node:fs'
import { parseYAML } from 'confbox'
import { describe, expect, it } from 'vite-plus/test'
import { BinaryCalculate, PentanaryCalculate } from '../../server/utils/scale'
import { scaleNames, type Scale } from '../../shared/types'
import findResponseError from '../../shared/utils/find-response-error'

const catalogue = parseYAML<Scale[]>(readFileSync('static/data/scales.yml', 'utf8'))
const fixtures = import.meta.glob<{ responses: { index: number; value: never }[]; result: Record<string, number> }>('../fixtures/*.ts', { eager: true, import: 'default' })

describe('scale catalogue', () => {
  it('lists every supported scale', () => {
    expect(catalogue.map(({ name }) => name).sort()).toEqual([...scaleNames].sort())
  })

  it.each(catalogue)('$name declares the sub scales it calculates', (scale) => {
    const data = Array.from({ length: scale.count }, (_, index) => ({ index: index + 1, value: 0 }))
    const result =
      scale.type === 'binary'
        ? BinaryCalculate(
            scale.name,
            data.map((item) => ({ ...item, value: false }))
          )
        : PentanaryCalculate(scale.name, data)

    expect(Object.keys(result)).toEqual(expect.arrayContaining(scale.subScales))
  })
})

describe('scoring', () => {
  it.each(catalogue)('$name matches its fixture', ({ name, type }) => {
    const fixture = fixtures[`../fixtures/${name.replace('MCMI-3', 'MCMI3')}.ts`]
    expect(fixture).toBeDefined()

    const calculate = type === 'binary' ? BinaryCalculate : PentanaryCalculate
    expect(calculate(name, fixture!.responses)).toMatchObject(fixture!.result)
  })
})

describe('findResponseError', () => {
  const scale = { count: 2, options: [{ value: 0 }, { value: 1 }] }

  it('accepts a complete ordered response set', () => {
    expect(
      findResponseError(scale, [
        { index: 1, value: 0 },
        { index: 2, value: 1 },
      ])
    ).toBeNull()
  })

  it('rejects missing, unordered and out of range responses', () => {
    expect(findResponseError(scale, [{ index: 1, value: 0 }])).toMatch('Expected 2')
    expect(
      findResponseError(scale, [
        { index: 2, value: 0 },
        { index: 1, value: 0 },
      ])
    ).toMatch('ordered')
    expect(
      findResponseError(scale, [
        { index: 1, value: 0 },
        { index: 2, value: 4 },
      ])
    ).toMatch('item 2')
  })
})