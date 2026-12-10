import type {
  NextFunction,
  Request,
  RequestHandler,
  Response,
} from "express";

export type AsyncController = (
  request: Request,
  response: Response,
  next: NextFunction,
) => Promise<unknown>;

/**
 * Adapta un controlador asíncrono al contrato que Express 4 sabe supervisar.
 *
 * Express 4 no observa la promesa devuelta por un controlador. Este adaptador
 * espera su resolución y entrega cualquier rechazo al middleware global
 * mediante next(error). La ejecución dentro de la cadena de promesas también
 * captura excepciones síncronas lanzadas antes del primer await.
 */
export function asyncHandler(controller: AsyncController): RequestHandler {
  return function handleAsyncController(
    request: Request,
    response: Response,
    next: NextFunction,
  ): void {
    void Promise.resolve()
      .then(() => controller(request, response, next))
      .catch((error: unknown) => {
        next(error);
      });
  };
}

export default asyncHandler;