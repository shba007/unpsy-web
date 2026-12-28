<script setup lang="ts">
definePageMeta({
  layout: 'app',
  middleware: ['auth'],
})

useSeoMeta({ title: 'Profile', robots: 'noindex' })

const { fetch: refreshSession, clear } = useUserSession()
const { data: profile, error: loadError } = await useFetch('/api/user')

const { r$ } = useRegleSchema({ name: profile.value?.name ?? '', dob: profile.value?.dob ?? '', gender: profile.value?.gender ?? 'male', phone: profile.value?.phone ?? '' }, userFormSchema)

const fields = [
  { key: 'name', label: 'Full name', type: 'text', autocomplete: 'name' },
  { key: 'dob', label: 'Date of birth', type: 'date', autocomplete: 'bday' },
  { key: 'phone', label: 'Phone', type: 'tel', autocomplete: 'tel' },
] as const

const state = ref<'idle' | 'saving' | 'saved' | 'failed'>('idle')

async function signOut() {
  await clear()
  await navigateTo('/')
}

async function onSubmit() {
  const { valid } = await r$.$validate()
  if (!valid || state.value === 'saving') return

  state.value = 'saving'

  try {
    await $fetch('/api/user', { method: 'POST', body: r$.$value })
    await refreshSession()
    state.value = 'saved'
  } catch {
    state.value = 'failed'
  }
}
</script>

<template>
  <div class="mx-auto flex w-full max-w-[560px] flex-col gap-4">
    <header class="flex flex-col gap-4">
      <h1 class="text-heading-xl">Profile</h1>
      <p class="text-sm text-muted">Optional. You can fill this in any time.</p>
    </header>

    <p v-if="loadError" class="tile p-8 text-alert">Your profile could not be loaded. Reload the page to try again.</p>

    <form v-else class="tile flex flex-col gap-4 p-6 md:p-8" novalidate @submit.prevent="onSubmit">
      <label v-for="{ key, label, type, autocomplete } in fields" :key="key" class="flex flex-col gap-1.5 text-sm font-medium">
        {{ label }}
        <input v-model="r$.$value[key]" class="field font-normal" :type="type" :autocomplete="autocomplete" :aria-invalid="r$[key].$error" />
        <span v-if="r$[key].$error" class="font-normal text-alert">{{ r$[key].$errors[0] }}</span>
      </label>

      <label class="flex flex-col gap-1.5 text-sm font-medium">
        Gender
        <span class="relative">
          <select v-model="r$.$value.gender" class="field appearance-none pr-12 font-normal">
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Other</option>
          </select>
          <NuxtIcon name="local:chevron-down" class="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-2xl text-muted" aria-hidden="true" />
        </span>
      </label>

      <div class="flex flex-wrap items-center gap-3">
        <button type="submit" class="btn-primary" :disabled="state === 'saving'">{{ state === 'saving' ? 'Saving…' : 'Save profile' }}</button>
        <p class="text-sm" aria-live="polite">
          <span v-if="state === 'saved'" class="text-accent-text">Profile saved.</span>
          <span v-else-if="state === 'failed'" class="text-alert">Could not save. Try again.</span>
        </p>
      </div>
    </form>

    <button type="button" class="btn-glass self-start" @click="signOut">
      <NuxtIcon name="local:logout" class="text-base" aria-hidden="true" />
      Sign out
    </button>
  </div>
</template>