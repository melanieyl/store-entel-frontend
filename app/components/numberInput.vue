<script setup lang="ts">
const model = defineModel<string>({
  default: ''
})
</script>

<template>
  <div class="w-full">
    <label
      for="contactNumber"
      class="block mb-1 text-sm text-purple-800"
    >
      {{ $t('common.contactNumber') }}
    </label>

    <input
      id="contactNumber"
      v-model="model"
      type="tel"
      inputmode="numeric"
      maxlength="8"
      placeholder="70012345"
      class="inputclass"
    />
  </div>
</template>