<script setup lang="ts">
const phone = ref("");

const { result, loading, error, validateUser } = useUserValidation();
const handleValidation = async () => {
  if (phone.value.length !== 8) {
    return;
  }
  await validateUser(phone.value);
};
</script>
<template>
    <div class="flex justify-center items-center mx-5">
      <card>
        <card-tabs />
        <number-input v-model="phone" />
        <!-- <p class="text-xs text-green-500" v-if="result && result.valid == true">
          {{ result.message }}
        </p> -->
        <p class="text-xs text-center text-red-500" v-if="result && result.valid == false">
          {{ result.message }}
        </p>
        <p class="text-xs text-center text-red-500" v-if="error">
          {{ error }}
        </p>

        <mounts-tab v-if="result && result.valid == true" />
        <form-invoice v-if="result && result.valid == true" :phone="phone" />
      
        <app-button
          :loading="loading"
          :disabled="phone.length !== 8"
          @click="handleValidation"
        />
      </card>
    </div>
</template>
