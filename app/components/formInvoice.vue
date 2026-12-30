<script setup lang="ts">
// TODO: Implement save form data functionality
const selectedDocument = ref<string | number | null>(null);

const documents: DropdownOption[] = [
  { label:  $t("formInvoice.documents.ci") , value: "ci" },
  { label:  $t("formInvoice.documents.ce") , value: "ce" },
  { label:  $t("formInvoice.documents.od") , value: "od" },
  { label:  $t("formInvoice.documents.passport") , value: "passport" },
  { label:  $t("formInvoice.documents.license") , value: "license" },
  { label:  $t("formInvoice.documents.nit") , value: "nit" },
];

const handleChange = (option: DropdownOption) => {
  // TODO: Implement any additional logic when the selected document changes
  console.log("Seleccionado:", option);
};
</script>
<template>
  <label>
    <input class="peer/showLabel absolute scale-0" type="checkbox" />
    <span
      class="block max-h-12 max-w-sm overflow-hidden rounded-lg py-0 shadow-lg transition-all duration-300 peer-checked/showLabel:max-h-96"
    >
      <div
        class="flex bg-purple-700 text-white px-2 h-12 cursor-pointer items-center"
      >
        {{ $t("formInvoice.title") }}
      </div>
      <div className="flex flex-col gap-2 p-2">
        <input
          type="text"
          :placeholder="$t('formInvoice.name')"
          class="inputclass"
        />
        <div class="w-auto">
          <app-drop-down
            v-model="selectedDocument"
            :options="documents"
            :placeholder="$t('formInvoice.selectOption')"
            @change="handleChange"
          />
        </div>
        <div class="flex justify-between items-center gap-2">
          <input
            type="text"
            :placeholder="$t('formInvoice.documentNumber')"
            class="inputclass"
          />
          <input
            v-if="
              documents.find((doc) => doc.value === selectedDocument)?.value ===
              'CI'
            "
            type="text"
            :placeholder="$t('formInvoice.complement')  "
            class="inputclass"
          />
        </div>
        <input
          type="email"
          :placeholder="$t('formInvoice.email')"
          class="inputclass"
        />
      </div>
    </span>
  </label>
</template>
