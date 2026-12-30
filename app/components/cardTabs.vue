<script setup lang="ts">
const route = useRoute();

const links = [
  { to: "/packages", label: "package.title" },
  { to: "/recharge", label: "recharge.title" },
  { to: "/invoice", label: "invoice.title" },
];

const isActive = (path: string) => {
  return route.path === path;
};
</script>

<template>
  <div class="w-full p-3 bg-purple-50 rounded-md ">
    <div class="flex flex-col sm:flex-row justify-center items-center gap-4">
      <NuxtLink
        v-for="link in links"
        :key="link.to"
        :to="link.to"
        class="px-4 py-2 rounded-lg border transition-colors w-full text-center"
        :class="
          isActive(link.to)
            ? 'bg-orange-500 text-white border-orange-500'
            : 'bg-transparent text-purple-500 border-purple-500'
        "
      >
        {{ $t(link.label) }}
      </NuxtLink>
    </div>
  </div>
</template>