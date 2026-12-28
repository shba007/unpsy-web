export default defineEventHandler(() => {
  const config = useRuntimeConfig().meta
  const node = import.meta.env.HOSTNAME || 'unknown-node'

  return { status: 'OK', ...config, node }
})