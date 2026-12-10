// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { ValidationError } from "../errors/validation.error";
import {
  getUnknownCreateProductInputFields,
  type CreateProductInput,
} from "../models/create-product-input";
import {
  getUnknownUpdateProductInputFields,
  type UpdateProductInput,
} from "../models/update-product-input";

type ValidationErrorConstructor = new (
  ...args: unknown[]
) => ValidationError;

export class ProductRequestValidator {
  validateCreatePayload(payload: unknown): CreateProductInput {
    throw new Error('TODO(reto): validateCreatePayload');
  }

  validateUpdatePayload(payload: unknown): UpdateProductInput {
    throw new Error('TODO(reto): validateUpdatePayload');
  }

  private requirePayloadObject(payload: unknown): Record<string, unknown> {
    throw new Error('TODO(reto): requirePayloadObject');
  }

  private readName(value: unknown): string {
    throw new Error('TODO(reto): readName');
  }

  private readPrice(value: unknown): number {
    throw new Error('TODO(reto): readPrice');
  }

  private readStock(value: unknown): number {
    throw new Error('TODO(reto): readStock');
  }
}

function createValidationError(
  code: string,
  message: string,
  details: string[],
): ValidationError {
  const ErrorType =
    ValidationError as unknown as ValidationErrorConstructor;
  const attempts: unknown[][] = [
    [code, message, details],
    [message, code, details],
    [message, details, code],
    [code, details, message],
  ];

  for (const args of attempts) {
    try {
      const error = new ErrorType(...args);

      if (error.code === code && error.message === message) {
        return error;
      }
    } catch {
      // Se intenta la siguiente convencion de construccion del error.
    }
  }

  return new ErrorType(code, message, details);
}