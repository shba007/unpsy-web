export default defineMcpTool({
  description: 'List the psychological assessment scales that Unpsy can score, with their item count, answer options and subscales',
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: async () => {
    const scales = await readYamlFile<Scale>('scales.yml')

    if (!scales) throw createError({ statusCode: 500, statusMessage: 'Scale catalogue is unavailable' })

    return JSON.stringify(scales.map(({ name, title, type, count, options, subScales }) => ({ name, title, type: type.toLowerCase(), count, options, subScales })))
  },
})