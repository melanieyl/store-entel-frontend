<script setup lang="ts">
const { t } = useI18n();
</script>
<template>
  <div class="w-full p-3 bg-purple-50 rounded-md">
    <div class="flex flex-row justify-center items-center gap-4">
      <NuxtLink
        to="/recharge"
        class="px-4 py-2 rounded-lg border transition-colors text-purple-500 border border-purple-500"
        active-class="bg-orange-500 text-white border-orange-500"
        exact-active-class="bg-orange-500 text-white border-orange-500"
      >
        {{ t("recharge.title") }}
      </NuxtLink>
      <NuxtLink
        to="/invoice"
        class="px-4 py-2 rounded-lg border transition-colors text-purple-500 border border-purple-500"
        active-class="bg-orange-500 text-white border-orange-500"
        exact-active-class="bg-orange-500 text-white border-orange-500"
      >
        {{ t("invoice.title") }}
      </NuxtLink>
      <NuxtLink
        to="/packages"
        class="px-4 py-2 rounded-lg border transition-colors text-purple-500 border border-purple-500"
        active-class="bg-orange-500 text-white border-orange-500"
        exact-active-class="bg-orange-500 text-white border-orange-500"
      >
        {{ t("package.title") }}
      </NuxtLink>
    </div>
  </div>
</template>
