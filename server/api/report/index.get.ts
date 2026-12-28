export default defineEventHandler<Promise<ReportPage>>(async (event) => {
  const { user } = await requireUserSession(event)
  const query = reportListSchema.safeParse(getQuery(event))

  if (!query.success) throw createError({ statusCode: 400, statusMessage: 'Bad Request', message: query.error.issues[0]!.message })

  const { q, cursor } = query.data
  const names = q ? matchScaleNames([...scaleNames], q) : []

  if (q && !names.length) return { reports: [], nextCursor: null }

  const notionDbId = useRuntimeConfig(event).private.notionDbId as unknown as NotionDB
  const ownReports = { property: 'User', relation: { contains: user!.id } }

  const response = await notion.dataSources.query({
    data_source_id: notionDbId.report,
    filter: q ? { and: [ownReports, { or: names.map((name) => ({ property: 'Scale', select: { equals: name } })) }] } : ownReports,
    sorts: [{ timestamp: 'created_time', direction: 'descending' }],
    page_size: 20,
    start_cursor: cursor,
  })

  return {
    reports: (response.results as unknown as NotionReport[]).map(toReportSummary),
    nextCursor: response.next_cursor,
  }
})