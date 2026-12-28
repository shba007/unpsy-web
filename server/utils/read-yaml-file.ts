import { parseYAML } from 'confbox'

export default async function <T>(filename: string) {
  const contents = await useStorage('fs').getItem(`data/${filename}`)

  return contents ? parseYAML<T[]>(contents.toString()) : undefined
}