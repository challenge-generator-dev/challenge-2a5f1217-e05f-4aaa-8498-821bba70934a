// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { ValidationError } from "../errors/validation.error";
import type { Product } from "../models/product";
import {
  createProductPage,
  type ProductPage,
} from "../models/product-page";

const DEFAULT_PAGE = 1;
const DEFAULT_PAGE_SIZE = 20;
const DEFAULT_MAX_PAGE_SIZE = 100;

type ValidationErrorFactory = new (...args: unknown[]) => ValidationError;

export class ProductListPager {
  private readonly maxPageSize: number;

  constructor(maxPageSize: number = DEFAULT_MAX_PAGE_SIZE) {
    if (!Number.isInteger(maxPageSize) || maxPageSize < 1) {
      throw new RangeError("maxPageSize must be a positive integer.");
    }

    this.maxPageSize = maxPageSize;
  }

  paginate(
    products: Product[],
    page: number = DEFAULT_PAGE,
    pageSize: number = DEFAULT_PAGE_SIZE,
  ): ProductPage {
    throw new Error('TODO(reto): paginate');
  }
}

function getPaginationErrors(page: number, pageSize: number): string[] {
  const details: string[] = [];

  if (!Number.isInteger(page) || page < 1) {
    details.push("page must be a positive integer.");
  }

  if (!Number.isInteger(pageSize) || pageSize < 1) {
    details.push("pageSize must be a positive integer.");
  }

  return details;
}

function compareText(left: string, right: string): number {
  if (left === right) {
    return 0;
  }

  return left < right ? -1 : 1;
}

function createInvalidPaginationError(details: string[]): ValidationError {
  const code = "INVALID_PAGINATION";
  const message = "Pagination parameters must be positive integers.";
  const ErrorType = ValidationError as unknown as ValidationErrorFactory;
  const attempts: unknown[][] = [
    [code, message, details],
    [message, code, details],
    [code, message],
    [message, code],
    [{ code, message, details }],
  ];

  for (const args of attempts) {
    try {
      const candidate = new ErrorType(...args);

      if (readProperty(candidate, "code") === code) {
        return candidate;
      }
    } catch {
      // Se intenta la siguiente forma de construcción soportada.
    }
  }

  return new ErrorType(code, message, details);
}

function readProperty(value: unknown, property: string): unknown {
  if (typeof value !== "object" || value === null) {
    return undefined;
  }

  return (value as Record<string, unknown>)[property];
}