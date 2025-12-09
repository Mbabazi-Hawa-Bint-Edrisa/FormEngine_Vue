<template>
  <v-app>
    <v-main>
      <v-container class="py-8">

        <h1 class="text-h4 mb-6 font-weight-bold text-primary">
          Form Engine 
        </h1>

        <!-- Form rows  -->
        <v-row>
          <v-col
            v-for="(row, index) in formRows"
            :key="index"
            cols="12"
          >
            <v-card class="pa-6 mb-6" elevation="3" rounded="xl">
              <div class="d-flex justify-space-between align-center mb-4">
                <h2 class="text-h6 font-weight-bold">Entry #{{ index + 1 }}</h2>

                <v-btn
                  icon="mdi-delete"
                  color="red"
                  variant="text"
                  v-if="formRows.length > 1"
                  @click="removeRow(index)"
                />
              </div>

              <!-- Foem engine row  -->
              <FormEngine
              v-model="formRows[index]!"
              :config="formConfig"
             :errors="formErrors[index] ?? {}"
/>

            </v-card>
          </v-col>
        </v-row>

        <!-- ROws button -->
        <v-btn
          color="primary"
          class="mt-4"
          prepend-icon="mdi-plus"
          @click="addRow"
        >
          Add Another Entry
        </v-btn>

        <!-- Submit button -->
        <v-btn
          color="secondary"
          class="mt-4 ml-4"
          @click="submit"
        >
          Submit All
        </v-btn>

        <!-- Output -->
        <h2 class="mt-10 text-h5 font-weight-bold">Output JSON</h2>

        <v-card class="pa-4 mt-2" elevation="2">
          <pre>{{ formRows }}</pre>
        </v-card>

      </v-container>
    </v-main>
  </v-app>
</template>

<script setup lang="ts">
import { ref } from "vue";
import FormEngine from "./components/FormEngine.vue";
import type { FormConfig } from "./components/types";

// form configuration
const formConfig: FormConfig = {
  title: "User Registration",
  fields: [
    {
      key: "full_name",
      label: "Full Name",
      type: "text",
      placeholder: "Enter your name",
      rules: [(v) => !!v || "Name is required"],
      props: { cols: 12, md: 6 }
    },

    {
      key: "email",
      label: "Email",
      type: "email",
      placeholder: "Enter your email",
      rules: [
        (v) => !!v || "Email required",
        (v) => /.+@.+\..+/.test(v as string) || "Email invalid"
      ],
      props: { cols: 12, md: 6 }
    },

    {
      key: "role",
      label: "User Role",
      type: "select",
      options: [
        { label: "Admin", value: "admin" },
        { label: "Editor", value: "editor" },
        { label: "Viewer", value: "viewer" }
      ],
      props: { cols: 12, md: 6 }
    },

    {
      key: "bio",
      label: "Short Bio",
      type: "textarea",
      placeholder: "Describe yourself...",
      props: { cols: 12 }
    },

    {
      key: "is_active",
      label: "Active User?",
      type: "switch",
      default: true,
      props: { cols: 12, md: 4 }
    }
  ]
};

// Multiple rows state management
function createEmptyRow() {
  return Object.fromEntries(
    formConfig.fields.map(f => [f.key, f.default ?? null])
  );
}

const formRows = ref<Record<string, unknown>[]>([
  createEmptyRow()
]);

const formErrors = ref<Record<string, string>[]>([
  {}
]);

//  Action handlers for adding and removing rows
function addRow() {
  formRows.value.push(createEmptyRow());
  formErrors.value.push({});
}

function removeRow(index: number) {
  formRows.value.splice(index, 1);
  formErrors.value.splice(index, 1);
}

function submit() {
  console.log("All submitted rows:", formRows.value);
  alert("Check console for submitted batch entries!");
}
</script>

<style>
body {
  background: #f3e5f5 !important;
}

.text-primary {
  color: #7C4DFF;
}
</style>
