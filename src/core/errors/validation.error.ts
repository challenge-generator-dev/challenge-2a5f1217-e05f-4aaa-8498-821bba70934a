// Error de dominio para entradas que incumplen el contrato del catálogo.
// No conoce Express: expone un código público, un estado HTTP sugerido y los detalles por campo.

export interface ValidationErrorDetailSource {
  details?: readonly string[];
}

export interface ValidationErrorResponse {
  status: number;
  code: string;
  message: string;
  details?: string[];
}

export class ValidationError extends Error {
  readonly status: number = 400;
  readonly statusCode: number = 400;
  readonly code: string;
  readonly details: string[];

  constructor(
    code: string,
    message: string,
    details?: readonly string[] | ValidationErrorDetailSource,
  ) {
    super(message);
    this.name = "ValidationError";
    this.code = code;
    this.details = ValidationError.normalizeDetails(details);
    Object.setPrototypeOf(this, new.target.prototype);

    if (typeof Error.captureStackTrace === "function") {
      Error.captureStackTrace(this, new.target);
    }
  }

  static normalizeDetails(
    details?: readonly string[] | ValidationErrorDetailSource,
  ): string[] {
    let candidate: readonly string[] = [];

    if (ValidationError.isDetailList(details)) {
      candidate = details;
    } else if (ValidationError.isDetailSource(details)) {
      const nested: unknown = details.details;
      candidate = Array.isArray(nested) ? (nested as readonly string[]) : [];
    }

    return candidate.filter(
      (detail): detail is string =>
        typeof detail === "string" && detail.trim().length > 0,
    );
  }

  private static isDetailList(value: unknown): value is readonly string[] {
    return Array.isArray(value);
  }

  private static isDetailSource(value: unknown): value is ValidationErrorDetailSource {
    return typeof value === "object" && value !== null && !Array.isArray(value);
  }

  hasDetails(): boolean {
    return this.details.length > 0;
  }

  toResponse(): ValidationErrorResponse {
    return {
      status: this.status,
      code: this.code,
      message: this.message,
      ...(this.details.length > 0 ? { details: [...this.details] } : {}),
    };
  }
}