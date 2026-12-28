import type { H3Event } from 'h3'

interface AuthUser {
  email: string
  name?: string
  picture?: string
}

export default async function signIn(event: H3Event, authUser: AuthUser) {
  const notionDbId = useRuntimeConfig(event).private.notionDbId as unknown as NotionDB

  const query = await notion.dataSources.query({
    data_source_id: notionDbId.user,
    filter: { property: 'Email', email: { equals: authUser.email } },
  })

  const existing = query.results[0] as unknown as (NotionUser & { cover?: { external?: { url: string } } | null }) | undefined
  const cover = authUser.picture ? { type: 'external' as const, external: { url: authUser.picture } } : undefined
  const fallbackName = authUser.name || authUser.email.split('@')[0]!

  if (existing && cover) await notion.pages.update({ page_id: existing.id, cover })

  const data =
    existing ??
    ((await notion.pages.create({
      parent: { data_source_id: notionDbId.user },
      cover,
      properties: {
        Name: { type: 'title', title: [{ type: 'text', text: { content: fallbackName } }] },
        Email: { type: 'email', email: authUser.email },
      },
    })) as unknown as NotionUser)

  const user = {
    id: data.id,
    name: notionTextStringify(data.properties.Name.title) || fallbackName,
    avatar: authUser.picture ?? existing?.cover?.external?.url ?? '',
    email: data.properties.Email.email || authUser.email,
    createdAt: data.created_time,
    updatedAt: data.last_edited_time,
    isProfileComplete: !!existing && existing.properties.Status.status.name !== 'Unfilled',
  }

  await setUserSession(event, { user, loggedInAt: new Date().toISOString() }, { maxAge: 30 * 24 * 60 * 60 })

  return user
}