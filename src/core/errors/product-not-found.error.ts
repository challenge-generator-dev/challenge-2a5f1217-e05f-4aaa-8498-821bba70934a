// Error de dominio para consultas, actualizaciones o eliminaciones de un
// producto inexistente. Conserva el identificador para trazabilidad segura.

export const PRODUCT_NOT_FOUND_CODE = "PRODUCT_NOT_FOUND";

export interface ProductNotFoundResponse {
  status: number;
  code: string;
  message: string;
  details?: string[];
}

export class ProductNotFoundError extends Error {
  readonly status: number = 404;
  readonly statusCode: number = 404;
  readonly code: string = PRODUCT_NOT_FOUND_CODE;
  readonly productId: string;
  readonly details: string[];

  constructor(
    productId: string,
    message?: string,
    details?: readonly string[],
  ) {
    const safeId = typeof productId === "string" ? productId.trim() : "";
    const resolvedMessage =
      message ??
      (safeId.length > 0
        ? `Product with id "${safeId}" was not found.`
        : "The requested product was not found.");

    super(resolvedMessage);
    this.name = "ProductNotFoundError";
    this.productId = safeId;
    this.details = ProductNotFoundError.normalizeDetails(details);
    Object.setPrototypeOf(this, new.target.prototype);

    if (typeof Error.captureStackTrace === "function") {
      Error.captureStackTrace(this, new.target);
    }
  }

  static normalizeDetails(details?: readonly string[]): string[] {
    if (!Array.isArray(details)) {
      return [];
    }

    return details.filter(
      (detail): detail is string =>
        typeof detail === "string" && detail.trim().length > 0,
    );
  }

  toResponse(): ProductNotFoundResponse {
    return {
      status: this.status,
      code: this.code,
      message: this.message,
      ...(this.details.length > 0 ? { details: [...this.details] } : {}),
    };
  }
}