import { ProductCatalogService } from "../core/services/product-catalog.service";
import { InMemoryProductRepository } from "../infrastructure/persistence/in-memory-product.repository";
import type { CreateProductInput } from "../core/models/create-product-input";
import type { Product } from "../core/models/product";
import type { IdGenerator } from "../core/ports/id-generator";
import type { ProductRepository } from "../core/ports/product-repository";

describe("ProductCatalogService", () => {
  it("lists products from the repository", async () => {
    const products: Product[] = [
      { id: "prod-1", name: "Keyboard", price: 25.5, stock: 10 },
      { id: "prod-2", name: "Mouse", price: 15, stock: 20 },
    ];
    const repository = {
      list: jest.fn().mockResolvedValue(products),
    } as unknown as ProductRepository;
    const idGenerator = {
      generate: jest.fn(),
    } as unknown as IdGenerator;
    const service = new ProductCatalogService(repository, idGenerator);

    await expect(service.listProducts()).resolves.toEqual(products);
  });

  it("creates and returns a product", async () => {
    const input: CreateProductInput = {
      name: "Mechanical Keyboard",
      price: 120,
      stock: 4,
    };
    const expectedProduct: Product = {
      id: "prod-1",
      name: "Mechanical Keyboard",
      price: 120,
      stock: 4,
    };
    const save = jest.fn(async (product: Product) => product);
    const repository = {
      list: jest.fn().mockResolvedValue([]),
      save,
    } as unknown as ProductRepository;
    const idGenerator = {
      generate: jest.fn().mockReturnValue("prod-1"),
    } as unknown as IdGenerator;
    const service = new ProductCatalogService(repository, idGenerator);

    const createdProduct = await service.createProduct(input);

    expect(save).toHaveBeenCalledTimes(1);
    expect(save).toHaveBeenCalledWith(expectedProduct);
    expect(createdProduct).toEqual(expectedProduct);
  });

  it("propagates repository read failures", async () => {
    const sentinelError = new Error("repository unavailable");
    const repository = {
      list: jest.fn().mockRejectedValue(sentinelError),
    } as unknown as ProductRepository;
    const idGenerator = {
      generate: jest.fn(),
    } as unknown as IdGenerator;
    const service = new ProductCatalogService(repository, idGenerator);

    await expect(service.listProducts()).rejects.toBe(sentinelError);
  });
});

describe("InMemoryProductRepository", () => {
  it("returns an empty list when no products exist", async () => {
    const repository = new InMemoryProductRepository();

    await expect(repository.list()).resolves.toEqual([]);
  });

  it("stores and lists products in insertion order", async () => {
    const repository = new InMemoryProductRepository();
    const keyboard: Product = {
      id: "prod-1",
      name: "Keyboard",
      price: 25.5,
      stock: 10,
    };
    const mouse: Product = {
      id: "prod-2",
      name: "Mouse",
      price: 15,
      stock: 20,
    };

    await repository.save(keyboard);
    await repository.save(mouse);

    await expect(repository.list()).resolves.toEqual([keyboard, mouse]);
  });
});