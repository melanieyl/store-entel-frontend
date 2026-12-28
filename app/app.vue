<script setup lang="ts">
const { setLocale } = useI18n()
await setLocale('es')
</script>
<template>
  <NuxtLayout>
    <NuxtRouteAnnouncer />
    <NuxtPage />
  </NuxtLayout>
</template>