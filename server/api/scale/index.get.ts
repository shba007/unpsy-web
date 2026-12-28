export default defineCachedEventHandler<Promise<Scale[]>>(
  async () => {
    const scales = await readYamlFile<Scale>('scales.yml')

    if (!scales) throw createError({ statusCode: 500, statusMessage: 'Scale catalogue is unavailable' })

    return scales.map((scale) => ({ ...scale, type: scale.type.toLowerCase() as ScaleType }))
  },
  { maxAge: 60 * 60 }
)