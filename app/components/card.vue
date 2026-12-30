<script setup lang="ts">
const { t } = useI18n();
</script>
<template>
  <div class="h-full max-w-3xl w-auto">
    <div
      class="relative rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-900 shadow shadow-slate-950/5"
    >
      <div class="flex flex-col h-full px-6 pb-6 gap-6">
        <div class="flex flex-row justify-center">
          <div class="bg-purple-500 px-2 py-1 rounded-b">
            <span class="text-white text-sm font-medium">{{ t("common.chooseOption") }}</span>
          </div>
        </div>
        <slot />
      </div>
    </div>
  </div>
</template>
