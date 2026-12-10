// El cuerpo de error es deliberadamente pequeno: status permite reflejar la
// respuesta HTTP, code habilita decisiones del cliente y details solo transporta
// mensajes seguros orientados a campos o reglas de entrada.
export interface HttpErrorResponse {
  status: number;
  code: string;
  message: string;
  details?: string[];
}

export function createHttpErrorResponse(
  status: number,
  code: string,
  message: string,
  details?: readonly string[],
): HttpErrorResponse {
  const safeDetails = details ? [...details] : [];

  return {
    status,
    code,
    message,
    ...(safeDetails.length > 0 ? { details: safeDetails } : {}),
  };
}

export function isHttpErrorResponse(
  value: unknown,
): value is HttpErrorResponse {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    return false;
  }

  const candidate = value as Record<string, unknown>;
  const hasValidDetails =
    candidate.details === undefined ||
    (Array.isArray(candidate.details) &&
      candidate.details.every((detail) => typeof detail === "string"));

  return (
    typeof candidate.status === "number" &&
    Number.isInteger(candidate.status) &&
    typeof candidate.code === "string" &&
    typeof candidate.message === "string" &&
    hasValidDetails
  );
}