<script setup lang="ts">
const title = `Psychological Assessment Toolkit`
const description = `A psychoanalytical web tool for diverse assessments and automatic analysis. A built-in scanner is coming soon. It includes assessment scales like EPQ, MACI, MCMI, TCI and JTCI.`

const {
  public: { siteUrl },
} = useRuntimeConfig()
const imageUrl = `${siteUrl}/preview/landscape-1.png`

useSeoMeta({
  title,
  ogTitle: title,
  twitterTitle: title,
  description,
  ogDescription: description,
  twitterDescription: description,
  ogImage: imageUrl,
  twitterImage: imageUrl,
  ogUrl: siteUrl,
})

useSchemaOrg([defineBreadcrumb({ itemListElement: [{ name: 'Home', item: '/' }] })])
</script>

<template>
  <section class="tile relative flex flex-col items-center gap-8 p-6 md:p-10 lg:h-[640px] lg:flex-row lg:justify-between lg:px-16 lg:py-0">
    <div class="flex w-full max-w-[700px] flex-col items-start gap-6">
      <p class="tag">● Created by psychologists, for psychologists</p>
      <h1 class="text-heading-l uppercase sm:text-heading-xl lg:text-display">Calculator for psychologists</h1>
      <p class="max-w-[520px] text-lg text-muted">Calculate scales and get every subscale scored from a paper answer sheet.</p>
      <NuxtLink to="/dashboard" class="btn-primary">Get started</NuxtLink>
    </div>

    <div class="relative shrink-0">
      <NuxtImg src="/images/hero-image.png" alt="" width="480" height="600" class="h-auto max-h-[420px] w-full max-w-[480px] object-contain lg:h-[600px] lg:max-h-none" />
      <div class="absolute bottom-[70px] left-0 hidden w-60 flex-col gap-2 rounded-md bg-glass-panel p-5 backdrop-blur-[17px] lg:-left-9 lg:flex" aria-hidden="true">
        <p class="font-heading text-heading-m">EPQ-R</p>
        <p class="text-sm text-accent-text">4 subscales scored</p>
      </div>
    </div>
  </section>

  <section class="grid gap-6 md:grid-cols-3" aria-label="Features">
    <article class="flex min-h-60 flex-col justify-between gap-6 rounded-lg bg-accent-soft p-8">
      <h2 class="text-heading-xl">{{ scaleNames.length }} scales</h2>
      <p>Including EPQ, MACI, MCMI, TCI and JTCI.</p>
    </article>
    <article class="tile flex min-h-60 flex-col justify-between gap-6 p-8">
      <h2 class="text-heading-l">Blocks of five</h2>
      <p class="text-muted">Enter answers in the same rhythm as the paper sheet.</p>
    </article>
    <article class="tile flex min-h-60 flex-col items-start justify-between gap-6 p-8">
      <p class="tag">● Coming soon</p>
      <p class="text-muted">Report management, patient history and a built-in scanner.</p>
    </article>
  </section>
</template>