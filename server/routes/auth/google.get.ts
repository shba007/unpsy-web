// nuxt-auth-utils types the OAuth callback event as h3 v2 while Nitro's session helpers still expect h3 v1
import type { H3Event } from 'h3'

const asH3 = (event: unknown) => event as H3Event

export default defineOAuthGoogleEventHandler({
  async onSuccess(event, { user }) {
    try {
      await signIn(asH3(event), user)
    } catch (error) {
      console.error('Sign-in failed:', error)
      return sendRedirect(asH3(event), '/auth/signin?error=account')
    }

    return sendRedirect(asH3(event), '/dashboard')
  },
  onError(event, error) {
    console.error('Google OAuth error:', error)
    return sendRedirect(asH3(event), '/')
  },
})