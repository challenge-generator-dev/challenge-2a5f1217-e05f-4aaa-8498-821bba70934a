// TODO(reto): archivo stubbeado; implementa los cuerpos.
import type { Request, Response } from "express";
import type { CreateProductInput } from "../../core/models/create-product-input";
import type { Product } from "../../core/models/product";
import type { ProductPage } from "../../core/models/product-page";
import type { UpdateProductInput } from "../../core/models/update-product-input";
import { ProductCatalogService } from "../../core/services/product-catalog.service";
import { ProductListPager } from "../../core/services/product-list.pager";
import { ProductRequestValidator } from "../../core/validation/product-request.validator";

const DEFAULT_PAGE = 1;
const DEFAULT_PAGE_SIZE = 20;
const PRODUCT_RESOURCE_BASE_PATH = "/api/v1/products";

// Dependencias del adaptador HTTP. Cada pieza llega ya construida desde el
// punto de composicion; el controlador solo las consume, nunca las redefine.
export interface ProductControllerDependencies {
  readonly productCatalogService: ProductCatalogService;
  readonly productListPager: ProductListPager;
  readonly productRequestValidator: ProductRequestValidator;
}

// Convierte un parametro de consulta en numero. Los valores que no tienen forma
// entera se devuelven como NaN para que el paginador responda con su propio
// error de validacion, igual que en el resto de la API.
function readPaginationValue(rawValue: unknown, fallback: number): number {
  if (rawValue === undefined) {
    return fallback;
  }

  if (Array.isArray(rawValue)) {
    return rawValue.length === 1
      ? readPaginationValue(rawValue[0], fallback)
      : Number.NaN;
  }

  if (typeof rawValue === "number") {
    return rawValue;
  }

  if (typeof rawValue !== "string") {
    return Number.NaN;
  }

  const trimmedValue = rawValue.trim();

  if (!/^[+-]?\d+$/.test(trimmedValue)) {
    return Number.NaN;
  }

  return Number.parseInt(trimmedValue, 10);
}

// Adaptador de entrada: traduce peticiones HTTP a llamadas del caso de uso y
// convierte los resultados en respuestas con el codigo de estado correcto.
export class ProductController {
  private readonly productCatalogService: ProductCatalogService;
  private readonly productListPager: ProductListPager;
  private readonly productRequestValidator: ProductRequestValidator;

  constructor(dependencies: ProductControllerDependencies) {
    this.productCatalogService = dependencies.productCatalogService;
    this.productListPager = dependencies.productListPager;
    this.productRequestValidator = dependencies.productRequestValidator;
  }

  public readonly listProducts = async (
    request: Request,
    response: Response,
  ): Promise<void> => {
    throw new Error('TODO(reto): listProducts');
  };

  public readonly createProduct = async (
    request: Request,
    response: Response,
  ): Promise<void> => {
    throw new Error('TODO(reto): createProduct');
  };

  public readonly getProductById = async (
    request: Request,
    response: Response,
  ): Promise<void> => {
    const product: Product =
      await this.productCatalogService.getProductById(request.params.id);

    response.status(200).json(product);
  };

  public readonly updateProduct = async (
    request: Request,
    response: Response,
  ): Promise<void> => {
    const input: UpdateProductInput =
      this.productRequestValidator.validateUpdatePayload(request.body);
    const product: Product = await this.productCatalogService.updateProduct(
      request.params.id,
      input,
    );

    response.status(200).json(product);
  };

  public readonly deleteProduct = async (
    request: Request,
    response: Response,
  ): Promise<void> => {
    await this.productCatalogService.deleteProduct(request.params.id);

    response.status(204).send();
  };
}

export default ProductController;