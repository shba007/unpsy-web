import { createHash, randomBytes, randomInt, timingSafeEqual } from 'node:crypto'
import type { Storage } from 'unstorage'

export const OTP_TTL = 10 * 60 * 1000
const RESEND_AFTER = 60 * 1000
const MAX_ATTEMPTS = 5
const CODE_ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'

interface Pending {
  email: string
  codeHash: string
  tokenHash: string
  expiresAt: number
  attempts: number
}

const hash = (value: string) => createHash('sha256').update(value).digest('hex')
const matches = (value: string, expected: string) => timingSafeEqual(Buffer.from(hash(value)), Buffer.from(expected))

export async function createOtp(storage: Storage, email: string, now = Date.now()) {
  const key = `email:${hash(email)}`
  const previous = await storage.getItem<Pending>(key)

  if (previous && now - (previous.expiresAt - OTP_TTL) < RESEND_AFTER) return null

  if (previous) await storage.removeItem(`token:${previous.tokenHash}`)

  const code = Array.from({ length: 6 }, () => CODE_ALPHABET[randomInt(CODE_ALPHABET.length)]).join('')
  const token = randomBytes(32).toString('base64url')
  const tokenHash = hash(token)

  await storage.setItem(key, { email, codeHash: hash(code), tokenHash, expiresAt: now + OTP_TTL, attempts: 0 })
  await storage.setItem(`token:${tokenHash}`, key)

  return { code, token }
}

async function consume(storage: Storage, key: string, pending: Pending) {
  await storage.removeItem(key)
  await storage.removeItem(`token:${pending.tokenHash}`)
}

export async function discardOtp(storage: Storage, email: string) {
  const key = `email:${hash(email)}`
  const pending = await storage.getItem<Pending>(key)

  if (pending) await consume(storage, key, pending)
}

export async function verifyOtp(storage: Storage, attempt: { email: string; code: string } | { token: string }, now = Date.now()) {
  const key = 'token' in attempt ? await storage.getItem<string>(`token:${hash(attempt.token)}`) : `email:${hash(attempt.email)}`
  const pending = key ? await storage.getItem<Pending>(key) : null

  if (!key || !pending) return null

  if (pending.expiresAt < now || pending.attempts >= MAX_ATTEMPTS) {
    await consume(storage, key, pending)
    return null
  }

  if ('code' in attempt && !matches(attempt.code, pending.codeHash)) {
    await storage.setItem(key, { ...pending, attempts: pending.attempts + 1 })
    return null
  }

  await consume(storage, key, pending)

  return pending.email
}