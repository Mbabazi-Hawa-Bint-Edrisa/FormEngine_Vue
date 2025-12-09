<template>
  <div>
    <FormRow
      v-model="localForm"
      :config="config"
      :errors="errors"
    />
  </div>
</template>

<script setup lang="ts">
import FormRow from "./FormRow.vue";
import type { FormConfig } from "./types";
import { computed } from "vue";

const props = defineProps<{
  config: FormConfig;
  modelValue: Record<string, unknown>;
  errors?: Record<string, string>;
}>();

const emit = defineEmits(["update:modelValue"]);

const errors = props.errors ?? {};

const localForm = computed({
  get: () => props.modelValue,
  set: (value) => emit("update:modelValue", value),
});
</script>
