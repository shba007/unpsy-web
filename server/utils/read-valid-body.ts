import type { H3Event } from 'h3'
import type * as z from 'zod'

export default async function <T extends z.ZodType>(event: H3Event, schema: T): Promise<z.infer<T>> {
  const result = schema.safeParse((await readBody(event)) ?? {})

  if (!result.success) {
    const { path, message } = result.error.issues[0]!
    throw createError({
      statusCode: 400,
      statusMessage: 'Bad Request',
      message: path.length ? `${path.join('.')}: ${message}` : message,
    })
  }

  return result.data
}