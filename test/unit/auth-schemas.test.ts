import { describe, expect, it } from 'vite-plus/test'
import { userFormSchema } from '../../shared/types/auth'

describe('userFormSchema', () => {
  it('accepts valid user profile', () => {
    const result = userFormSchema.safeParse({
      name: 'Alex Rivera',
      dob: '1998-05-14',
      gender: 'male',
      phone: '+14155550198',
    })
    expect(result.success).toBe(true)
  })

  it('rejects invalid phone and short name', () => {
    expect(
      userFormSchema.safeParse({
        name: 'A',
        dob: '',
        gender: 'other',
        phone: '123',
      }).success
    ).toBe(false)
  })
})