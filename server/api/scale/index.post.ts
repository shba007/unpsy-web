import { BinaryCalculate, PentanaryCalculate } from '~~/server/utils/scale'

export default defineEventHandler<Promise<ScaleResult[]>>(async (event) => {
  const { user } = await requireUserSession(event)
  const { scale: scaleName, data } = await readValidBody(event, scaleSubmissionSchema)

  const notionDbId = useRuntimeConfig(event).private.notionDbId as unknown as NotionDB

  const notionUser = (await notion.pages.retrieve({ page_id: user.id })) as unknown as NotionUser
  if (notionUser.properties.Status.status.name !== 'Active') throw createError({ statusCode: 402, statusMessage: 'Inactive Account' })

  const scale = (await readYamlFile<Scale>('scales.yml'))?.find(({ name }) => name === scaleName)
  if (!scale) throw createError({ statusCode: 404, statusMessage: 'Scale not found' })

  const invalid = findResponseError(scale, data)
  if (invalid) throw createError({ statusCode: 400, statusMessage: 'Bad Request', message: invalid })

  const scores =
    scale.type === 'binary'
      ? BinaryCalculate(
          scaleName,
          data.map(({ index, value }) => ({ index, value: !!value }))
        )
      : PentanaryCalculate(scaleName, data)

  const result = Object.entries(scores).map(([name, value]) => ({ name, value: value as number }))

  const csvBlock = (content: string) => ({
    object: 'block' as const,
    type: 'code' as const,
    code: { rich_text: [{ type: 'text' as const, text: { content } }], language: 'plain text' as const },
  })

  await notion.pages.create({
    parent: { data_source_id: notionDbId.report },
    properties: {
      Id: { type: 'title', title: [{ type: 'text', text: { content: scaleName } }] },
      Scale: { type: 'select', select: { name: scaleName } },
      User: { type: 'relation', relation: [{ id: user.id }] },
    },
    children: [
      csvBlock(['index,value', ...data.map(({ index, value }) => `${index},${value}`)].join('\n')),
      csvBlock(['sub-scale,value', ...result.map(({ name, value }) => `${name},${value}`)].join('\n')),
    ],
  })

  return result
})