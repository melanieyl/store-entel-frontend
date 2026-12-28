<template>
  <div class="w-full p-3 bg-purple-50 rounded-md">
    <div class="flex flex-row justify-center items-center gap-4">
      <NuxtLink
        to="/recarga"
        class="px-4 py-2 rounded-lg border transition-colors text-purple-500 border border-purple-500"
        active-class="bg-orange-500 text-white border-orange-500"
        exact-active-class="bg-orange-500 text-white border-orange-500"
      >
        Recarga
      </NuxtLink>
      <NuxtLink
        to="/factura"
        class="px-4 py-2 rounded-lg border transition-colors text-purple-500 border border-purple-500"
        active-class="bg-orange-500 text-white border-orange-500"
        exact-active-class="bg-orange-500 text-white border-orange-500"
      >
        Factura
      </NuxtLink>
      <NuxtLink
        to="/paquetes"
        class="px-4 py-2 rounded-lg border transition-colors text-purple-500 border border-purple-500"
        active-class="bg-orange-500 text-white border-orange-500"
        exact-active-class="bg-orange-500 text-white border-orange-500"
      >
        Paquetes
      </NuxtLink>
    </div>
  </div>
</template>
