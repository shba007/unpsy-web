export default defineEventHandler(async (event) => {
  const attempt = await readValidBody(event, emailVerifySchema)
  const email = await verifyOtp(useStorage('otp'), attempt)

  if (!email) throw createError({ statusCode: 401, statusMessage: 'That code or link is wrong or has expired' })

  await signIn(event, { email })

  return { status: 'OK' }
})