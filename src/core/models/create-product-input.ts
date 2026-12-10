// La entrada de creacion no incluye id: la identidad la asigna el caso de uso
// cuando la solicitud ya fue validada y no existe un conflicto de nombre.
export interface CreateProductInput {
  name: string;
  price: number;
  stock: number;
}

export const CREATE_PRODUCT_INPUT_FIELDS = ["name", "price", "stock"] as const;

export type CreateProductInputField =
  (typeof CREATE_PRODUCT_INPUT_FIELDS)[number];

export type CreateProductInputSnapshot = Readonly<CreateProductInput>;

export function copyCreateProductInput(
  input: CreateProductInput,
): CreateProductInput {
  return {
    name: input.name,
    price: input.price,
    stock: input.stock,
  };
}

export function toCreateProductInputSnapshot(
  input: CreateProductInput,
): CreateProductInputSnapshot {
  return Object.freeze(copyCreateProductInput(input));
}

export function getUnknownCreateProductInputFields(
  input: object,
): string[] {
  const allowedFields: readonly string[] = CREATE_PRODUCT_INPUT_FIELDS;
  return Object.keys(input).filter((field) => !allowedFields.includes(field));
}

// Solo comprueba la forma basica. Las reglas de negocio y los detalles por campo
// se mantienen en el validador para no duplicar criterios en varios archivos.
export function isCreateProductInputShape(
  value: unknown,
): value is CreateProductInput {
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