export const subScaleLabel = (name: string) => name.replaceAll('-', ' ')

export function reportDate(value: string) {
  const date = new Date(value)

  return `${date.toLocaleDateString('en-GB', { dateStyle: 'long' })}, ${date.toLocaleTimeString('en-GB', { timeStyle: 'short' })}`
}