<script setup lang="ts">
const { user } = useUserSession()
const route = useRoute()

const links = computed(() => {
  const inList = route.path === '/dashboard' && route.hash === '#scales'

  return [
    { to: '/dashboard', label: 'Dashboard', icon: 'dashboard', active: !inList && (route.path === '/dashboard' || route.path.startsWith('/assess/')) },
    { to: '/dashboard#scales', label: 'Scales', icon: 'list', active: inList },
    { to: '/reports', label: 'Reports', icon: 'report', active: route.path.startsWith('/reports') },
    { to: '/profile', label: 'Profile', icon: 'user', active: route.path === '/profile' },
  ]
})

const initials = computed(() =>
  (user.value?.name ?? '')
    .split(/\s+/)
    .filter((word) => word && !word.endsWith('.'))
    .slice(0, 2)
    .map((word) => word[0]!.toUpperCase())
    .join('')
)
</script>

<template>
  <header class="mx-auto grid h-[88px] w-full max-w-[1440px] grid-cols-[1fr_auto_1fr] items-center gap-2 px-4 pt-4 md:h-[104px] md:px-12 md:pt-8 print:hidden">
    <NuxtLink to="/" class="justify-self-start" aria-label="Unpsy home">
      <AppBrand class="max-sm:[&>span:last-child]:hidden" />
    </NuxtLink>

    <nav class="flex gap-1 rounded-full bg-surface p-1.5" aria-label="Main">
      <NuxtLink
        v-for="{ to, label, icon, active } in links"
        :key="to"
        :to="to"
        class="inline-flex size-11 items-center justify-center rounded-full border"
        :class="active ? 'border-accent bg-accent-soft' : 'border-transparent bg-raised hover:border-line'"
        :aria-label="label"
        :title="label"
        :aria-current="active ? 'page' : undefined">
        <NuxtIcon :name="`local:${icon}`" class="text-2xl" aria-hidden="true" />
      </NuxtLink>
    </nav>

    <NuxtLink to="/profile" class="flex min-w-0 items-center gap-3 justify-self-end rounded-full">
      <span class="hidden truncate text-sm font-medium md:block">{{ user?.name }}</span>
      <img v-if="user?.avatar" :src="user.avatar" alt="" referrerpolicy="no-referrer" class="size-11 shrink-0 rounded-full" />
      <span v-else class="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-accent-soft text-sm font-medium text-accent-text">{{ initials }}</span>
    </NuxtLink>
  </header>
</template>