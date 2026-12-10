// Conflicto de unicidad del nombre de producto. El nucleo lo lanza sin decidir
// todavia como se serializa; el adaptador HTTP puede mapearlo a estado 409.

export const DUPLICATE_PRODUCT_NAME_CODE = "DUPLICATE_PRODUCT_NAME";

export interface DuplicateProductNameResponse {
  status: number;
  code: string;
  message: string;
  details?: string[];
}

export class DuplicateProductNameError extends Error {
  readonly status: number = 409;
  readonly statusCode: number = 409;
  readonly code: string = DUPLICATE_PRODUCT_NAME_CODE;
  readonly productName: string;
  readonly details: string[];

  constructor(
    productName: string,
    message?: string,
    details?: readonly string[],
  ) {
    const safeName = typeof productName === "string" ? productName.trim() : "";
    const resolvedMessage =
      message ??
      (safeName.length > 0
        ? `A product with name "${safeName}" already exists.`
        : "A product with the same name already exists.");

    super(resolvedMessage);
    this.name = "DuplicateProductNameError";
    this.productName = safeName;
    this.details = DuplicateProductNameError.normalizeDetails(details);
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

  toResponse(): DuplicateProductNameResponse {
    return {
      status: this.status,
      code: this.code,
      message: this.message,
      ...(this.details.length > 0 ? { details: [...this.details] } : {}),
    };
  }
}