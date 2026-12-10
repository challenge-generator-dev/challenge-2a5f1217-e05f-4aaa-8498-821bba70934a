import { ProductErrorMapper } from "../core/errors/product-error.mapper";
import { ValidationError } from "../core/errors/validation.error";
import { ProductRequestValidator } from "../core/validation/product-request.validator";

type ValidationErrorFactory = new (...args: unknown[]) => ValidationError;

function readErrorCode(error: unknown): unknown {
  if (typeof error !== "object" || error === null || !("code" in error)) {
    return undefined;
  }

  return (error as { code?: unknown }).code;
}

function captureError(action: () => unknown): unknown {
  try {
    action();
  } catch (error) {
    return error;
  }

  throw new Error("Expected the action to throw an error.");
}

function createValidationError(code: string, message: string): ValidationError {
  const ErrorType = ValidationError as unknown as ValidationErrorFactory;
  const attempts: unknown[][] = [
    [code, message, []],
    [message, code, []],
    [code, message],
    [message, code],
    [{ code, message, details: [] }],
  ];

  for (const args of attempts) {
    try {
      const candidate = new ErrorType(...args);

      if (readErrorCode(candidate) === code) {
        return candidate;
      }
    } catch {
      // Se intenta la siguiente forma de construcción soportada.
    }
  }

  return new ErrorType(code, message, []);
}

describe("ProductRequestValidator", () => {
  const validator = new ProductRequestValidator();

  it("accepts and normalizes a valid product", () => {
    const payload = {
      name: "  Keyboard  ",
      price: 25.5,
      stock: 8,
    };
    const originalPayload = { ...payload };

    const result = validator.validateCreatePayload(payload);

    expect(result).toEqual({
      name: "Keyboard",
      price: 25.5,
      stock: 8,
    });
    expect(payload).toEqual(originalPayload);
  });

  it("rejects a blank product name", () => {
    const error = captureError(() =>
      validator.validateCreatePayload({
        name: "   ",
        price: 25.5,
        stock: 8,
      }),
    );

    expect(error).toBeInstanceOf(ValidationError);
    expect(readErrorCode(error)).toBe("INVALID_PRODUCT_NAME");
  });

  it("rejects a negative product price", () => {
    const error = captureError(() =>
      validator.validateCreatePayload({
        name: "Keyboard",
        price: -1,
        stock: 8,
      }),
    );

    expect(error).toBeInstanceOf(ValidationError);
    expect(readErrorCode(error)).toBe("INVALID_PRODUCT_PRICE");
  });

  it("rejects unknown product fields", () => {
    const error = captureError(() =>
      validator.validateCreatePayload({
        name: "Keyboard",
        price: 25.5,
        stock: 8,
        isAdmin: true,
      }),
    );

    expect(error).toBeInstanceOf(ValidationError);
    expect(readErrorCode(error)).toBe("INVALID_PRODUCT_PAYLOAD");
  });
});

describe("ProductErrorMapper", () => {
  const mapper = new ProductErrorMapper();

  it("maps validation errors to 400", () => {
    const validationError = createValidationError(
      "INVALID_PRODUCT_NAME",
      "Product name is invalid.",
    );

    const response = mapper.toHttpError(validationError);

    expect(response.status).toBe(400);
    expect(response.code).toBe("INVALID_PRODUCT_NAME");
    expect(response.message).toBe("Product name is invalid.");
  });

  it("maps malformed JSON to 400", () => {
    const syntaxError = new SyntaxError("Unexpected token in JSON body.");
    Object.assign(syntaxError, { type: "entity.parse.failed" });

    const response = mapper.toHttpError(syntaxError);

    expect(response.status).toBe(400);
    expect(response.code).toBe("INVALID_JSON");
  });

  it("maps unknown failures to a safe 500", () => {
    const internalError = new Error(
      "Sensitive database password=secret at /srv/catalog/repository.ts",
    );

    const response = mapper.toHttpError(internalError);
    const serializedResponse = JSON.stringify(response);

    expect(response.status).toBe(500);
    expect(response.code).toBe("INTERNAL_ERROR");
    expect(serializedResponse).not.toContain("Sensitive database");
    expect(serializedResponse).not.toContain("password=secret");
    expect(response).not.toHaveProperty("stack");
  });
});