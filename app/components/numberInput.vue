<template>
  <div class="w-full max-w-sm min-w-[200px]">
    <label class="block mb-1 text-sm text-purple-800"> {{ $t('common.contactNumber') }} </label>
    <input
      id="contactNumber"
      class="w-full h-10 bg-transparent text-purple-800 text-sm border border-gray-300 rounded px-3 py-2 transition duration-300 ease focus:outline-none focus:border-purple-500 hover:border-purple-500 shadow-sm focus:shadow-md"
      maxlength="8"
    />
  </div>
</template>
