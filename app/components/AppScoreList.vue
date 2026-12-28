<script setup lang="ts">
defineProps<{ scores: ScaleResult[]; title: string }>()
</script>

<template>
  <section class="tile flex flex-col gap-3 px-6 py-8 md:px-10" aria-labelledby="result-heading">
    <h2 id="result-heading" class="text-heading-m">Scores</h2>
    <p class="hidden text-sm text-muted print:block">{{ title }}</p>
    <dl class="flex flex-col gap-3">
      <div v-for="{ name, value } in scores" :key="name" class="flex items-center justify-between gap-4 rounded-sm bg-raised px-4 py-3 print:border print:border-line">
        <dt class="capitalize">{{ subScaleLabel(name) }}</dt>
        <dd class="font-heading text-heading-m tabular-nums">{{ value }}</dd>
      </div>
    </dl>
  </section>
</template>