// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { DuplicateProductNameError } from "../errors/duplicate-product-name.error";
import { ProductNotFoundError } from "../errors/product-not-found.error";
import type { CreateProductInput } from "../models/create-product-input";
import type { Product } from "../models/product";
import type { UpdateProductInput } from "../models/update-product-input";
import type { IdGenerator } from "../ports/id-generator";
import type { ProductRepository } from "../ports/product-repository";

type RepositoryRuntime = {
  list?: () => Promise<Product[] | null | undefined>;
  findById?: (id: string) => Promise<Product | null | undefined>;
  getById?: (id: string) => Promise<Product | null | undefined>;
  update?: (product: Product) => Promise<Product | null | undefined>;
  save?: (product: Product) => Promise<Product | null | undefined>;
  deleteById?: (id: string) => Promise<unknown>;
  delete?: (id: string) => Promise<unknown>;
  remove?: (id: string) => Promise<unknown>;
};

export class ProductCatalogService {
  constructor(
    private readonly productRepository: ProductRepository,
    private readonly idGenerator: IdGenerator,
  ) {}

  async listProducts(): Promise<Product[]> {
    throw new Error('TODO(reto): listProducts');
  }

  async getProductById(id: string): Promise<Product> {
    throw new Error('TODO(reto): getProductById');
  }

  async createProduct(input: CreateProductInput): Promise<Product> {
    throw new Error('TODO(reto): createProduct');
  }

  async updateProduct(
    id: string,
    input: UpdateProductInput,
  ): Promise<Product> {
    throw new Error('TODO(reto): updateProduct');
  }

  async deleteProduct(id: string): Promise<void> {
    throw new Error('TODO(reto): deleteProduct');
  }

  private async readAllProducts(): Promise<Product[]> {
    throw new Error('TODO(reto): readAllProducts');
  }

  private async findProductById(id: string): Promise<Product | null> {
    throw new Error('TODO(reto): findProductById');
  }

  private async persistNewProduct(product: Product): Promise<Product> {
    throw new Error('TODO(reto): persistNewProduct');
  }

  private async persistUpdate(product: Product): Promise<Product> {
    throw new Error('TODO(reto): persistUpdate');
  }

  private async removeById(id: string): Promise<void> {
    throw new Error('TODO(reto): removeById');
  }

  private async ensureNameIsAvailable(
    name: string,
    excludedId?: string,
  ): Promise<void> {
    throw new Error('TODO(reto): ensureNameIsAvailable');
  }

  private generateId(): string {
    throw new Error('TODO(reto): generateId');
  }
}

function normalizeProductName(name: string): string {
  return name.trim().toLowerCase();
}