<script setup lang="ts">
definePageMeta({
  layout: 'app',
  middleware: ['auth'],
})

useSeoMeta({ title: 'Reports', robots: 'noindex' })

const search = ref('')
const term = refDebounced(
  computed(() => search.value.trim()),
  300
)

const { data: scales } = useFetch('/api/scale')
const { data, status, error, refresh } = useFetch('/api/report', { query: { q: term }, server: false, lazy: true })

const older = ref<ReportSummary[]>([])
const cursor = ref<string | null>(null)
const isLoadingMore = ref(false)
const moreFailed = ref(false)

watch(
  data,
  (list) => {
    older.value = []
    cursor.value = list?.nextCursor ?? null
    moreFailed.value = false
  },
  { immediate: true }
)

const reports = computed(() => [...(data.value?.reports ?? []), ...older.value])

const details = (name: string) => {
  const scale = scales.value?.find((item) => item.name === name)

  return scale ? `${scale.count} items · ${scale.subScales.length} subscales` : ''
}

async function showMore() {
  if (!cursor.value || isLoadingMore.value) return

  const list = data.value
  isLoadingMore.value = true
  moreFailed.value = false

  try {
    const next = await $fetch<ReportPage>('/api/report', { query: { q: term.value, cursor: cursor.value } })

    if (data.value !== list) return

    older.value.push(...next.reports)
    cursor.value = next.nextCursor
  } catch {
    moreFailed.value = true
  } finally {
    isLoadingMore.value = false
  }
}
</script>

<template>
  <div class="flex flex-wrap items-end justify-between gap-4">
    <header class="flex flex-col gap-3">
      <h1 class="text-heading-xl">Reports</h1>
      <p class="text-sm text-muted">Every scale you have scored, newest first.</p>
    </header>
    <label v-if="reports.length || search" class="relative w-full sm:w-72">
      <span class="sr-only">Search by scale</span>
      <NuxtIcon name="local:search" class="absolute left-4 top-1/2 -translate-y-1/2 text-2xl text-muted" aria-hidden="true" />
      <input v-model="search" type="search" maxlength="100" class="h-11 w-full rounded-full bg-raised pl-12 pr-4 text-sm placeholder:text-muted" placeholder="Search by scale" />
    </label>
  </div>

  <div v-if="error" class="tile flex flex-wrap items-center justify-between gap-3 p-6" role="alert">
    <p class="text-alert">Your reports could not be loaded.</p>
    <button type="button" class="btn-glass" @click="refresh()">Try again</button>
  </div>
  <p v-else-if="status !== 'success' && !reports.length" class="text-muted">Loading reports…</p>
  <p v-else-if="!reports.length && term" class="text-muted">No report matches your search.</p>
  <div v-else-if="!reports.length" class="tile flex flex-col items-center gap-3 px-6 py-16 text-center">
    <h2 class="text-heading-m">No reports yet</h2>
    <p class="text-sm text-muted">Score a scale and its report appears here.</p>
    <NuxtLink to="/dashboard" class="btn-primary">New assessment</NuxtLink>
  </div>

  <template v-else>
    <ul class="tile flex flex-col gap-3 px-4 py-6 md:px-10 md:py-8">
      <li v-for="{ id, scale, createdAt } in reports" :key="id" class="flex flex-wrap items-center justify-between gap-3 rounded-sm bg-raised px-4 py-3">
        <div class="flex w-full flex-col gap-1 sm:w-[360px]">
          <h2 class="text-heading-m">{{ scale }}</h2>
          <p class="text-sm text-muted">{{ details(scale) }}</p>
        </div>
        <time class="text-sm text-muted sm:w-56" :datetime="createdAt">{{ reportDate(createdAt) }}</time>
        <NuxtLink :to="`/reports/${id}`" class="btn-glass" :aria-label="`View ${scale} report of ${reportDate(createdAt)}`">View</NuxtLink>
      </li>
    </ul>

    <div v-if="cursor" class="flex flex-wrap items-center gap-3">
      <button type="button" class="btn-glass" :disabled="isLoadingMore" @click="showMore">{{ isLoadingMore ? 'Loading…' : 'Show more' }}</button>
      <p v-if="moreFailed" class="text-sm text-alert" role="alert">Could not load more reports. Try again.</p>
    </div>
  </template>
</template>