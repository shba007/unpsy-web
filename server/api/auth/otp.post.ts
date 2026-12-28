export default defineEventHandler(async (event) => {
  const { email } = await readValidBody(event, emailSchema)
  const settings = mailSettings(event)

  if (!settings) throw createError({ statusCode: 503, statusMessage: 'Email sign-in is not set up' })

  const storage = useStorage('otp')
  const otp = await createOtp(storage, email)

  if (!otp) throw createError({ statusCode: 429, statusMessage: 'Please wait a minute before asking for another code' })

  const link = new URL(`/auth/signin#token=${otp.token}`, useRuntimeConfig(event).public.siteUrl).href

  try {
    const { html, text } = await renderEmailComponent('SignInCode', { code: otp.code, link }, { plainText: true })

    const logo = await useStorage('assets:server').getItemRaw<Buffer>('logo.png')

    await sendMail(settings, {
      to: email,
      subject: `${otp.code} is your UnPsy sign-in code`,
      html,
      text,
      attachments: logo ? [{ filename: 'logo.png', content: Buffer.from(logo), cid: 'logo' }] : [],
    })
  } catch (error) {
    console.error('Sign-in email failed:', error)
    await discardOtp(storage, email)
    throw createError({ statusCode: 502, statusMessage: 'The email could not be sent' })
  }

  return { status: 'OK' }
})