export type RuntimeEnvironment = "development" | "test" | "production";

export interface EnvConfig {
  readonly port: number;
  readonly nodeEnv: RuntimeEnvironment;
  readonly environment: RuntimeEnvironment;
  readonly maxPageSize: number;
}

export const DEFAULT_HTTP_PORT = 3000;
export const DEFAULT_MAX_PAGE_SIZE = 100;
export const HARD_MAX_PAGE_SIZE = 100;

const VALID_ENVIRONMENTS: readonly RuntimeEnvironment[] = [
  "development",
  "test",
  "production",
];

function readVariable(
  source: NodeJS.ProcessEnv,
  name: string,
): string | undefined {
  const rawValue = source[name];

  if (rawValue === undefined) {
    return undefined;
  }

  const trimmedValue = rawValue.trim();
  return trimmedValue.length > 0 ? trimmedValue : undefined;
}

function parseInteger(
  rawValue: string | undefined,
  variableName: string,
  defaultValue: number,
  minimum: number,
  maximum: number,
): number {
  if (rawValue === undefined) {
    return defaultValue;
  }

  const parsedValue = Number(rawValue);

  if (
    !Number.isInteger(parsedValue) ||
    parsedValue < minimum ||
    parsedValue > maximum
  ) {
    throw new Error(
      `${variableName} must be an integer between ${minimum} and ${maximum}. Received: ${rawValue}`,
    );
  }

  return parsedValue;
}

function parseRuntimeEnvironment(
  rawValue: string | undefined,
): RuntimeEnvironment {
  if (rawValue === undefined) {
    return "development";
  }

  const normalizedValue = rawValue.toLowerCase();

  if (
    !VALID_ENVIRONMENTS.includes(normalizedValue as RuntimeEnvironment)
  ) {
    throw new Error(
      `NODE_ENV must be one of: ${VALID_ENVIRONMENTS.join(", ")}. Received: ${rawValue}`,
    );
  }

  return normalizedValue as RuntimeEnvironment;
}

// La configuracion se valida una sola vez al arrancar para que un valor invalido
// detenga el proceso antes de que el servidor empiece a aceptar peticiones.
export function loadEnvConfig(
  source: NodeJS.ProcessEnv = process.env,
): EnvConfig {
  const port = parseInteger(
    readVariable(source, "PORT"),
    "PORT",
    DEFAULT_HTTP_PORT,
    1,
    65_535,
  );
  const nodeEnv = parseRuntimeEnvironment(
    readVariable(source, "NODE_ENV") ?? readVariable(source, "APP_ENV"),
  );
  const maxPageSize = parseInteger(
    readVariable(source, "MAX_PAGE_SIZE"),
    "MAX_PAGE_SIZE",
    DEFAULT_MAX_PAGE_SIZE,
    1,
    HARD_MAX_PAGE_SIZE,
  );

  return Object.freeze({
    port,
    nodeEnv,
    environment: nodeEnv,
    maxPageSize,
  });
}

export const loadEnvironment = loadEnvConfig;
export const loadEnv = loadEnvConfig;

export const env: EnvConfig = loadEnvConfig();
export const config: EnvConfig = env;