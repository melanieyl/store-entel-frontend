<script setup lang="ts">
defineProps<{
  loading?: boolean
  disabled?: boolean
}>()
</script>

<template>
  <button
    type="button"
    :disabled="disabled || loading"
    class="bg-purple-500 text-white px-4 py-2 rounded-lg hover:bg-purple-600 transition duration-300 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
  >
    {{ loading ? $t('common.load') : $t('common.continue') }}
  </button>
</template>