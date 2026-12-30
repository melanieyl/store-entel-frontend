
<script setup lang="ts">
const props = defineProps<{
  options: DropdownOption[]
  modelValue?: string | number | null
  placeholder?: string
}>()

const emit = defineEmits<{
  'update:modelValue': [value: string | number]
  change: [option: DropdownOption]
}>()

const isOpen = ref(false)

const selectedOption = computed(() =>
  props.options.find(option => option.value === props.modelValue)
)

const selectOption = (option: DropdownOption) => {
  emit('update:modelValue', option.value)
  emit('change', option)
  isOpen.value = false
}
</script>

<template>
  <div class="relative w-full">
    <button
      type="button"
      class="flex items-center justify-between w-full h-10 px-3
             border border-gray-300 rounded bg-white text-sm"
      @click="isOpen = !isOpen"
    >
      <span :class="selectedOption ? 'text-purple-800' : 'text-gray-400'">
        {{ selectedOption?.label || placeholder || $t('common.select') }}
      </span>
    </button>

    <div
      v-if="isOpen"
      class="absolute z-50 w-full mt-1 bg-white border
             border-purple-300 rounded shadow-md h-24 overflow-y-auto"
    >
      <button
        v-for="option in options"
        :key="option.value"
        type="button"
        class="flex items-center justify-between w-full px-3 py-2
               text-sm text-left hover:bg-gray-100"
        :class="{
          'bg-purple-50 text-purple-700': modelValue === option.value
        }"
        @click="selectOption(option)"
      >
        {{ option.label }}

        <span v-if="modelValue === option.value">
          ✓
        </span>
      </button>
    </div>
  </div>
</template>
