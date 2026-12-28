import { isNotionClientError } from '@notionhq/client'

export default defineEventHandler<Promise<ReportDetail>>(async (event) => {
  const { user } = await requireUserSession(event)
  const notionDbId = useRuntimeConfig(event).private.notionDbId as unknown as NotionDB
  const id = getRouterParam(event, 'id')!

  const notFound = () => createError({ statusCode: 404, statusMessage: 'Report not found' })

  const page = (await notion.pages.retrieve({ page_id: id }).catch((error) => {
    if (isNotionClientError(error) && (error.code === 'object_not_found' || error.code === 'validation_error')) throw notFound()
    throw error
  })) as unknown as NotionReport

  if (!isOwnReport(page, user!.id, notionDbId.report)) throw notFound()

  const { results } = await notion.blocks.children.list({ block_id: page.id })
  const [responses, scores] = results.flatMap((block) => ('type' in block && block.type === 'code' ? [parseReportCsv(notionTextStringify(block.code.rich_text))] : []))

  if (!responses || !scores) throw createError({ statusCode: 500, statusMessage: 'Report is incomplete' })

  return { ...toReportSummary(page), answered: responses.length, scores }
})