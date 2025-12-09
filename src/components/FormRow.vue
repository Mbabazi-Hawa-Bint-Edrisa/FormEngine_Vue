<template>
  <v-row dense>
    <v-col
      v-for="field in config.fields"
      :key="field.key"
      :cols="(field.props?.cols as number) ?? 12"
      :md="(field.props?.md as number) ?? 6"

    >
      <component
        v-if="isVisible(field)"
        :is="fieldComponent(field)"
        v-model="localRow[field.key]"
        :label="field.label"
        :placeholder="field.placeholder"
        :items="field.options"
        :error-messages="fieldError(field.key) ? [fieldError(field.key)] : []"
        v-bind="field.props"
      />
    </v-col>
  </v-row>
</template>

<script setup lang="ts">
import { computed } from "vue";
import type { PropType } from "vue";
import type { FieldConfig } from "./types";

const props = defineProps({
  config: { type: Object as PropType<{ fields: FieldConfig[] }>, required: true },
  modelValue: { type: Object as PropType<Record<string, unknown>>, required: true },
  errors: { type: Object as PropType<Record<string, string>>, default: () => ({}) }
});

const emit = defineEmits(["update:modelValue"]);

const localRow = computed({
  get: () => props.modelValue,
  set: (v) => emit("update:modelValue", v),
});

function isVisible(field: FieldConfig) {
  return field.visible ? field.visible(localRow.value) : true;
}

function fieldComponent(field: FieldConfig) {
  switch (field.type) {
    case "select":
      return "v-select";
    case "textarea":
      return "v-textarea";
    case "checkbox":
      return "v-checkbox";
    case "switch":
      return "v-switch";
    case "date":
      return "v-text-field"; // using simple date input
    default:
      return "v-text-field";
  }
}

function fieldError(key: string) {
  return props.errors[key] ?? null;
}
</script>

<style scoped>
.v-col {
  margin-bottom: 8px;
}
</style>
