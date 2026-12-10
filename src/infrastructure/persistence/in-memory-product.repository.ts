// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { copyProduct, type Product } from "../../core/models/product";
import type { ProductRepository } from "../../core/ports/product-repository";

export class InMemoryProductRepository implements ProductRepository {
  private readonly products = new Map<string, Product>();

  async list(): Promise<Product[]> {
    throw new Error('TODO(reto): list');
  }

  async findAll(): Promise<Product[]> {
    throw new Error('TODO(reto): findAll');
  }

  async findById(id: string): Promise<any> {
    throw new Error('TODO(reto): findById');
  }

  async getById(id: string): Promise<any> {
    throw new Error('TODO(reto): getById');
  }

  async findByName(name: string): Promise<any> {
    throw new Error('TODO(reto): findByName');
  }

  async existsByName(name: string): Promise<boolean> {
    throw new Error('TODO(reto): existsByName');
  }

  async save(product: Product): Promise<Product> {
    throw new Error('TODO(reto): save');
  }

  async update(
    productOrId: Product | string,
    maybeProduct?: Product,
  ): Promise<any> {
    throw new Error('TODO(reto): update');
  }

  async updateById(id: string, product: Product): Promise<any> {
    throw new Error('TODO(reto): updateById');
  }

  async deleteById(id: string): Promise<any> {
    throw new Error('TODO(reto): deleteById');
  }

  async delete(id: string): Promise<any> {
    throw new Error('TODO(reto): delete');
  }

  async remove(id: string): Promise<any> {
    throw new Error('TODO(reto): remove');
  }

  async removeById(id: string): Promise<any> {
    throw new Error('TODO(reto): removeById');
  }

  count(): any {
    throw new Error('TODO(reto): count');
  }

  clear(): any {
    throw new Error('TODO(reto): clear');
  }
}

function normalizeProductName(name: string): string {
  return name.trim().toLowerCase();
}