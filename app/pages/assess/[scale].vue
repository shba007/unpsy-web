<script setup lang="ts">
definePageMeta({
  layout: 'app',
  middleware: ['auth'],
  key: (route) => route.path,
})

const route = useRoute()
const { data: scales } = await useFetch('/api/scale')
const scale = scales.value?.find(({ name }) => name === route.params.scale)

if (!scale) throw createError({ statusCode: 404, statusMessage: 'Scale not found', fatal: true })

useSeoMeta({ title: scale.name, robots: 'noindex' })

const PAGE_SIZE = 50
const { proxy: gaProxy } = useScriptGoogleAnalytics()
const { values, current, answered, firstMissing, responses, move, answer, onKey, reset } = useResponseEntry(scale.count, scale.options)

const options = scale.type === 'binary' ? [...scale.options].reverse() : scale.options
const pages = Math.ceil(scale.count / PAGE_SIZE)
const page = computed(() => Math.floor(current.value / PAGE_SIZE))
const BLOCK_SIZE = 5
const blocks = computed(() => {
  const start = page.value * PAGE_SIZE
  const items = values.value.slice(start, start + PAGE_SIZE).map((value, offset) => ({ value, position: start + offset }))

  return Array.from({ length: Math.ceil(items.length / BLOCK_SIZE) }, (_, index) => items.slice(index * BLOCK_SIZE, (index + 1) * BLOCK_SIZE))
})

const skipped = computed(() => (firstMissing.value !== -1 && values.value.slice(firstMissing.value + 1).some((value) => value !== null) ? firstMissing.value : -1))

const result = ref<ScaleResult[]>()
const failure = ref<{ message: string; inactive: boolean }>()
const isScoring = ref(false)
const showMissing = ref(false)
const grid = useTemplateRef('grid')

watch(
  values,
  () => {
    result.value = undefined
    failure.value = undefined
  },
  { deep: true }
)

watch(current, async () => {
  await nextTick()
  grid.value?.querySelector('[aria-current="true"]')?.scrollIntoView({ block: 'nearest' })
})

async function score() {
  if (isScoring.value) return

  if (firstMissing.value !== -1) {
    showMissing.value = true
    move(firstMissing.value)
    return
  }

  isScoring.value = true
  failure.value = undefined
  gaProxy.gtag('event', 'calculate', { scale: scale!.name })

  try {
    result.value = await $fetch('/api/scale', { method: 'POST', body: { scale: scale!.name, data: responses.value } })
  } catch (error) {
    const { statusCode, data } = error as { statusCode?: number; data?: { message?: string } }

    if (statusCode === 401) await navigateTo('/auth/signin')

    failure.value =
      statusCode === 402
        ? { message: 'Your account is not active yet, so scores cannot be calculated.', inactive: true }
        : { message: data?.message || 'The score could not be calculated. Your answers are still here, try again.', inactive: false }
  } finally {
    isScoring.value = false
  }
}

const printScores = () => window.print()

function startOver() {
  reset()
  showMissing.value = false
}

useEventListener('keydown', (event: KeyboardEvent) => {
  if (result.value || event.ctrlKey || event.metaKey || event.altKey) return

  if (event.key === 'Enter') {
    if (event.target instanceof HTMLButtonElement || event.target instanceof HTMLAnchorElement) return
    event.preventDefault()
    score()
  } else if (onKey(event.key)) event.preventDefault()
})

const hasUnsaved = () => answered.value > 0 && !result.value

onBeforeRouteLeave(() => !hasUnsaved() || window.confirm('Leave this scale? The answers you entered will be lost.'))

useEventListener('beforeunload', (event: BeforeUnloadEvent) => {
  if (hasUnsaved()) event.preventDefault()
})

const tone = (value: number) => {
  if (scale!.type !== 'binary') return 'bg-accent text-on-accent'
  return value === 1 ? 'bg-success text-on-accent' : 'bg-alert text-ink'
}

function badge(position: number, value: number | null) {
  if (position === current.value) return 'border-accent bg-accent-soft text-ink'
  if (value !== null) return `border-transparent ${tone(value)}`
  if (showMissing.value || position === skipped.value) return 'border-warning text-warning'
  return 'border-transparent bg-raised text-muted'
}
</script>

<template>
  <header class="tile flex flex-wrap items-center justify-between gap-6 px-6 py-8 md:px-10">
    <div class="flex w-full max-w-[480px] flex-col gap-3">
      <h1 class="text-heading-xl" :title="scale.title">{{ scale.name }}</h1>
      <p class="text-sm text-muted" aria-live="polite">
        <template v-if="result">{{ answered }} of {{ scale.count }} answered · scores saved to your account</template>
        <template v-else> {{ answered }} of {{ scale.count }} answers entered<template v-if="skipped !== -1"> · item {{ skipped + 1 }} left blank</template> </template>
      </p>
      <div class="h-2 overflow-hidden rounded-full bg-raised print:hidden" role="presentation">
        <div class="h-full rounded-full bg-accent transition-[width]" :style="{ width: `${(answered / scale.count) * 100}%` }" />
      </div>
    </div>

    <div v-if="result" class="flex flex-wrap gap-3 print:hidden">
      <button type="button" class="btn-glass" @click="result = undefined">Edit answers</button>
      <button type="button" class="btn-glass" @click="startOver">New entry</button>
      <button type="button" class="btn-primary" @click="printScores"><NuxtIcon name="local:print" class="text-base" aria-hidden="true" />Print</button>
    </div>
    <button v-else type="button" class="btn-primary" :disabled="isScoring" @click="score">
      <NuxtIcon v-if="isScoring" name="local:loader" class="text-base" aria-hidden="true" />
      {{ firstMissing === -1 ? 'Calculate scores' : `Next missing item (${firstMissing + 1})` }}
    </button>
  </header>

  <AppScoreList v-if="result" :scores="result" :title="scale.title" />

  <template v-else>
    <div v-if="failure" class="tile flex flex-wrap items-center justify-between gap-3 border border-alert p-6" role="alert">
      <p class="text-alert">{{ failure.message }}</p>
      <a v-if="failure.inactive" href="https://wa.me/919330504883" target="_blank" rel="noopener" class="btn-glass">Contact us</a>
    </div>

    <div ref="grid" class="grid gap-6 sm:grid-cols-2" :class="scale.type === 'binary' ? 'lg:grid-cols-3 xl:grid-cols-4' : 'lg:grid-cols-3 2xl:grid-cols-4'">
      <section v-for="block in blocks" :key="block[0]!.position" class="tile flex flex-col items-center gap-3 px-4 py-6">
        <h2 class="!font-main text-xs font-medium text-muted">Items {{ block[0]!.position + 1 }} – {{ block.at(-1)!.position + 1 }}</h2>
        <ol class="flex w-full max-w-[254px] flex-col gap-3">
          <li v-for="{ value, position } in block" :key="position" class="flex scroll-my-24 items-center gap-2" :aria-current="position === current">
            <button type="button" class="size-9 shrink-0 rounded-full border-2 text-xs font-medium tabular-nums" :class="badge(position, value)" @click="move(position)">
              {{ position + 1 }}
            </button>
            <div class="flex flex-1 gap-1" :class="{ '!gap-2': scale.type === 'binary' }" role="group" :aria-label="`Item ${position + 1}`">
              <button
                v-for="option in options"
                :key="option.value"
                type="button"
                class="h-9 min-w-0 flex-1 rounded-full text-sm font-medium transition-colors"
                :class="value === option.value ? tone(option.value) : 'bg-glass-field text-muted hover:bg-raised hover:text-ink'"
                :aria-pressed="value === option.value"
                @mousedown.prevent
                @click="answer(position, option.value)">
                {{ option.name }}
              </button>
            </div>
          </li>
        </ol>
      </section>
    </div>

    <footer class="sticky bottom-0 flex flex-wrap items-center justify-between gap-3 bg-canvas py-3">
      <p class="hidden text-sm text-muted md:block">
        <template v-if="scale.type === 'binary'">T or 1 true, F or 0 false.</template>
        <template v-else>0–4 rate.</template>
        Arrows move, Backspace corrects, Enter scores.
      </p>
      <div class="ml-auto flex items-center gap-3">
        <button type="button" class="btn-glass" :disabled="page === 0" @click="move((page - 1) * PAGE_SIZE)">Previous</button>
        <span class="text-sm text-muted">Page {{ page + 1 }} of {{ pages }}</span>
        <button type="button" class="btn-glass" :disabled="page === pages - 1" @click="move((page + 1) * PAGE_SIZE)">Next</button>
      </div>
    </footer>
  </template>
</template>