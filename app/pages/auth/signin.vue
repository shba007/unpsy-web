<script setup lang="ts">
definePageMeta({
  layout: false,
  middleware: ['guest'],
})

useSeoMeta({ title: 'Sign in', robots: 'noindex' })

const route = useRoute()
const { fetch: refreshSession } = useUserSession()

const email = ref('')
const code = ref('')
const step = ref<'email' | 'code'>('email')
const isBusy = ref(false)
const notice = ref('')
const failure = ref(route.query.error === 'account' ? 'Google sign-in failed. Please try again.' : '')

async function run(task: () => Promise<void>) {
  if (isBusy.value) return

  isBusy.value = true
  failure.value = ''
  notice.value = ''

  try {
    await task()
  } catch (error) {
    const data = (error as { data?: { statusCode?: number; statusMessage?: string; message?: string } }).data
    failure.value = (data?.statusCode === 400 ? data.message : data?.statusMessage) || 'Something went wrong. Please try again.'
  } finally {
    isBusy.value = false
  }
}

const requestCode = () => $fetch('/api/auth/otp', { method: 'POST', body: { email: email.value } })

async function verify(body: { email: string; code: string } | { token: string }) {
  await $fetch('/api/auth/verify', { method: 'POST', body })
  await refreshSession()
  await navigateTo('/dashboard')
}

const sendCode = () =>
  run(async () => {
    await requestCode()
    code.value = ''
    step.value = 'code'
  })

const resendCode = () =>
  run(async () => {
    await requestCode()
    notice.value = 'A new code is on its way.'
  })

const submitCode = () => run(() => verify({ email: email.value, code: code.value.trim() }))

function changeEmail() {
  step.value = 'email'
  failure.value = ''
  notice.value = ''
}

// The magic link carries its token in the fragment, which never reaches server logs
onMounted(() => {
  const token = new URLSearchParams(window.location.hash.slice(1)).get('token')
  if (!token) return

  window.history.replaceState(window.history.state, '', window.location.pathname)
  run(() => verify({ token }))
})
</script>

<template>
  <main class="flex min-h-screen items-center justify-center p-4">
    <section class="tile flex w-full max-w-[400px] flex-col items-center gap-6 px-8 py-12 text-center" aria-labelledby="signin-heading">
      <NuxtLink to="/" aria-label="Unpsy home"><AppBrand /></NuxtLink>
      <h1 id="signin-heading" class="text-heading-m">{{ step === 'email' ? 'Sign in to continue' : 'Check your email' }}</h1>
      <p v-if="step === 'email'" class="text-sm text-muted">Your scored reports are saved to your account.</p>
      <p v-else class="break-all text-sm text-muted">We sent a code and a link to {{ email }}.</p>

      <p v-if="failure" class="text-sm text-alert" role="alert">{{ failure }}</p>

      <template v-if="step === 'email'">
        <form class="flex w-full flex-col gap-6" @submit.prevent="sendCode">
          <label class="flex flex-col gap-1.5 text-left text-sm font-medium">
            Email
            <input v-model="email" type="email" name="email" autocomplete="email" required class="field font-normal" placeholder="you@clinic.com" />
          </label>
          <button type="submit" class="btn-primary w-full" :disabled="isBusy">{{ isBusy ? 'Please wait…' : 'Email me a code' }}</button>
        </form>
        <p class="text-sm text-muted">or</p>
        <NuxtLink to="/auth/google" external class="btn-glass">
          <NuxtIcon name="local:google" class="text-2xl" aria-hidden="true" />
          Continue with Google
        </NuxtLink>
      </template>

      <template v-else>
        <form class="flex w-full flex-col gap-6" @submit.prevent="submitCode">
          <label class="flex flex-col gap-1.5 text-left text-sm font-medium">
            6-character code
            <input
              v-model="code"
              type="text"
              name="code"
              autocapitalize="characters"
              spellcheck="false"
              autocomplete="one-time-code"
              pattern="\s*[A-Za-z0-9]{6}\s*"
              required
              class="field font-normal uppercase placeholder:normal-case"
              placeholder="A7K2P9" />
          </label>
          <button type="submit" class="btn-primary w-full" :disabled="isBusy">{{ isBusy ? 'Please wait…' : 'Sign in' }}</button>
        </form>
        <p v-if="notice" class="text-sm text-muted" role="status">{{ notice }}</p>
        <div class="flex flex-wrap items-center justify-center gap-2 text-sm text-muted">
          <button type="button" class="hover:text-accent" :disabled="isBusy" @click="resendCode">Resend code</button>
          <span aria-hidden="true">·</span>
          <button type="button" class="hover:text-accent" @click="changeEmail">Use a different email</button>
        </div>
      </template>
    </section>
  </main>
</template>