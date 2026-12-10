import { ValidationError } from "../core/errors/validation.error";
import type { Product } from "../core/models/product";
import { ProductListPager } from "../core/services/product-list.pager";

function makeProduct(index: number): Product {
  const suffix = String(index).padStart(3, "0");

  return {
    id: `product-${suffix}`,
    name: `Product ${suffix}`,
    price: index,
    stock: index * 2,
  };
}

function captureError(action: () => unknown): unknown {
  try {
    action();
  } catch (error) {
    return error;
  }

  throw new Error("Expected the action to throw an error.");
}

function readErrorCode(error: unknown): unknown {
  if (typeof error !== "object" || error === null || !("code" in error)) {
    return undefined;
  }

  return (error as { code?: unknown }).code;
}

describe("ProductListPager", () => {
  it("returns the requested page and metadata", () => {
    const products: Product[] = [
      { id: "p1", name: "A", price: 10, stock: 1 },
      { id: "p2", name: "B", price: 20, stock: 2 },
      { id: "p3", name: "C", price: 30, stock: 3 },
      { id: "p4", name: "D", price: 40, stock: 4 },
      { id: "p5", name: "E", price: 50, stock: 5 },
    ];
    const originalProducts = products.map((product) => ({ ...product }));
    const pager = new ProductListPager(100);

    const result = pager.paginate(products, 2, 2);

    expect(result.items.map((product) => product.id)).toEqual(["p3", "p4"]);
    expect(result.page).toBe(2);
    expect(result.pageSize).toBe(2);
    expect(result.total).toBe(5);
    expect(result.totalPages).toBe(3);
    expect(products).toEqual(originalProducts);
  });

  it("returns an empty page for an empty catalog", () => {
    const pager = new ProductListPager(100);

    const result = pager.paginate([], 1, 10);

    expect(result).toEqual({
      items: [],
      page: 1,
      pageSize: 10,
      total: 0,
      totalPages: 0,
    });
  });

  it("returns an empty page when the requested page is out of range", () => {
    const products: Product[] = [
      { id: "p1", name: "A", price: 10, stock: 1 },
      { id: "p2", name: "B", price: 20, stock: 2 },
      { id: "p3", name: "C", price: 30, stock: 3 },
    ];
    const pager = new ProductListPager(100);

    const result = pager.paginate(products, 4, 2);

    expect(result).toEqual({
      items: [],
      page: 4,
      pageSize: 2,
      total: 3,
      totalPages: 2,
    });
  });

  it("rejects invalid pagination parameters", () => {
    const products: Product[] = [makeProduct(1), makeProduct(2)];
    const originalProducts = products.map((product) => ({ ...product }));
    const pager = new ProductListPager(100);

    const error = captureError(() => pager.paginate(products, 0));

    expect(error).toBeInstanceOf(ValidationError);
    expect(readErrorCode(error)).toBe("INVALID_PAGINATION");
    expect(products).toEqual(originalProducts);
  });

  it("caps the page size at the configured maximum", () => {
    const products = Array.from({ length: 250 }, (_, index) =>
      makeProduct(index + 1),
    );
    const pager = new ProductListPager(100);

    const result = pager.paginate(products, 1, 500);

    expect(result.pageSize).toBe(100);
    expect(result.items).toHaveLength(100);
    expect(result.total).toBe(250);
    expect(result.totalPages).toBe(3);
  });
});