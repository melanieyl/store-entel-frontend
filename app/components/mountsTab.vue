<script setup lang="ts">
const props = defineProps<{
  mounts: { mount: number }[]
}>()
</script>

<template>
  <div class="h-full max-w-3xl w-auto rounded-2xl bg-purple-100">
    <div class="flex flex-col h-full px-6 pb-6 gap-6">
      <div
        class="bg-purple-500 px-2 py-1 rounded-b-lg font-semibold w-auto mx-auto"
      >
        <span class="text-white text-sm font-medium">{{ $t("recharge.howMuch") }}</span>
      </div>
      <div class="grid grid-cols-2 md:grid-cols-3 gap-4">
        <button
          v-for="(mount, index) in mounts"
          :key="index"
          :mount="mount.mount"
          class="bg-white p-4 rounded-lg shadow cursor-pointer hover:shadow-lg transition duration-300"
        >
          <span class="text-purple-800 font-semibold text-lg"
            >Bs {{ mount.mount }}</span
          >
        </button>
      </div>
      <div>
        <button
          class="bg-white p-2 rounded-lg shadow w-full cursor-pointer hover:shadow-lg transition duration-300"
        >
          <span class="text-purple-800 font-semibold text-lg"
            >{{ $t("recharge.customAmount") }}</span
          >
        </button>
      </div>
      <!-- TODO: este input debe d aparecer solamente si se selecciona "monto personalizado" -->
      <input
        id="contactNumber"
        type="number"
        inputmode="numeric"
        :placeholder="$t('recharge.enterAmount')"
        class="w-full h-10 bg-white text-purple-800 text-sm border border-gray-300 rounded px-3 py-2 transition duration-300 ease focus:outline-none focus:border-purple-500 hover:border-purple-500 shadow-sm focus:shadow-md"
      />
    </div>
  </div>
</template>
