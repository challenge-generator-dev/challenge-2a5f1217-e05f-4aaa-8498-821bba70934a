import type {
  ErrorRequestHandler,
  NextFunction,
  Request,
  Response,
} from "express";
import { ProductErrorMapper } from "../../core/errors/product-error.mapper";
import type { HttpErrorResponse } from "../../core/models/http-error-response";

export type ErrorLogger = (error: unknown, request: Request) => void;

function defaultErrorLogger(error: unknown, request: Request): void {
  const method = request.method ?? "UNKNOWN";
  const path = request.originalUrl || request.url || "UNKNOWN";

  // El detalle queda en el registro del servidor; el cuerpo publico lo define
  // exclusivamente ProductErrorMapper.
  console.error(`[http-error] ${method} ${path}`, error);
}

function isProductErrorMapper(value: unknown): value is ProductErrorMapper {
  if (value instanceof ProductErrorMapper) {
    return true;
  }

  if (typeof value !== "object" || value === null) {
    return false;
  }

  return (
    typeof (value as { toHttpError?: unknown }).toHttpError === "function"
  );
}

export function createGlobalErrorHandler(
  productErrorMapper: ProductErrorMapper = new ProductErrorMapper(),
  errorLogger: ErrorLogger = defaultErrorLogger,
): ErrorRequestHandler {
  return function globalErrorMiddleware(
    error: unknown,
    request: Request,
    response: Response,
    next: NextFunction,
  ): void {
    if (response.headersSent) {
      next(error);
      return;
    }

    try {
      errorLogger(error, request);
    } catch {
      // Una falla del logger no debe impedir que el cliente reciba una
      // respuesta HTTP controlada.
    }

    const httpError: HttpErrorResponse =
      productErrorMapper.toHttpError(error);

    response.status(httpError.status).json(httpError);
  };
}

let defaultGlobalErrorHandler: ErrorRequestHandler | undefined;

function getDefaultGlobalErrorHandler(): ErrorRequestHandler {
  if (!defaultGlobalErrorHandler) {
    defaultGlobalErrorHandler = createGlobalErrorHandler();
  }

  return defaultGlobalErrorHandler;
}

export function globalErrorHandler(
  productErrorMapper?: ProductErrorMapper,
): ErrorRequestHandler;
export function globalErrorHandler(
  error: unknown,
  request: Request,
  response: Response,
  next: NextFunction,
): void;
export function globalErrorHandler(
  errorOrMapper?: unknown,
  request?: Request,
  response?: Response,
  next?: NextFunction,
): ErrorRequestHandler | void {
  const isFactoryInvocation =
    request === undefined && response === undefined && next === undefined;

  if (isFactoryInvocation) {
    if (isProductErrorMapper(errorOrMapper)) {
      return createGlobalErrorHandler(errorOrMapper);
    }

    return getDefaultGlobalErrorHandler();
  }

  getDefaultGlobalErrorHandler()(
    errorOrMapper,
    request as Request,
    response as Response,
    next as NextFunction,
  );
}

export const errorHandler = globalErrorHandler;
export const createErrorHandler = createGlobalErrorHandler;

export default globalErrorHandler;