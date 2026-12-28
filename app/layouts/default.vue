<script setup lang="ts">
const { t } = useI18n();
</script>
<template>
  <div className="min-h-screen bg-purple-50 dark:bg-gray-900">
    <header className="py-6 px-6 flex justify-center items-center w-full">
      <h1
        class="text-2xl font-bold text-3xl text-purple-800 dark:text-purple-400 text-center"
      >
        {{ t("app.title") }}
        <br>
        <span class="text-6xl lowercase">{{ t("app.brand") }}</span>
      </h1>
    </header>
    <main>
      <slot />
    </main>
  </div>
</template>
