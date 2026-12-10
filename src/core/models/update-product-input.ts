// PUT reemplaza todos los atributos editables del producto. Por eso este DTO
// conserva los tres campos obligatorios y no utiliza modificadores parciales.
export interface UpdateProductInput {
  name: string;
  price: number;
  stock: number;
}

export const UPDATE_PRODUCT_INPUT_FIELDS = ["name", "price", "stock"] as const;

export type UpdateProductInputField =
  (typeof UPDATE_PRODUCT_INPUT_FIELDS)[number];

export type UpdateProductInputSnapshot = Readonly<UpdateProductInput>;

export function copyUpdateProductInput(
  input: UpdateProductInput,
): UpdateProductInput {
  return {
    name: input.name,
    price: input.price,
    stock: input.stock,
  };
}

export function toUpdateProductInputSnapshot(
  input: UpdateProductInput,
): UpdateProductInputSnapshot {
  return Object.freeze(copyUpdateProductInput(input));
}

export function getUnknownUpdateProductInputFields(
  input: object,
): string[] {
  const allowedFields: readonly string[] = UPDATE_PRODUCT_INPUT_FIELDS;
  return Object.keys(input).filter((field) => !allowedFields.includes(field));
}

// Esta guarda permite distinguir un objeto con la forma esperada antes de
// delegar la validacion semantica; nunca modifica la instancia recibida.
export function isUpdateProductInputShape(
  value: unknown,
): value is UpdateProductInput {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    return false;
  }

  const candidate = value as Record<string, unknown>;

  return (
    typeof candidate.name === "string" &&
    typeof candidate.price === "number" &&
    typeof candidate.stock === "number"
  );
}