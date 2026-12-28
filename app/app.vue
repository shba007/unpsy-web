<script setup lang="ts">
const title = `Unpsy`
const description = `A psychoanalytical web tool for diverse assessments and automatic analysis. A built-in scanner is coming soon`

const config = useRuntimeConfig()
const { siteUrl } = config.public
// 'meta' is server-only config, so the value reaches the client through the payload
const buildTime = useState('build-time', () => (import.meta.server ? config.meta.buildTime : ''))

useHead({
  titleTemplate: (pageTitle) => (pageTitle ? `${pageTitle} · Unpsy` : 'Unpsy'),
  htmlAttrs: { lang: 'en' },
  link: [{ rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }],
})

useSeoMeta({
  ogType: 'website',
  ogImageWidth: 2560,
  ogImageHeight: 1280,
  fbAppId: 966242223397117,
  twitterCard: 'summary_large_image',
  colorScheme: 'dark',
})

useSchemaOrg([
  defineWebPage({
    datePublished: new Date(2021, 6, 21).toISOString(),
    dateModified: buildTime.value,
    author: 'Shirsendu Bairagi',
  }),
  defineWebSite({ url: siteUrl, name: title, description }),
])

useAppUpdater({ checkOnStartup: true, autoInstall: true })
</script>

<template>
  <NuxtRouteAnnouncer />
  <NuxtPwaAssets />
  <NuxtLoadingIndicator color="rgb(var(--accent))" />
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
  <LazyAppInstallPrompt hydrate-on-idle />
</template>