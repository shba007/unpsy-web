<script setup lang="ts">
definePageMeta({
  layout: false,
  middleware: ['guest'],
})

useSeoMeta({ title: 'Sign in', robots: 'noindex' })
</script>

<template>
  <main class="flex min-h-screen items-center justify-center p-4">
    <section class="tile flex w-full max-w-[400px] flex-col items-center gap-6 px-8 py-12 text-center" aria-labelledby="signin-heading">
      <NuxtLink to="/" aria-label="Unpsy home"><AppBrand /></NuxtLink>
      <h1 id="signin-heading" class="text-heading-m">Sign in to continue</h1>
      <p class="text-sm text-muted">Your scored reports are saved to your account.</p>
      <NuxtLink to="/auth/google" external class="btn-glass">
        <NuxtIcon name="local:google" class="text-2xl" />
        Continue with Google
      </NuxtLink>
    </section>
  </main>
</template>