import { Client } from '@notionhq/client'

const notionClientSingleton = () => {
  return new Client({ auth: import.meta.env.NOTION_API_KEY })
}

// eslint-disable-next-line no-shadow-restricted-names -- types the global that keeps one Notion client across dev reloads
declare const globalThis: {
  notionGlobal: ReturnType<typeof notionClientSingleton>
} & typeof global

const notion = globalThis.notionGlobal ?? notionClientSingleton()

export default notion

if (import.meta.env.NODE_ENV !== 'production') globalThis.notionGlobal = notion