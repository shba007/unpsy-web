import { describe, expect, it } from 'vite-plus/test'
import { isOwnReport, matchScaleNames, parseReportCsv } from '../../server/utils/report'
import type { NotionReport } from '../../shared/types'

const page: NotionReport = {
  id: 'page',
  created_time: '2026-12-24T08:50:00.000Z',
  in_trash: false,
  parent: { data_source_id: 'aaaa-bbbb' },
  properties: {
    Scale: { type: 'select', select: { name: 'EPQ-R' } },
    User: { type: 'relation', relation: [{ id: '1111-2222' }] },
  },
}

describe('isOwnReport', () => {
  it('accepts the owner, with or without hyphens', () => {
    expect(isOwnReport(page, '11112222', 'aaaabbbb')).toBe(true)
  })

  it('rejects another user', () => {
    expect(isOwnReport(page, '3333-4444', 'aaaa-bbbb')).toBe(false)
  })

  it('rejects a page outside the report database', () => {
    expect(isOwnReport(page, '1111-2222', 'cccc-dddd')).toBe(false)
  })

  it('rejects a deleted report', () => {
    expect(isOwnReport({ ...page, in_trash: true }, '1111-2222', 'aaaa-bbbb')).toBe(false)
  })
})

describe('parseReportCsv', () => {
  it('skips the header and reads each row', () => {
    expect(parseReportCsv('sub-scale,value\npsychoticism,12\nlie-scale,0')).toEqual([
      { name: 'psychoticism', value: 12 },
      { name: 'lie-scale', value: 0 },
    ])
  })
})

describe('matchScaleNames', () => {
  it('ignores case, spaces and hyphens', () => {
    expect(matchScaleNames(['EPQ', 'EPQ-R', 'SCL-90R'], 'epq r')).toEqual(['EPQ-R'])
  })
})