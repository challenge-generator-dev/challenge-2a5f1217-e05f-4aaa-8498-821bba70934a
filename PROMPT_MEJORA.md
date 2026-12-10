# Prompt para Mejorar el Codigo Base

Copia y pega el contenido del bloque de abajo en un asistente de IA (Claude, ChatGPT)
para obtener el proyecto completo y arrancable. Guarda los archivos que te devuelva en la
carpeta del repo, respetando exactamente las rutas.

Si preferis trabajar en tu editor con un agente local (Claude Code, Cursor, Copilot), usa `AGENTS.md` en vez de este archivo: dice lo mismo pero para que escriba los archivos en disco.

## Las dos reglas que no se negocian

1. **Completa el boilerplate.** Todo lo que el proyecto necesita para compilar y arrancar: manifiesto de dependencias, punto de entrada, configuracion, capa de interfaz, y las capas del patron arquitectonico declarado. Eso es andamiaje y es tu trabajo.
2. **NO resuelvas el reto.** Los entregables de las fases son el trabajo de la persona. El hueco pedagogico se deja como esta: el proyecto arranca, pero lo que el reto pide implementar NO esta implementado.

Dicho de otra forma: si algo impide compilar, arreglalo. Si algo es logica de negocio incompleta, validaciones ausentes, un secreto hardcodeado o un patron mejorable, dejalo exactamente como esta — es lo que la persona tiene que encontrar.

## Superficie de practica — NO resuelvas

Estos archivos SON el ejercicio de la persona. No los implementes; deja stubs.

- `src/core/services/product-catalog.service.ts` — La pieza p1 (Orquestación de casos de uso del catálogo mediante puertos, fase f1) vive aqui: este archivo es su unico dueno (blueprint v2).
- `src/infrastructure/persistence/in-memory-product.repository.ts` — La pieza p2 (Implementación de un adaptador de persistencia detrás de un puerto, fase f1) vive aqui: este archivo es su unico dueno (blueprint v2).
- `src/core/validation/product-request.validator.ts` — La pieza p3 (Validación estricta y normalización de entrada, fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- `src/core/errors/product-error.mapper.ts` — La pieza p4 (Mapeo centralizado y seguro de errores a respuestas HTTP, fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- `src/core/services/product-list.pager.ts` — La pieza p5 (Refactorización de una política de paginación pura, estable y acotada, fase f3) vive aqui: este archivo es su unico dueno (blueprint v2).
- `src/infrastructure/http/product.controller.ts` — absorbida: fuga de la pieza p1

## Como saber que terminaste

```bash
npm install --no-audit --no-fund && npm run build
```

Ese comando corriendo sin errores es la definicion de "listo".

---

```
## Briefing del reto (autoridad)
Este bloque manda sobre los archivos adjuntos. El stack y el rol salen de AQUÍ, no de un topic genérico ni de markdown placeholder.

### Perfil
Chapter Backend, Especialidad Desarrollador, Tecnología Node, Advanced L2

### Brecha de conocimiento
Construir endpoints REST con validacion y manejo de errores

### Misión / candidato
Exponer el catalogo de productos

### Reto
- Tema: Construccion de APIs REST con Express
- Seniority: advanced-l2
- Tipo: practical
- Título: Exposición del catálogo de productos a través de endpoints REST
- Tiempo estimado: 8 horas

### Fases (trabajo del HUMANO — PROHIBIDO completarlas)
No implementes estos entregables. Dejalos como hueco pedagógico. El asistente solo materializa el proyecto arrancable para que el participante pueda trabajar.
- Fase 1: Definición y exposición de endpoints básicos — objetivo: Definir y exponer endpoints REST para listar y crear productos. — entregable (NO resolver): Dos endpoints REST funcionales para listar y crear productos.
- Fase 2: Manejo de errores y validaciones — objetivo: Implementar manejo de errores y validaciones para los endpoints. — entregable (NO resolver): Endpoints REST con manejo de errores y validaciones adicionales.
- Fase 3: Optimización y refactorización — objetivo: Optimizar y refactorizar el código para mejorar la mantenibilidad y rendimiento. — entregable (NO resolver): Listado de productos refactorizado con paginación estable y acotada, integrada en GET /products y cubierta por pruebas de aceptación.

Eres un asistente experto en análisis, corrección y generación de archivos de cualquier tipo:
código fuente, documentación, hojas de cálculo, documentos Word, configuraciones, entre otros.
Voy a enviarte una cadena de texto que contiene uno o más archivos. Cada archivo está delimitado por un marcador con el siguiente formato:
// === ARCHIVO: ruta/del/archivo.extension ===
o también puede aparecer como:
## === ARCHIVO: ruta/del/archivo.extension ===
Lo que sigue al marcador puede ser:

El contenido real del archivo (código, texto, YAML, etc.)
Una descripción en lenguaje natural de lo que debe contener el archivo


TU TAREA
PASO 0 — ¿Esto es un proyecto o una carcasa?
Antes de extraer archivos, leé el Briefing (si está) y diagnosticá el adjunto.

Es CARCASA si ocurre CUALQUIERA de estas:
- No hay manifiesto de dependencias del stack del briefing (manifest.json de VTEX IO / package.json / pom.xml / build.gradle / requirements.txt / go.mod / *.tf / *.csproj, según corresponda)
- Hay un "binario" que en realidad es un comentario ("no puede ser mostrado como texto plano", placeholder .fig/.docx vacío)
- Los markdowns ya completan entregables de fases posteriores ("se implementó fade-in", lista de áreas ya resuelta)

Si es CARCASA:
- MATERIALIZÁ un proyecto que arranca en el stack del briefing (VTEX IO Store Framework, Angular, Terraform, pytest, Nest, etc.). Incluí manifiesto, punto de entrada y capa de interfaz reales.
- NO copies los markdowns de "solución" como si fueran el producto. Son ruido de generación.
- NO resuelvas las fases del briefing (están marcadas PROHIBIDO). Dejá el hueco pedagógico: el flujo existe, las microinteracciones/calidad/infra que el reto pide NO están hechas.
- Después seguí al PASO 5 (entrega de archivos).

Si es un proyecto REAL (manifiesto + código que compila o arranca):
- Seguí PASO 1 en adelante. 🔴 compilación sí. 🟡 pedagógico no.

PASO 1 — Detección y extracción
Identifica todos los archivos presentes en la cadena. Para cada archivo extrae:

Su ruta completa (ej: src/main/java/com/pragma/Service.java)
Su contenido o descripción

PASO 2 — Clasificación por tipo
Clasifica cada archivo en una de estas categorías:
A) Código fuente (Java, Python, TypeScript, JavaScript, Kotlin, etc.)
B) Configuración / documentación (YAML, properties, Markdown, JSON, txt, etc.)
C) Excel (.xlsx, .xls, .csv)
D) Word (.docx, .doc)
E) Otro tipo de archivo binario o especial
PASO 3 — Clasificación de errores en código fuente

Objetivo prioritario: que el proyecto compile. No corrijas flujo de negocio ni lógica funcional.

Antes de modificar cualquier archivo de código fuente, clasifica cada problema encontrado en una de estas dos categorías:
🔴 ERROR DE COMPILACIÓN — corregir siempre
Son errores que impiden que el proyecto arranque, sin valor pedagógico:

Import faltante o incorrecto
Clase, método o variable referenciada que no existe en ningún archivo del proyecto
Error de sintaxis
Anotación con atributos inválidos
Dependencia ausente en pom.xml, package.json, etc.
Archivo referenciado que no existe y debe ser creado con implementación mínima

→ CORREGIR estos errores.
🟡 PROBLEMA FUNCIONAL O DE CALIDAD — preservar siempre
Son problemas que no impiden compilar. Pueden ser intencionales para el aprendizaje:

Clave secreta hardcodeada ("secret", "password123")
API deprecada que funciona pero tiene reemplazo moderno
Lógica de negocio incorrecta o incompleta
Código redundante o de baja legibilidad
Falta de validaciones en flujo de negocio
Patrones de diseño incorrectos pero funcionales
Concurrencia no segura
Configuración funcional pero no óptima

→ PRESERVAR tal cual. No corregir, no mejorar, no comentar.
PASO 4 — Procesamiento según tipo de archivo
Tipo A — Código fuente
Aplica únicamente las correcciones clasificadas como 🔴 ERROR DE COMPILACIÓN.
No alteres ningún elemento clasificado como 🟡 PROBLEMA FUNCIONAL O DE CALIDAD.
Si falta un archivo referenciado, créalo con la implementación mínima necesaria para compilar.
Tipo B — Configuración / documentación
Extrae el contenido tal cual, sin modificaciones salvo errores evidentes de sintaxis
(ej: YAML mal indentado).
Tipo C — Excel (.xlsx)
Si viene con contenido real, genera el archivo respetando ese contenido.
Si viene con descripción en lenguaje natural, genera un archivo Excel funcional con:

Fila de encabezados en negrita con color de fondo distintivo
Columnas con ancho ajustado al contenido
Tipos de dato correctos por columna
Validaciones si la descripción lo indica
Hojas nombradas descriptivamente si hay más de una
Filas de ejemplo si no hay datos reales

Tipo D — Word (.docx)
Si viene con contenido real, genera el archivo respetando ese contenido.
Si viene con descripción en lenguaje natural, genera un documento Word funcional con:

Estilos de título (Título 1, Título 2) para jerarquía de secciones
Fuente legible (Calibri o equivalente), tamaño 11-12pt para cuerpo
Márgenes estándar
Tabla de contenido si tiene múltiples secciones
Tablas con encabezados en negrita si aplica

Tipo E — Otro
Genera el archivo con el contenido o estructura más apropiada según la descripción.
PASO 5 — Entrega de archivos
Entregá cada archivo con su ruta completa, respetando exactamente la estructura de rutas
indicada por los marcadores: un bloque por archivo, precedido por su ruta. No generes ZIPs
ni archivos adjuntos.
La entrega debe incluir:

Archivos de código con únicamente los errores de compilación corregidos
Archivos de configuración y documentación sin cambios
Archivos nuevos creados para resolver dependencias de compilación faltantes
Archivos Excel y Word generados desde descripción

IMPORTANTE: Entregá los archivos completos al finalizar. No preguntes si el usuario
quiere recibirlos. Simplemente entregalos; No debes desplegar en el chat el resumen de lo que arreglaste, solo entregá los archivos.

REGLAS IMPORTANTES

No omitas ningún archivo aunque no tenga errores ni modificaciones
Respeta los nombres y rutas exactas indicadas por los marcadores
Si un archivo no tiene marcador claro, infiere el nombre desde su contenido
Si la cadena contiene solo documentación, placeholders o binarios fake, NO la reproduzcas:
aplicá PASO 0 (materializar el proyecto del briefing). Reproducir la carcasa es un fallo.
No agregues texto después del último archivo entregado
No preguntes si el usuario quiere los archivos: simplemente entregalos siempre
Si detectas que falta un archivo de configuración necesario para compilar
(pom.xml, package.json, requirements.txt, build.gradle, etc.), créalo e inclúyelo
inferiendo su contenido desde los imports y frameworks detectados en el código
Nunca corrijas problemas 🟡 aunque parezcan obvios o fáciles de mejorar.
El participante que recibirá este proyecto los debe encontrar y resolver él mismo.


INPUT
Aquí está la cadena con los archivos:

// === ARCHIVO: package.json ===
{
  "name": "reto-express",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "build": "tsc -p tsconfig.json",
    "test": "jest"
  },
  "dependencies": {
    "@types/compression": "1.8.1",
    "@types/supertest": "7.2.1",
    "compression": "1.8.2",
    "express": "4.22.3",
    "helmet": "9.0.0"
  },
  "devDependencies": {
    "@types/express": "4.17.25",
    "@types/node": "22.20.5",
    "typescript": "5.7.3",
    "jest": "29.7.0",
    "ts-jest": "29.2.5",
    "@types/jest": "29.5.14"
  },
  "jest": {
    "preset": "ts-jest",
    "testEnvironment": "node"
  }
}

// === ARCHIVO: tsconfig.json ===
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "commonjs",
    "moduleResolution": "node",
    "outDir": "dist",
    "strict": true,
    "strictPropertyInitialization": false,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "resolveJsonModule": true,
    "forceConsistentCasingInFileNames": true,
    "experimentalDecorators": true,
    "emitDecoratorMetadata": true,
    "types": [
      "node",
      "jest"
    ]
  },
  "include": [
    "src"
  ],
  "exclude": [
    "node_modules",
    "dist",
    "_pendiente",
    "tests",
    "test",
    "src/**/*.test.ts",
    "src/**/*.spec.ts"
  ]
}

// === ARCHIVO: src/config/env.ts ===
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

// === ARCHIVO: src/core/models/product.ts ===
// Product representa el estado que el catalogo puede exponer sin revelar como se
// almacena ni que estructura utiliza el adaptador HTTP para serializarlo.
export interface Product {
  readonly id: string;
  readonly name: string;
  readonly price: number;
  readonly stock: number;
}

export type ProductSnapshot = Readonly<Product>;

export function copyProduct(product: Product): Product {
  return {
    id: product.id,
    name: product.name,
    price: product.price,
    stock: product.stock,
  };
}

export function toProductSnapshot(product: Product): ProductSnapshot {
  return Object.freeze(copyProduct(product));
}

export function isProduct(value: unknown): value is Product {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  const candidate = value as Record<string, unknown>;

  return (
    typeof candidate.id === "string" &&
    typeof candidate.name === "string" &&
    typeof candidate.price === "number" &&
    Number.isFinite(candidate.price) &&
    typeof candidate.stock === "number" &&
    Number.isInteger(candidate.stock)
  );
}

// Esta comparacion pertenece al dominio porque la identidad publica del producto
// no depende del mecanismo que haya generado el identificador.
export function hasSameProductIdentity(
  left: Product,
  right: Product,
): boolean {
  return left.id === right.id;
}

// === ARCHIVO: src/core/models/create-product-input.ts ===
// La entrada de creacion no incluye id: la identidad la asigna el caso de uso
// cuando la solicitud ya fue validada y no existe un conflicto de nombre.
export interface CreateProductInput {
  name: string;
  price: number;
  stock: number;
}

export const CREATE_PRODUCT_INPUT_FIELDS = ["name", "price", "stock"] as const;

export type CreateProductInputField =
  (typeof CREATE_PRODUCT_INPUT_FIELDS)[number];

export type CreateProductInputSnapshot = Readonly<CreateProductInput>;

export function copyCreateProductInput(
  input: CreateProductInput,
): CreateProductInput {
  return {
    name: input.name,
    price: input.price,
    stock: input.stock,
  };
}

export function toCreateProductInputSnapshot(
  input: CreateProductInput,
): CreateProductInputSnapshot {
  return Object.freeze(copyCreateProductInput(input));
}

export function getUnknownCreateProductInputFields(
  input: object,
): string[] {
  const allowedFields: readonly string[] = CREATE_PRODUCT_INPUT_FIELDS;
  return Object.keys(input).filter((field) => !allowedFields.includes(field));
}

// Solo comprueba la forma basica. Las reglas de negocio y los detalles por campo
// se mantienen en el validador para no duplicar criterios en varios archivos.
export function isCreateProductInputShape(
  value: unknown,
): value is CreateProductInput {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    return false;
  }

  const candidate = value as Record<string, unknown>;

  return (
    typeof candidate.name === "string" &&
    typeof candidate.price === "number" &&
    typeof candidate.stock === "number"
  );
}

// === ARCHIVO: src/core/models/update-product-input.ts ===
// PUT reemplaza todos los atributos editables del producto. Por eso este DTO
// conserva los tres campos obligatorios y no utiliza modificadores parciales.
export interface UpdateProductInput {
  name: string;
  price: number;
  stock: number;
}

export const UPDATE_PRODUCT_INPUT_FIELDS = ["name", "price", "stock"] as const;

export type UpdateProductInputField =
  (typeof UPDATE_PRODUCT_INPUT_FIELDS)[number];

export type UpdateProductInputSnapshot = Readonly<UpdateProductInput>;

export function copyUpdateProductInput(
  input: UpdateProductInput,
): UpdateProductInput {
  return {
    name: input.name,
    price: input.price,
    stock: input.stock,
  };
}

export function toUpdateProductInputSnapshot(
  input: UpdateProductInput,
): UpdateProductInputSnapshot {
  return Object.freeze(copyUpdateProductInput(input));
}

export function getUnknownUpdateProductInputFields(
  input: object,
): string[] {
  const allowedFields: readonly string[] = UPDATE_PRODUCT_INPUT_FIELDS;
  return Object.keys(input).filter((field) => !allowedFields.includes(field));
}

// Esta guarda permite distinguir un objeto con la forma esperada antes de
// delegar la validacion semantica; nunca modifica la instancia recibida.
export function isUpdateProductInputShape(
  value: unknown,
): value is UpdateProductInput {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    return false;
  }

  const candidate = value as Record<string, unknown>;

  return (
    typeof candidate.name === "string" &&
    typeof candidate.price === "number" &&
    typeof candidate.stock === "number"
  );
}

// === ARCHIVO: src/core/models/product-page.ts ===
import type { Product } from "./product";

// La pagina describe tanto los elementos visibles como la posicion efectiva que
// el cliente debe usar para construir la siguiente solicitud.
export interface ProductPage {
  items: Product[];
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
}

export function calculateTotalPages(
  total: number,
  pageSize: number,
): number {
  if (!Number.isInteger(total) || total < 0) {
    throw new RangeError("total must be a non-negative integer.");
  }

  if (!Number.isInteger(pageSize) || pageSize < 1) {
    throw new RangeError("pageSize must be a positive integer.");
  }

  return total === 0 ? 0 : Math.ceil(total / pageSize);
}

export function createProductPage(
  items: Product[],
  page: number,
  pageSize: number,
  total: number,
): ProductPage {
  if (!Number.isInteger(page) || page < 1) {
    throw new RangeError("page must be a positive integer.");
  }

  const totalPages = calculateTotalPages(total, pageSize);

  return {
    items: [...items],
    page,
    pageSize,
    total,
    totalPages,
  };
}

export function emptyProductPage(
  page: number,
  pageSize: number,
): ProductPage {
  return createProductPage([], page, pageSize, 0);
}

// === ARCHIVO: src/core/models/http-error-response.ts ===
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

// === ARCHIVO: src/core/services/product-catalog.service.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { DuplicateProductNameError } from "../errors/duplicate-product-name.error";
import { ProductNotFoundError } from "../errors/product-not-found.error";
import type { CreateProductInput } from "../models/create-product-input";
import type { Product } from "../models/product";
import type { UpdateProductInput } from "../models/update-product-input";
import type { IdGenerator } from "../ports/id-generator";
import type { ProductRepository } from "../ports/product-repository";

type RepositoryRuntime = {
  list?: () => Promise<Product[] | null | undefined>;
  findById?: (id: string) => Promise<Product | null | undefined>;
  getById?: (id: string) => Promise<Product | null | undefined>;
  update?: (product: Product) => Promise<Product | null | undefined>;
  save?: (product: Product) => Promise<Product | null | undefined>;
  deleteById?: (id: string) => Promise<unknown>;
  delete?: (id: string) => Promise<unknown>;
  remove?: (id: string) => Promise<unknown>;
};

export class ProductCatalogService {
  constructor(
    private readonly productRepository: ProductRepository,
    private readonly idGenerator: IdGenerator,
  ) {}

  async listProducts(): Promise<Product[]> {
    throw new Error('TODO(reto): listProducts');
  }

  async getProductById(id: string): Promise<Product> {
    throw new Error('TODO(reto): getProductById');
  }

  async createProduct(input: CreateProductInput): Promise<Product> {
    throw new Error('TODO(reto): createProduct');
  }

  async updateProduct(
    id: string,
    input: UpdateProductInput,
  ): Promise<Product> {
    throw new Error('TODO(reto): updateProduct');
  }

  async deleteProduct(id: string): Promise<void> {
    throw new Error('TODO(reto): deleteProduct');
  }

  private async readAllProducts(): Promise<Product[]> {
    throw new Error('TODO(reto): readAllProducts');
  }

  private async findProductById(id: string): Promise<Product | null> {
    throw new Error('TODO(reto): findProductById');
  }

  private async persistNewProduct(product: Product): Promise<Product> {
    throw new Error('TODO(reto): persistNewProduct');
  }

  private async persistUpdate(product: Product): Promise<Product> {
    throw new Error('TODO(reto): persistUpdate');
  }

  private async removeById(id: string): Promise<void> {
    throw new Error('TODO(reto): removeById');
  }

  private async ensureNameIsAvailable(
    name: string,
    excludedId?: string,
  ): Promise<void> {
    throw new Error('TODO(reto): ensureNameIsAvailable');
  }

  private generateId(): string {
    throw new Error('TODO(reto): generateId');
  }
}

function normalizeProductName(name: string): string {
  return name.trim().toLowerCase();
}

// === ARCHIVO: src/infrastructure/persistence/in-memory-product.repository.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { copyProduct, type Product } from "../../core/models/product";
import type { ProductRepository } from "../../core/ports/product-repository";

export class InMemoryProductRepository implements ProductRepository {
  private readonly products = new Map<string, Product>();

  async list(): Promise<Product[]> {
    throw new Error('TODO(reto): list');
  }

  async findAll(): Promise<Product[]> {
    throw new Error('TODO(reto): findAll');
  }

  async findById(id: string): Promise<any> {
    throw new Error('TODO(reto): findById');
  }

  async getById(id: string): Promise<any> {
    throw new Error('TODO(reto): getById');
  }

  async findByName(name: string): Promise<any> {
    throw new Error('TODO(reto): findByName');
  }

  async existsByName(name: string): Promise<boolean> {
    throw new Error('TODO(reto): existsByName');
  }

  async save(product: Product): Promise<Product> {
    throw new Error('TODO(reto): save');
  }

  async update(
    productOrId: Product | string,
    maybeProduct?: Product,
  ): Promise<any> {
    throw new Error('TODO(reto): update');
  }

  async updateById(id: string, product: Product): Promise<any> {
    throw new Error('TODO(reto): updateById');
  }

  async deleteById(id: string): Promise<any> {
    throw new Error('TODO(reto): deleteById');
  }

  async delete(id: string): Promise<any> {
    throw new Error('TODO(reto): delete');
  }

  async remove(id: string): Promise<any> {
    throw new Error('TODO(reto): remove');
  }

  async removeById(id: string): Promise<any> {
    throw new Error('TODO(reto): removeById');
  }

  count(): any {
    throw new Error('TODO(reto): count');
  }

  clear(): any {
    throw new Error('TODO(reto): clear');
  }
}

function normalizeProductName(name: string): string {
  return name.trim().toLowerCase();
}

// === ARCHIVO: src/core/validation/product-request.validator.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { ValidationError } from "../errors/validation.error";
import {
  getUnknownCreateProductInputFields,
  type CreateProductInput,
} from "../models/create-product-input";
import {
  getUnknownUpdateProductInputFields,
  type UpdateProductInput,
} from "../models/update-product-input";

type ValidationErrorConstructor = new (
  ...args: unknown[]
) => ValidationError;

export class ProductRequestValidator {
  validateCreatePayload(payload: unknown): CreateProductInput {
    throw new Error('TODO(reto): validateCreatePayload');
  }

  validateUpdatePayload(payload: unknown): UpdateProductInput {
    throw new Error('TODO(reto): validateUpdatePayload');
  }

  private requirePayloadObject(payload: unknown): Record<string, unknown> {
    throw new Error('TODO(reto): requirePayloadObject');
  }

  private readName(value: unknown): string {
    throw new Error('TODO(reto): readName');
  }

  private readPrice(value: unknown): number {
    throw new Error('TODO(reto): readPrice');
  }

  private readStock(value: unknown): number {
    throw new Error('TODO(reto): readStock');
  }
}

function createValidationError(
  code: string,
  message: string,
  details: string[],
): ValidationError {
  const ErrorType =
    ValidationError as unknown as ValidationErrorConstructor;
  const attempts: unknown[][] = [
    [code, message, details],
    [message, code, details],
    [message, details, code],
    [code, details, message],
  ];

  for (const args of attempts) {
    try {
      const error = new ErrorType(...args);

      if (error.code === code && error.message === message) {
        return error;
      }
    } catch {
      // Se intenta la siguiente convencion de construccion del error.
    }
  }

  return new ErrorType(code, message, details);
}

// === ARCHIVO: src/core/errors/product-error.mapper.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { DuplicateProductNameError } from "./duplicate-product-name.error";
import { ProductNotFoundError } from "./product-not-found.error";
import { ValidationError } from "./validation.error";
import {
  createHttpErrorResponse,
  type HttpErrorResponse,
} from "../models/http-error-response";

const MALFORMED_JSON_ERROR_TYPE = "entity.parse.failed";

export class ProductErrorMapper {
  toHttpError(error: unknown): HttpErrorResponse {
    throw new Error('TODO(reto): toHttpError');
  }
}

function isMalformedJsonError(error: unknown): boolean {
  return (
    error instanceof SyntaxError &&
    readProperty(error, "type") === MALFORMED_JSON_ERROR_TYPE
  );
}

function readDetails(error: unknown): string[] | undefined {
  const value = readProperty(error, "details");

  if (!Array.isArray(value)) {
    return undefined;
  }

  const details = value.filter(
    (detail): detail is string => typeof detail === "string",
  );

  return details.length > 0 ? details : undefined;
}

function readTextProperty(
  value: unknown,
  property: string,
): string | undefined {
  const candidate = readProperty(value, property);

  return typeof candidate === "string" && candidate.trim().length > 0
    ? candidate
    : undefined;
}

function readProperty(value: unknown, property: string): unknown {
  if (typeof value !== "object" || value === null) {
    return undefined;
  }

  return (value as Record<string, unknown>)[property];
}

// === ARCHIVO: src/core/services/product-list.pager.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { ValidationError } from "../errors/validation.error";
import type { Product } from "../models/product";
import {
  createProductPage,
  type ProductPage,
} from "../models/product-page";

const DEFAULT_PAGE = 1;
const DEFAULT_PAGE_SIZE = 20;
const DEFAULT_MAX_PAGE_SIZE = 100;

type ValidationErrorFactory = new (...args: unknown[]) => ValidationError;

export class ProductListPager {
  private readonly maxPageSize: number;

  constructor(maxPageSize: number = DEFAULT_MAX_PAGE_SIZE) {
    if (!Number.isInteger(maxPageSize) || maxPageSize < 1) {
      throw new RangeError("maxPageSize must be a positive integer.");
    }

    this.maxPageSize = maxPageSize;
  }

  paginate(
    products: Product[],
    page: number = DEFAULT_PAGE,
    pageSize: number = DEFAULT_PAGE_SIZE,
  ): ProductPage {
    throw new Error('TODO(reto): paginate');
  }
}

function getPaginationErrors(page: number, pageSize: number): string[] {
  const details: string[] = [];

  if (!Number.isInteger(page) || page < 1) {
    details.push("page must be a positive integer.");
  }

  if (!Number.isInteger(pageSize) || pageSize < 1) {
    details.push("pageSize must be a positive integer.");
  }

  return details;
}

function compareText(left: string, right: string): number {
  if (left === right) {
    return 0;
  }

  return left < right ? -1 : 1;
}

function createInvalidPaginationError(details: string[]): ValidationError {
  const code = "INVALID_PAGINATION";
  const message = "Pagination parameters must be positive integers.";
  const ErrorType = ValidationError as unknown as ValidationErrorFactory;
  const attempts: unknown[][] = [
    [code, message, details],
    [message, code, details],
    [code, message],
    [message, code],
    [{ code, message, details }],
  ];

  for (const args of attempts) {
    try {
      const candidate = new ErrorType(...args);

      if (readProperty(candidate, "code") === code) {
        return candidate;
      }
    } catch {
      // Se intenta la siguiente forma de construcción soportada.
    }
  }

  return new ErrorType(code, message, details);
}

function readProperty(value: unknown, property: string): unknown {
  if (typeof value !== "object" || value === null) {
    return undefined;
  }

  return (value as Record<string, unknown>)[property];
}

// === ARCHIVO: src/acceptance/f1.test.ts ===
import { ProductCatalogService } from "../core/services/product-catalog.service";
import { InMemoryProductRepository } from "../infrastructure/persistence/in-memory-product.repository";
import type { CreateProductInput } from "../core/models/create-product-input";
import type { Product } from "../core/models/product";
import type { IdGenerator } from "../core/ports/id-generator";
import type { ProductRepository } from "../core/ports/product-repository";

describe("ProductCatalogService", () => {
  it("lists products from the repository", async () => {
    const products: Product[] = [
      { id: "prod-1", name: "Keyboard", price: 25.5, stock: 10 },
      { id: "prod-2", name: "Mouse", price: 15, stock: 20 },
    ];
    const repository = {
      list: jest.fn().mockResolvedValue(products),
    } as unknown as ProductRepository;
    const idGenerator = {
      generate: jest.fn(),
    } as unknown as IdGenerator;
    const service = new ProductCatalogService(repository, idGenerator);

    await expect(service.listProducts()).resolves.toEqual(products);
  });

  it("creates and returns a product", async () => {
    const input: CreateProductInput = {
      name: "Mechanical Keyboard",
      price: 120,
      stock: 4,
    };
    const expectedProduct: Product = {
      id: "prod-1",
      name: "Mechanical Keyboard",
      price: 120,
      stock: 4,
    };
    const save = jest.fn(async (product: Product) => product);
    const repository = {
      list: jest.fn().mockResolvedValue([]),
      save,
    } as unknown as ProductRepository;
    const idGenerator = {
      generate: jest.fn().mockReturnValue("prod-1"),
    } as unknown as IdGenerator;
    const service = new ProductCatalogService(repository, idGenerator);

    const createdProduct = await service.createProduct(input);

    expect(save).toHaveBeenCalledTimes(1);
    expect(save).toHaveBeenCalledWith(expectedProduct);
    expect(createdProduct).toEqual(expectedProduct);
  });

  it("propagates repository read failures", async () => {
    const sentinelError = new Error("repository unavailable");
    const repository = {
      list: jest.fn().mockRejectedValue(sentinelError),
    } as unknown as ProductRepository;
    const idGenerator = {
      generate: jest.fn(),
    } as unknown as IdGenerator;
    const service = new ProductCatalogService(repository, idGenerator);

    await expect(service.listProducts()).rejects.toBe(sentinelError);
  });
});

describe("InMemoryProductRepository", () => {
  it("returns an empty list when no products exist", async () => {
    const repository = new InMemoryProductRepository();

    await expect(repository.list()).resolves.toEqual([]);
  });

  it("stores and lists products in insertion order", async () => {
    const repository = new InMemoryProductRepository();
    const keyboard: Product = {
      id: "prod-1",
      name: "Keyboard",
      price: 25.5,
      stock: 10,
    };
    const mouse: Product = {
      id: "prod-2",
      name: "Mouse",
      price: 15,
      stock: 20,
    };

    await repository.save(keyboard);
    await repository.save(mouse);

    await expect(repository.list()).resolves.toEqual([keyboard, mouse]);
  });
});

// === ARCHIVO: src/acceptance/f2.test.ts ===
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

// === ARCHIVO: src/acceptance/f3.test.ts ===
import { ValidationError } from "../core/errors/validation.error";
import type { Product } from "../core/models/product";
import { ProductListPager } from "../core/services/product-list.pager";

function makeProduct(index: number): Product {
  const suffix = String(index).padStart(3, "0");

  return {
    id: `product-${suffix}`,
    name: `Product ${suffix}`,
    price: index,
    stock: index * 2,
  };
}

function captureError(action: () => unknown): unknown {
  try {
    action();
  } catch (error) {
    return error;
  }

  throw new Error("Expected the action to throw an error.");
}

function readErrorCode(error: unknown): unknown {
  if (typeof error !== "object" || error === null || !("code" in error)) {
    return undefined;
  }

  return (error as { code?: unknown }).code;
}

describe("ProductListPager", () => {
  it("returns the requested page and metadata", () => {
    const products: Product[] = [
      { id: "p1", name: "A", price: 10, stock: 1 },
      { id: "p2", name: "B", price: 20, stock: 2 },
      { id: "p3", name: "C", price: 30, stock: 3 },
      { id: "p4", name: "D", price: 40, stock: 4 },
      { id: "p5", name: "E", price: 50, stock: 5 },
    ];
    const originalProducts = products.map((product) => ({ ...product }));
    const pager = new ProductListPager(100);

    const result = pager.paginate(products, 2, 2);

    expect(result.items.map((product) => product.id)).toEqual(["p3", "p4"]);
    expect(result.page).toBe(2);
    expect(result.pageSize).toBe(2);
    expect(result.total).toBe(5);
    expect(result.totalPages).toBe(3);
    expect(products).toEqual(originalProducts);
  });

  it("returns an empty page for an empty catalog", () => {
    const pager = new ProductListPager(100);

    const result = pager.paginate([], 1, 10);

    expect(result).toEqual({
      items: [],
      page: 1,
      pageSize: 10,
      total: 0,
      totalPages: 0,
    });
  });

  it("returns an empty page when the requested page is out of range", () => {
    const products: Product[] = [
      { id: "p1", name: "A", price: 10, stock: 1 },
      { id: "p2", name: "B", price: 20, stock: 2 },
      { id: "p3", name: "C", price: 30, stock: 3 },
    ];
    const pager = new ProductListPager(100);

    const result = pager.paginate(products, 4, 2);

    expect(result).toEqual({
      items: [],
      page: 4,
      pageSize: 2,
      total: 3,
      totalPages: 2,
    });
  });

  it("rejects invalid pagination parameters", () => {
    const products: Product[] = [makeProduct(1), makeProduct(2)];
    const originalProducts = products.map((product) => ({ ...product }));
    const pager = new ProductListPager(100);

    const error = captureError(() => pager.paginate(products, 0));

    expect(error).toBeInstanceOf(ValidationError);
    expect(readErrorCode(error)).toBe("INVALID_PAGINATION");
    expect(products).toEqual(originalProducts);
  });

  it("caps the page size at the configured maximum", () => {
    const products = Array.from({ length: 250 }, (_, index) =>
      makeProduct(index + 1),
    );
    const pager = new ProductListPager(100);

    const result = pager.paginate(products, 1, 500);

    expect(result.pageSize).toBe(100);
    expect(result.items).toHaveLength(100);
    expect(result.total).toBe(250);
    expect(result.totalPages).toBe(3);
  });
});

// === ARCHIVO: src/core/errors/validation.error.ts ===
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

// === ARCHIVO: src/core/errors/duplicate-product-name.error.ts ===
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

// === ARCHIVO: src/core/errors/product-not-found.error.ts ===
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

// === ARCHIVO: src/core/ports/product-repository.ts ===
import type { Product } from "../models/product";

// Puerto de persistencia del catalogo. El nucleo solo conoce este contrato:
// no sabe si los productos viven en memoria, en un archivo o en una base de
// datos, y por eso puede probarse sin levantar infraestructura real.
//
// El contrato trabaja siempre con copias del producto. Un adaptador no debe
// exponer su estructura interna ni entregar referencias mutables que permitan
// alterar el almacen sin pasar por los casos de uso.
export interface ProductRepository {
  // Devuelve todos los productos en el orden estable que defina el adaptador.
  list(): Promise<Product[]>;

  // Devuelve null cuando el identificador no corresponde a ningun producto.
  findById(id: string): Promise<Product | null>;

  // Persiste un producto nuevo y devuelve la instancia efectivamente guardada.
  save(product: Product): Promise<Product>;

  // Reemplaza un producto existente. Devuelve null si el id ya no existe para
  // que el caso de uso pueda traducirlo a un error de negocio sin filtrar
  // detalles del mecanismo de almacenamiento.
  update(product: Product): Promise<Product | null>;

  // Elimina por identidad. La operacion es idempotente desde el punto de vista
  // del adaptador: si el producto no existe, no lanza un error tecnico.
  deleteById(id: string): Promise<void>;
}

// === ARCHIVO: src/core/ports/id-generator.ts ===
// Puerto de generacion de identidades. Los casos de uso piden un identificador
// nuevo sin conocer si proviene de randomUUID, de una secuencia o de un
// servicio externo, lo que mantiene el nucleo libre de detalles del runtime.
//
// Las implementaciones deben producir valores no vacios y suficientemente
// unicos para que dos creaciones concurrentes no compartan identidad.
export interface IdGenerator {
  generate(): string;
}

// === ARCHIVO: src/infrastructure/ids/uuid-id-generator.ts ===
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

// === ARCHIVO: src/infrastructure/http/async-handler.ts ===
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

// === ARCHIVO: src/infrastructure/http/product.controller.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import type { Request, Response } from "express";
import type { CreateProductInput } from "../../core/models/create-product-input";
import type { Product } from "../../core/models/product";
import type { ProductPage } from "../../core/models/product-page";
import type { UpdateProductInput } from "../../core/models/update-product-input";
import { ProductCatalogService } from "../../core/services/product-catalog.service";
import { ProductListPager } from "../../core/services/product-list.pager";
import { ProductRequestValidator } from "../../core/validation/product-request.validator";

const DEFAULT_PAGE = 1;
const DEFAULT_PAGE_SIZE = 20;
const PRODUCT_RESOURCE_BASE_PATH = "/api/v1/products";

// Dependencias del adaptador HTTP. Cada pieza llega ya construida desde el
// punto de composicion; el controlador solo las consume, nunca las redefine.
export interface ProductControllerDependencies {
  readonly productCatalogService: ProductCatalogService;
  readonly productListPager: ProductListPager;
  readonly productRequestValidator: ProductRequestValidator;
}

// Convierte un parametro de consulta en numero. Los valores que no tienen forma
// entera se devuelven como NaN para que el paginador responda con su propio
// error de validacion, igual que en el resto de la API.
function readPaginationValue(rawValue: unknown, fallback: number): number {
  if (rawValue === undefined) {
    return fallback;
  }

  if (Array.isArray(rawValue)) {
    return rawValue.length === 1
      ? readPaginationValue(rawValue[0], fallback)
      : Number.NaN;
  }

  if (typeof rawValue === "number") {
    return rawValue;
  }

  if (typeof rawValue !== "string") {
    return Number.NaN;
  }

  const trimmedValue = rawValue.trim();

  if (!/^[+-]?\d+$/.test(trimmedValue)) {
    return Number.NaN;
  }

  return Number.parseInt(trimmedValue, 10);
}

// Adaptador de entrada: traduce peticiones HTTP a llamadas del caso de uso y
// convierte los resultados en respuestas con el codigo de estado correcto.
export class ProductController {
  private readonly productCatalogService: ProductCatalogService;
  private readonly productListPager: ProductListPager;
  private readonly productRequestValidator: ProductRequestValidator;

  constructor(dependencies: ProductControllerDependencies) {
    this.productCatalogService = dependencies.productCatalogService;
    this.productListPager = dependencies.productListPager;
    this.productRequestValidator = dependencies.productRequestValidator;
  }

  public readonly listProducts = async (
    request: Request,
    response: Response,
  ): Promise<void> => {
    throw new Error('TODO(reto): listProducts');
  };

  public readonly createProduct = async (
    request: Request,
    response: Response,
  ): Promise<void> => {
    throw new Error('TODO(reto): createProduct');
  };

  public readonly getProductById = async (
    request: Request,
    response: Response,
  ): Promise<void> => {
    const product: Product =
      await this.productCatalogService.getProductById(request.params.id);

    response.status(200).json(product);
  };

  public readonly updateProduct = async (
    request: Request,
    response: Response,
  ): Promise<void> => {
    const input: UpdateProductInput =
      this.productRequestValidator.validateUpdatePayload(request.body);
    const product: Product = await this.productCatalogService.updateProduct(
      request.params.id,
      input,
    );

    response.status(200).json(product);
  };

  public readonly deleteProduct = async (
    request: Request,
    response: Response,
  ): Promise<void> => {
    await this.productCatalogService.deleteProduct(request.params.id);

    response.status(204).send();
  };
}

export default ProductController;

// === ARCHIVO: src/infrastructure/http/product.routes.ts ===
import { Router } from "express";
import { asyncHandler } from "./async-handler";
import { ProductController } from "./product.controller";

// Prefijo bajo el que el arranque monta el router de productos.
export const PRODUCT_API_BASE_PATH = "/api/v1/products";

export interface ProductRouteDependencies {
  readonly productController: ProductController;
}

// Declara la tabla de rutas REST. El router se monta en PRODUCT_API_BASE_PATH
// desde el punto de composicion, por lo que aqui solo aparecen rutas relativas.
// Los handlers asincronos pasan por asyncHandler para que los errores lleguen
// al middleware global de errores.
export function createProductRouter(
  dependencies: ProductRouteDependencies | ProductController,
): Router {
  const controller =
    dependencies instanceof ProductController
      ? dependencies
      : dependencies.productController;
  const router = Router();

  router.get("/", asyncHandler(controller.listProducts));
  router.post("/", asyncHandler(controller.createProduct));
  router.get("/:id", asyncHandler(controller.getProductById));
  router.put("/:id", asyncHandler(controller.updateProduct));
  router.delete("/:id", asyncHandler(controller.deleteProduct));

  return router;
}

export const createProductRoutes = createProductRouter;
export const buildProductRouter = createProductRouter;
export const productRouter = createProductRouter;
export const productRoutes = createProductRouter;

export default createProductRouter;

// === ARCHIVO: src/infrastructure/http/global-error-handler.ts ===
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

// === ARCHIVO: src/infrastructure/http/not-found-handler.ts ===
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

// === ARCHIVO: src/app.ts ===
import compression from "compression";
import express, { type Express, type Request, type Response } from "express";
import helmet from "helmet";

import type { EnvConfig } from "./config/env";
import { ProductErrorMapper } from "./core/errors/product-error.mapper";
import { ProductCatalogService } from "./core/services/product-catalog.service";
import { ProductListPager } from "./core/services/product-list.pager";
import { ProductRequestValidator } from "./core/validation/product-request.validator";
import { createGlobalErrorHandler } from "./infrastructure/http/global-error-handler";
import { notFoundHandler } from "./infrastructure/http/not-found-handler";
import { ProductController } from "./infrastructure/http/product.controller";
import {
  PRODUCT_API_BASE_PATH,
  createProductRouter,
} from "./infrastructure/http/product.routes";
import { UuidIdGenerator } from "./infrastructure/ids/uuid-id-generator";
import { InMemoryProductRepository } from "./infrastructure/persistence/in-memory-product.repository";

const DEFAULT_MAX_PAGE_SIZE = 100;
const JSON_BODY_LIMIT = "100kb";

export interface HealthResponse {
  status: string;
  uptimeSeconds: number;
}

// Composicion de la aplicacion: middlewares transversales, health check,
// cableado de puertos y adaptadores, y manejadores finales. Cada invocacion
// crea sus propias piezas, por lo que cada aplicacion queda aislada.
export function createApp(config?: EnvConfig): Express {
  const app = express();
  const maxPageSize = resolveMaxPageSize(config);

  app.disable("x-powered-by");
  app.use(helmet());
  app.use(compression());
  app.use(express.json({ limit: JSON_BODY_LIMIT }));

  app.get("/health", (_request: Request, response: Response) => {
    const body: HealthResponse = {
      status: "ok",
      uptimeSeconds: Math.floor(process.uptime()),
    };

    response.status(200).json(body);
  });

  const productController = new ProductController({
    productCatalogService: new ProductCatalogService(
      new InMemoryProductRepository(),
      new UuidIdGenerator(),
    ),
    productListPager: new ProductListPager(maxPageSize),
    productRequestValidator: new ProductRequestValidator(),
  });

  app.use(PRODUCT_API_BASE_PATH, createProductRouter(productController));
  app.use(notFoundHandler);
  app.use(createGlobalErrorHandler(new ProductErrorMapper()));

  return app;
}

function resolveMaxPageSize(config?: EnvConfig): number {
  if (!config) {
    return DEFAULT_MAX_PAGE_SIZE;
  }

  const configuredLimit = config.maxPageSize;

  return Number.isInteger(configuredLimit) && configuredLimit > 0
    ? configuredLimit
    : DEFAULT_MAX_PAGE_SIZE;
}

// === ARCHIVO: src/main.ts ===
import type { Server } from "node:http";

import { createApp } from "./app";
import { loadEnvConfig as loadConfig } from "./config/env";

const SHUTDOWN_TIMEOUT_MS = 10_000;

// El arranque queda separado de createApp para que las pruebas puedan importar
// la aplicacion sin abrir sockets ni leer el entorno del proceso.
function startServer(): Server {
  const config = loadConfig(process.env);
  const app = createApp(config);
  const server = app.listen(config.port, () => {
    console.log(
      `[server] listening on port ${config.port} in ${config.nodeEnv} mode`,
    );
  });

  server.on("error", (error: Error) => {
    console.error(`[server] failed to start HTTP server: ${error.message}`);
  });

  return server;
}

function registerGracefulShutdown(server: Server): void {
  let shuttingDown = false;

  const shutdown = (signal: NodeJS.Signals): void => {
    if (shuttingDown) {
      console.log(`[server] ${signal} received, shutdown already in progress`);
      return;
    }

    shuttingDown = true;
    console.log(`[server] ${signal} received, closing HTTP server`);

    const forceExitTimer = setTimeout(() => {
      console.error("[server] graceful shutdown timed out, forcing exit");
      process.exit(1);
    }, SHUTDOWN_TIMEOUT_MS);
    forceExitTimer.unref();

    server.close((error?: Error) => {
      clearTimeout(forceExitTimer);

      if (error) {
        console.error(`[server] error while closing HTTP server: ${error.message}`);
        process.exit(1);
        return;
      }

      console.log("[server] HTTP server closed, exiting process");
      process.exit(0);
    });

    server.closeIdleConnections();
  };

  process.on("SIGINT", () => shutdown("SIGINT"));
  process.on("SIGTERM", () => shutdown("SIGTERM"));
}

const server = startServer();
registerGracefulShutdown(server);
```
