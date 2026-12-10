import type { Product } from "./product";

// La pagina describe tanto los elementos visibles como la posicion efectiva que
// el cliente debe usar para construir la siguiente solicitud.
export interface ProductPage {
  items: Product[];
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
}

export function calculateTotalPages(
  total: number,
  pageSize: number,
): number {
  if (!Number.isInteger(total) || total < 0) {
    throw new RangeError("total must be a non-negative integer.");
  }

  if (!Number.isInteger(pageSize) || pageSize < 1) {
    throw new RangeError("pageSize must be a positive integer.");
  }

  return total === 0 ? 0 : Math.ceil(total / pageSize);
}

export function createProductPage(
  items: Product[],
  page: number,
  pageSize: number,
  total: number,
): ProductPage {
  if (!Number.isInteger(page) || page < 1) {
    throw new RangeError("page must be a positive integer.");
  }

  const totalPages = calculateTotalPages(total, pageSize);

  return {
    items: [...items],
    page,
    pageSize,
    total,
    totalPages,
  };
}

export function emptyProductPage(
  page: number,
  pageSize: number,
): ProductPage {
  return createProductPage([], page, pageSize, 0);
}