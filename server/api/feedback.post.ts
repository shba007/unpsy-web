export default defineEventHandler(async (event) => {
  const { user } = await requireUserSession(event)
  const { helpful, accuracy, interested, recommend, suggestion } = await readValidBody(event, feedbackSchema)

  const notionDbId = useRuntimeConfig(event).private.notionDbId as unknown as NotionDB

  await notion.pages.create({
    parent: { data_source_id: notionDbId.feedback },
    properties: {
      Id: { type: 'title', title: [{ type: 'text', text: { content: user.id } }] },
      User: { type: 'relation', relation: [{ id: user.id }] },
      Helpful: { checkbox: helpful },
      Accuracy: { checkbox: accuracy },
      Interested: { checkbox: interested },
      Recommend: { checkbox: recommend },
      Suggestion: { type: 'rich_text', rich_text: [{ type: 'text', annotations: { italic: true }, text: { content: suggestion } }] },
    },
  })

  return { success: true }
})