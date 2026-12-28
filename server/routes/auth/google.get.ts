// nuxt-auth-utils types the OAuth callback event as h3 v2 while Nitro's session helpers still expect h3 v1
import type { H3Event } from 'h3'

async function findOrCreateNotionUser(authUser: { name: string; picture: string; email: string }) {
  const notionDbId = useRuntimeConfig().private.notionDbId as unknown as NotionDB

  const query = await notion.dataSources.query({
    data_source_id: notionDbId.user,
    filter: { property: 'Email', email: { equals: authUser.email } },
  })

  const existing = query.results[0] as unknown as NotionUser | undefined
  const cover = { type: 'external' as const, external: { url: authUser.picture } }

  if (existing) await notion.pages.update({ page_id: existing.id, cover })

  const data =
    existing ??
    ((await notion.pages.create({
      parent: { data_source_id: notionDbId.user },
      cover,
      properties: {
        Name: { type: 'title', title: [{ type: 'text', text: { content: authUser.name } }] },
        Email: { type: 'email', email: authUser.email },
      },
    })) as unknown as NotionUser)

  return {
    id: data.id,
    name: notionTextStringify(data.properties.Name.title) || authUser.name,
    avatar: authUser.picture,
    email: data.properties.Email.email || authUser.email,
    createdAt: data.created_time,
    updatedAt: data.last_edited_time,
    isProfileComplete: !!existing && existing.properties.Status.status.name !== 'Unfilled',
  }
}

const asH3 = (event: unknown) => event as H3Event

export default defineOAuthGoogleEventHandler({
  async onSuccess(event, { user: authUser }) {
    const user = await findOrCreateNotionUser(authUser)

    await setUserSession(asH3(event), { user, loggedInAt: new Date().toISOString() }, { maxAge: 30 * 24 * 60 * 60 })

    return sendRedirect(asH3(event), '/dashboard')
  },
  onError(event, error) {
    console.error('Google OAuth error:', error)
    return sendRedirect(asH3(event), '/')
  },
})