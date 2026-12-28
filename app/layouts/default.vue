<script setup lang="ts">
const { proxy: gaProxy } = useScriptGoogleAnalytics()
const { loggedIn } = useUserSession()

const contacts = [
  { method: 'whatsapp', label: 'WhatsApp', href: 'https://wa.me/919330504883' },
  { method: 'call', label: 'Call', href: 'tel:+919330504883', icon: 'phone' },
]
const socials = [
  { label: 'Facebook', icon: 'facebook', href: 'https://www.facebook.com/mindful.healing.path' },
  { label: 'Instagram', icon: 'instagram', href: 'https://www.instagram.com/mindful.healing.path' },
]
</script>

<template>
  <div class="page min-h-screen !pt-4 md:!pt-8">
    <header class="flex h-[72px] items-center justify-between">
      <NuxtLink to="/" aria-label="Unpsy home"><AppBrand /></NuxtLink>
      <NuxtLink :to="loggedIn ? '/dashboard' : '/auth/signin'" class="btn-glass">{{ loggedIn ? 'Open app' : 'Sign in' }}</NuxtLink>
    </header>

    <main class="flex flex-1 flex-col gap-6">
      <slot />
    </main>

    <footer class="flex flex-col gap-4 border-t border-line pt-6 text-sm text-muted md:flex-row md:items-center md:justify-between">
      <div class="flex flex-wrap items-center gap-2">
        <span>Need help?</span>
        <a v-for="{ method, label, href, icon } in contacts" :key="method" :href="href" target="_blank" rel="noopener" class="btn-glass" @click="gaProxy.gtag('event', 'contact', { method })">
          <NuxtIcon :name="`local:${icon ?? method}`" class="text-base" aria-hidden="true" />
          {{ label }}
        </a>
      </div>
      <div class="flex flex-wrap items-center gap-4">
        <a v-for="{ label, icon, href } in socials" :key="label" :href="href" :aria-label="label" target="_blank" rel="noopener" class="hover:text-accent">
          <NuxtIcon :name="`local:${icon}`" class="text-2xl" aria-hidden="true" />
        </a>
        <a href="https://shirsendu-bairagi.dev" target="_blank" rel="noopener" class="hover:text-accent">© 2020–{{ new Date().getFullYear() }} Shirsendu Bairagi</a>
      </div>
    </footer>
  </div>
</template>