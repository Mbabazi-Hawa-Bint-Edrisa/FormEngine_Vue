export type FieldType =
  | "text"
  | "number"
  | "select"
  | "textarea"
  | "date"
  | "checkbox"
  | "switch"
  | "radio"
  | "email"
  | "password";

export interface Option {
  label: string;
  value: unknown;
}

export interface FieldConfig {
  key: string;
  label: string;
  type?: FieldType;
  placeholder?: string;
  default?: unknown;
  options?: Option[];
  rules?: ((v: unknown) => true | string)[];
  visible?: (row: Record<string, unknown>) => boolean;
  props?: Record<string, unknown>;
}

export interface FormConfig {
  title?: string;
  fields: FieldConfig[];
}
