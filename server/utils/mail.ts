import { createTransport } from 'nodemailer'
import type { H3Event } from 'h3'

export function mailSettings(event: H3Event) {
  const { host, port, user, password, from } = useRuntimeConfig(event).mail

  if (!host || !from) return null

  return { host: String(host), port: Number(port), user: String(user), password: String(password), from: String(from) }
}

export async function sendMail(
  { host, port, user, password, from }: NonNullable<ReturnType<typeof mailSettings>>,
  message: { to: string; subject: string; html: string; text?: string; attachments?: { filename: string; content: Buffer; cid: string }[] }
) {
  const transport = createTransport({ host, port, secure: port === 465, auth: user ? { user, pass: password } : undefined, connectionTimeout: 10_000 })

  const address = from.match(/<([^>]+)>/)?.[1] ?? from

  await transport.sendMail({ from: { name: 'UnPsy', address: address.trim() }, ...message })
}