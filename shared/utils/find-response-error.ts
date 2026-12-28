export default function (scale: { count: number; options: { value: number }[] }, data: { index: number; value: number }[]): string | null {
  if (data.length !== scale.count) return `Expected ${scale.count} responses, received ${data.length}`

  const allowed = new Set(scale.options.map(({ value }) => value))

  for (const [position, { index, value }] of data.entries()) {
    if (index !== position + 1) return `Responses must be ordered from 1 to ${scale.count}`
    if (!allowed.has(value)) return `Invalid value for item ${index}`
  }

  return null
}