# Dynamic Form Engine with Batch Entry (Vue + Vuetify)

This project is a dynamic form engine built with Vue 3 and Vuetify, designed to generate forms from a configuration file and support batch entries. Instead of manually creating form fields, you define them once in a config object, and the UI renders automatically. The system also allows users to add multiple entries and submit them all at once.

 # Features
 1. Dynamic Form Generation

Forms are generated automatically based on a configuration object:

Text inputs

Email inputs

Select dropdowns

Textareas

Switches / checkboxes

Conditional field visibility

Validation rules

No need to hand-code each input field.

 2. Batch Entry Support

Users can:

Add multiple entries (Entry #1, Entry #2, Entry #3…)

Edit each entry individually

Submit all entries at once

View clean JSON output of all submitted records

This makes the system perfect for:

Data collection apps

Admin dashboards

Multi-record registration

Inventory entry

User onboarding flows

 3. Clean UI (Purple & White Theme)

The UI is styled with:

Soft purple backgrounds

White form cards

Rounded elements

Modern, minimal layout

Built using Vuetify’s grid system for responsiveness.

 4. Fully Reactive

Form data is managed via Vue reactivity:

v-model bindings

Computed properties

Auto updates per entry

Each entry is an independent object inside an array.
