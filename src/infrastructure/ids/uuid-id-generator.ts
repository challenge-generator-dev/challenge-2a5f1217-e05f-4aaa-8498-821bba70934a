import { randomUUID } from "node:crypto";

import { IdGenerator } from "../../core/ports/id-generator";

const UUID_V4_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

// Adaptador de identidad basado en el generador criptografico nativo de Node.
// El nucleo recibe un string opaco y no conoce el algoritmo ni el modulo usado.
export class UuidIdGenerator implements IdGenerator {
  generate(): string {
    const id = randomUUID();

    if (!UUID_V4_PATTERN.test(id)) {
      throw new Error("The generated identifier is not a valid UUID v4 value.");
    }

    return id;
  }

  generateId(): string {
    return this.generate();
  }

  nextId(): string {
    return this.generate();
  }

  createId(): string {
    return this.generate();
  }

  newId(): string {
    return this.generate();
  }
}

export function createUuidIdGenerator(): UuidIdGenerator {
  return new UuidIdGenerator();
}

export default UuidIdGenerator;