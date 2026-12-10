// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { DuplicateProductNameError } from "./duplicate-product-name.error";
import { ProductNotFoundError } from "./product-not-found.error";
import { ValidationError } from "./validation.error";
import {
  createHttpErrorResponse,
  type HttpErrorResponse,
} from "../models/http-error-response";

const MALFORMED_JSON_ERROR_TYPE = "entity.parse.failed";

export class ProductErrorMapper {
  toHttpError(error: unknown): HttpErrorResponse {
    throw new Error('TODO(reto): toHttpError');
  }
}

function isMalformedJsonError(error: unknown): boolean {
  return (
    error instanceof SyntaxError &&
    readProperty(error, "type") === MALFORMED_JSON_ERROR_TYPE
  );
}

function readDetails(error: unknown): string[] | undefined {
  const value = readProperty(error, "details");

  if (!Array.isArray(value)) {
    return undefined;
  }

  const details = value.filter(
    (detail): detail is string => typeof detail === "string",
  );

  return details.length > 0 ? details : undefined;
}

function readTextProperty(
  value: unknown,
  property: string,
): string | undefined {
  const candidate = readProperty(value, property);

  return typeof candidate === "string" && candidate.trim().length > 0
    ? candidate
    : undefined;
}

function readProperty(value: unknown, property: string): unknown {
  if (typeof value !== "object" || value === null) {
    return undefined;
  }

  return (value as Record<string, unknown>)[property];
}