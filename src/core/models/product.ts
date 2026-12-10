// Product representa el estado que el catalogo puede exponer sin revelar como se
// almacena ni que estructura utiliza el adaptador HTTP para serializarlo.
export interface Product {
  readonly id: string;
  readonly name: string;
  readonly price: number;
  readonly stock: number;
}

export type ProductSnapshot = Readonly<Product>;

export function copyProduct(product: Product): Product {
  return {
    id: product.id,
    name: product.name,
    price: product.price,
    stock: product.stock,
  };
}

export function toProductSnapshot(product: Product): ProductSnapshot {
  return Object.freeze(copyProduct(product));
}

export function isProduct(value: unknown): value is Product {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  const candidate = value as Record<string, unknown>;

  return (
    typeof candidate.id === "string" &&
    typeof candidate.name === "string" &&
    typeof candidate.price === "number" &&
    Number.isFinite(candidate.price) &&
    typeof candidate.stock === "number" &&
    Number.isInteger(candidate.stock)
  );
}

// Esta comparacion pertenece al dominio porque la identidad publica del producto
// no depende del mecanismo que haya generado el identificador.
export function hasSameProductIdentity(
  left: Product,
  right: Product,
): boolean {
  return left.id === right.id;
}