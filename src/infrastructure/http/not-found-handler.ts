import type { NextFunction, Request, Response } from "express";

import {
  createHttpErrorResponse,
  type HttpErrorResponse,
} from "../../core/models/http-error-response";

export const ROUTE_NOT_FOUND_CODE = "ROUTE_NOT_FOUND";

const ROUTE_NOT_FOUND_STATUS = 404;
const UNKNOWN_METHOD = "UNKNOWN";
const ROOT_REQUEST_TARGET = "/";

export type NotFoundRequestHandler = (
  request: Request,
  response: Response,
  next: NextFunction,
) => void;

export function buildRouteNotFoundResponse(
  method: string,
  requestTarget: string,
): HttpErrorResponse {
  const normalizedMethod = method.trim().toUpperCase() || UNKNOWN_METHOD;
  const normalizedTarget = requestTarget.trim() || ROOT_REQUEST_TARGET;

  return createHttpErrorResponse(
    ROUTE_NOT_FOUND_STATUS,
    ROUTE_NOT_FOUND_CODE,
    `Cannot ${normalizedMethod} ${normalizedTarget}`,
  );
}

export const notFoundHandler: NotFoundRequestHandler = (
  request,
  response,
  _next,
) => {
  const requestTarget = request.originalUrl || request.url || ROOT_REQUEST_TARGET;
  const body = buildRouteNotFoundResponse(request.method, requestTarget);

  response.status(ROUTE_NOT_FOUND_STATUS).json(body);
};

export function createNotFoundHandler(): NotFoundRequestHandler {
  return notFoundHandler;
}

export default notFoundHandler;