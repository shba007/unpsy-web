<script setup lang="ts">
definePageMeta({
  layout: 'app',
  middleware: ['auth'],
})

useSeoMeta({ title: 'Report', robots: 'noindex' })

const route = useRoute()
const { data: scales } = useFetch('/api/scale')
const { data: report, error, refresh } = useFetch<ReportDetail>(`/api/report/${route.params.id}`, { server: false, lazy: true })

const scale = computed(() => scales.value?.find(({ name }) => name === report.value?.scale))

const printReport = () => window.print()
</script>

<template>
  <div v-if="error" class="tile flex flex-wrap items-center justify-between gap-3 p-6" role="alert">
    <p class="text-alert">{{ error.statusCode === 404 ? 'This report was not found.' : 'This report could not be loaded.' }}</p>
    <NuxtLink v-if="error.statusCode === 404" to="/reports" class="btn-glass">All reports</NuxtLink>
    <button v-else type="button" class="btn-glass" @click="refresh()">Try again</button>
  </div>
  <p v-else-if="!report" class="text-muted">Loading report…</p>

  <template v-else>
    <header class="tile flex flex-wrap items-center justify-between gap-6 px-6 py-8 md:px-10">
      <div class="flex w-full max-w-[480px] flex-col gap-3">
        <h1 class="text-heading-xl">{{ report.scale }}</h1>
        <p class="text-sm text-muted">
          <time :datetime="report.createdAt">{{ reportDate(report.createdAt) }}</time> · {{ report.answered }}<template v-if="scale"> of {{ scale.count }}</template> answered
        </p>
        <div class="h-2 rounded-full bg-accent print:hidden" role="presentation" />
      </div>
      <button type="button" class="btn-primary print:hidden" @click="printReport"><NuxtIcon name="local:print" class="text-base" aria-hidden="true" />Print</button>
    </header>

    <AppScoreList :scores="report.scores" :title="scale?.title ?? report.scale" />
  </template>
</template>