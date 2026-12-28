import type { NotionReport, ScaleName, ScaleResult } from '../../shared/types'

const plain = (id: string) => id.replaceAll('-', '')

export function isOwnReport(page: NotionReport, userId: string, dataSourceId: string) {
  return !page.in_trash && plain(page.parent.data_source_id ?? '') === plain(dataSourceId) && page.properties.User.relation.some(({ id }) => plain(id) === plain(userId))
}

export function toReportSummary(page: NotionReport) {
  return { id: page.id, scale: page.properties.Scale.select.name, createdAt: page.created_time }
}

export function parseReportCsv(content: string): ScaleResult[] {
  return content
    .split('\n')
    .slice(1)
    .filter(Boolean)
    .map((line) => {
      const comma = line.lastIndexOf(',')
      return { name: line.slice(0, comma), value: Number(line.slice(comma + 1)) }
    })
}

export function matchScaleNames(names: ScaleName[], query: string) {
  const normalise = (value: string) => value.toLowerCase().replaceAll(/[\s-]/g, '')

  return names.filter((name) => normalise(name).includes(normalise(query)))
}