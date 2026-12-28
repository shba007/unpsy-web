import { createStorage } from 'unstorage'
import { describe, expect, it } from 'vite-plus/test'
import { createOtp, OTP_TTL, verifyOtp } from '../../server/utils/otp'

const email = 'a@example.test'
const setup = async () => {
  const storage = createStorage()
  const otp = (await createOtp(storage, email, 0))!
  const wrong = otp.code === 'AAAAAA' ? 'BBBBBB' : 'AAAAAA'
  return { storage, ...otp, wrong }
}

describe('email one-time code', () => {
  it('accepts the code once', async () => {
    const { storage, code } = await setup()
    expect(await verifyOtp(storage, { email, code }, 1)).toBe(email)
    expect(await verifyOtp(storage, { email, code }, 2)).toBeNull()
  })

  it('accepts the magic link once and retires the code', async () => {
    const { storage, code, token } = await setup()
    expect(await verifyOtp(storage, { token }, 1)).toBe(email)
    expect(await verifyOtp(storage, { email, code }, 2)).toBeNull()
  })

  it('uses six letters and digits', async () => {
    const { code } = await setup()
    expect(code).toMatch(/^[A-Z0-9]{6}$/)
  })

  it('expires', async () => {
    const { storage, code } = await setup()
    expect(await verifyOtp(storage, { email, code }, OTP_TTL + 1)).toBeNull()
  })

  it('locks after five wrong codes', async () => {
    const { storage, code, wrong } = await setup()
    for (let i = 0; i < 5; i++) expect(await verifyOtp(storage, { email, code: wrong }, 1)).toBeNull()
    expect(await verifyOtp(storage, { email, code }, 1)).toBeNull()
  })

  it('limits resends to one a minute and replaces the old link', async () => {
    const { storage, token } = await setup()
    expect(await createOtp(storage, email, 59_000)).toBeNull()
    expect(await createOtp(storage, email, 61_000)).not.toBeNull()
    expect(await verifyOtp(storage, { token }, 62_000)).toBeNull()
  })
})