<script setup lang="ts">
const { $pwa } = useNuxtApp()
const { proxy: gaProxy } = useScriptGoogleAnalytics()

function onInstall() {
  gaProxy.gtag('event', 'install')
  $pwa?.install()
}
</script>

<template>
  <div v-if="$pwa?.showInstallPrompt && !$pwa?.offlineReady && !$pwa?.needRefresh" class="fixed bottom-20 right-4 z-50 md:bottom-4 print:hidden" role="alert">
    <button type="button" class="btn-primary shadow-lg" @click="onInstall">
      <img src="/logo.svg" alt="" width="20" height="20" class="brightness-0" />
      <span>Install app</span>
    </button>
  </div>
</template>