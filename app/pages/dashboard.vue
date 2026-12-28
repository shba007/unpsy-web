<script setup lang="ts">
definePageMeta({
  layout: 'app',
  middleware: ['auth'],
})

useSeoMeta({ title: 'Scales', robots: 'noindex' })

const { data: scales, status, error, refresh } = useFetch('/api/scale')

const query = ref('')
const search = useTemplateRef('search')

const filters = [
  { key: 'all', label: 'All' },
  { key: 'binary', label: 'True / False' },
  { key: 'pentanary', label: 'Five-point' },
  { key: 'recent', label: 'Recently updated' },
] as const

const filter = ref<(typeof filters)[number]['key']>('all')

const matches = computed(() => {
  const term = query.value.trim().toLowerCase().replaceAll('-', ' ')
  const type = filter.value === 'binary' || filter.value === 'pentanary' ? filter.value : undefined

  const items = (scales.value ?? []).filter((scale) => (!type || scale.type === type) && [scale.name, scale.title, ...scale.subScales].join(' ').toLowerCase().replaceAll('-', ' ').includes(term))

  return filter.value === 'recent' ? items.toSorted((a, b) => Date.parse(b.updatedAt) - Date.parse(a.updatedAt)) : items
})

const formats = computed(() => new Set((scales.value ?? []).map(({ type }) => type)).size)

const relativeTime = new Intl.RelativeTimeFormat('en', { numeric: 'auto' })

function updated(date: string) {
  const days = Math.round((Date.parse(date) - Date.now()) / 86_400_000)

  if (days > -30) return `Updated ${relativeTime.format(days, 'day')}`
  if (days > -365) return `Updated ${relativeTime.format(Math.round(days / 30), 'month')}`
  return `Updated ${relativeTime.format(Math.round(days / 365), 'year')}`
}

const chipLabel = (name: string) => name.charAt(0).toUpperCase() + name.slice(1).replaceAll('-', ' ')

function startAssessment() {
  search.value?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  search.value?.focus({ preventScroll: true })
}

function openFirst() {
  const first = matches.value[0]
  if (first) navigateTo(`/assess/${first.name}`)
}

useEventListener('keydown', (event: KeyboardEvent) => {
  if (event.key !== '/' || event.target === search.value) return

  event.preventDefault()
  search.value?.focus()
})
</script>

<template>
  <section class="flex flex-col gap-6 lg:min-h-[296px] lg:flex-row" aria-label="Overview">
    <div class="tile flex flex-1 flex-col items-start justify-between gap-5 p-6 md:p-10">
      <p class="text-muted">Paper answer sheet in hand?</p>
      <p class="max-w-[600px] font-heading text-heading-l md:text-heading-xl">Score a scale and get every subscale calculated</p>
      <button type="button" class="btn-primary" @click="startAssessment">New assessment</button>
    </div>
    <dl class="grid grid-cols-2 gap-6 lg:w-[544px]">
      <div class="flex flex-col-reverse justify-start gap-1 rounded-lg bg-accent-soft p-8">
        <dt class="text-sm text-muted">Scales</dt>
        <dd class="font-heading text-heading-xl">{{ scales?.length ?? '–' }}</dd>
      </div>
      <div class="tile flex flex-col-reverse justify-start gap-1 p-8">
        <dt class="text-sm text-muted">Answer formats</dt>
        <dd class="font-heading text-heading-xl">{{ scales ? formats : '–' }}</dd>
      </div>
    </dl>
  </section>

  <div id="scales" class="flex scroll-mt-6 flex-wrap items-center justify-between gap-4">
    <h1 class="text-heading-l">Scales</h1>
    <div class="flex flex-wrap items-center gap-4">
      <label class="relative w-full sm:w-72">
        <span class="sr-only">Search scales</span>
        <NuxtIcon name="local:search" class="absolute left-4 top-1/2 -translate-y-1/2 text-2xl text-muted" aria-hidden="true" />
        <input
          ref="search"
          v-model="query"
          type="search"
          class="h-11 w-full rounded-full bg-raised pl-12 pr-4 text-sm placeholder:text-muted"
          placeholder="Search, press / to focus"
          @keydown.enter="openFirst" />
      </label>
      <div class="flex flex-wrap gap-2" role="group" aria-label="Filter scales">
        <button
          v-for="{ key, label } in filters"
          :key="key"
          type="button"
          class="chip border"
          :class="filter === key ? 'border-accent !bg-accent-soft' : 'border-transparent'"
          :aria-pressed="filter === key"
          @click="filter = key">
          {{ label }}
        </button>
      </div>
    </div>
  </div>

  <p v-if="status === 'pending'" class="text-muted">Loading scales…</p>
  <div v-else-if="error" class="tile flex flex-wrap items-center justify-between gap-3 p-6">
    <p class="text-alert">The scale list could not be loaded.</p>
    <button type="button" class="btn-glass" @click="refresh()">Try again</button>
  </div>
  <p v-else-if="!matches.length" class="text-muted">No scale matches your search.</p>

  <ul v-else class="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
    <li v-for="{ name, title, count, type, subScales, updatedAt } in matches" :key="name" class="tile flex flex-col gap-5 p-6">
      <h2 class="text-heading-m" :title="title">{{ name }}</h2>
      <p class="text-sm text-muted">{{ count }} items · {{ type === 'binary' ? 'True / False' : 'Five-point' }} · {{ subScales.length }} subscales</p>
      <ul class="flex flex-wrap gap-2" aria-label="Subscales">
        <li v-for="subScale in subScales.slice(0, 3)" :key="subScale" class="chip">{{ chipLabel(subScale) }}</li>
        <li v-if="subScales.length > 3" class="chip">+{{ subScales.length - 3 }} more</li>
      </ul>
      <div class="mt-auto flex items-center justify-between gap-3">
        <span class="text-xs font-medium text-muted">{{ updated(updatedAt) }}</span>
        <NuxtLink :to="`/assess/${name}`" class="btn-primary" :aria-label="`Start ${name}, ${title}`">Start</NuxtLink>
      </div>
    </li>
  </ul>
</template>