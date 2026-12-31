<script setup lang="ts">
const mounts = [
  { mount: 5 },
  { mount: 10 },
  { mount: 20 },
  { mount: 50 },
  { mount: 100 },
  { mount: 200 },
];
const phone = ref("");

const { result, loading, error, validateUser } = useUserValidation();
const handleValidation = async () => {
  if (phone.value.length !== 8) {
    return;
  }
  await validateUser(phone.value);
};

const handleRecharge = async () => {
  //TODO: Implement recharge functionality
  //phone, selected mount, and invoice details. this send to the backend to process the recharge.
};
</script>s
<template>s
  <div class="flex justify-center items-center mx-5">
    <card>
      <card-tabs />
      <number-input v-model="phone" />
      <p
        class="text-xs text-center text-red-500"
        v-if="(result && result.valid == false) || error"
      >
        {{ result ? result.message : error }}
      </p>
      <mounts-tab v-if="result && result.valid == true" :mounts="mounts" />
      <form-invoice v-if="result && result.valid == true" :phone="phone" />
      <app-button
        v-if="!result"
        :loading="loading"
        :disabled="phone.length !== 8"
        @click="handleValidation"
      />
      <!-- TODO: el boton debe de ser disabled si no se eligio un monto o se introdujo uno   -->
      <app-button v-if="result" :loading="loading" @click="handleRecharge" />
    </card>
  </div>
</template>
