# AGENTS.md

Instrucciones para el agente de IA que abra este repositorio (Claude Code, Cursor, Codex, Copilot, Gemini). Se cargan solas: no hay que pegar nada en ningun chat.

## Que es este repositorio

Es el codigo base de un reto de aprendizaje de Pragma: **Exposición del catálogo de productos a través de endpoints REST**.

| | |
|---|---|
| Tema | Construccion de APIs REST con Express |
| Nivel | advanced-l2 |
| Chapter | Backend |
| Especialidad | Node |
| Stack | TypeScript 5.7 / Express 4 |
| Patron arquitectonico | Arquitectura hexagonal ligera con puertos y adaptadores: núcleo de casos de uso y modelos sin dependencias de Express, adaptador HTTP, persistencia en memoria intercambiable y composición de dependencias en el arranque |
| Tiempo estimado | 8 horas |

## Receta del stack

Esqueleto obligatorio:

- `package.json y tsconfig.json en la raiz`
- `src/main.ts como bootstrap`
- `src/domain con entidades y puertos`
- `src/application con casos de uso`
- `src/infrastructure con repositorios y controller`
- `Express como framework (vinculante: no mezcles otro framework del mismo ecosistema)`

Trampas conocidas:

- No inventes versiones de npm. Usa rango con caret (`^5.7.2`) sobre una version que exista, o deja que el paquete la resuelva. Una version inexistente (ej. `@types/react-router-dom@6.19.0`) hace fallar `npm install` con ETARGET y el proyecto no instala.
- Los paquetes `@types/*` solo hacen falta para librerias que no traen sus propios tipos. React Router, NestJS y Prisma ya los traen: agregar `@types/` de esos rompe o sobra.
- El `tsconfig.json` es obligatorio: sin el, `tsc` no sabe que compilar.

Dependencias:

- @types/compression 1.8.1
- @types/supertest 7.2.1
- compression 1.8.2
- express 4.22.3
- helmet 9.0.0
- @types/express 4.17.25
- @types/node 22.20.5
- typescript 5.7.3
- jest 29.7.0
- ts-jest 29.2.5
- @types/jest 29.5.14

## Tu tarea

Dejar este proyecto en estado **verificable**: que el comando de verificacion corra sin errores. Escribi los archivos en disco, en este repositorio. No generes ZIPs ni archivos adjuntos.

En orden:

1. Corre `npm install --no-audit --no-fund && npm run build` y mira que falla.
2. Completa lo que falte de la lista de abajo: manifiesto de dependencias, punto de entrada, capa de interfaz y las capas del patron declarado.
3. Arregla SOLO los errores que impiden compilar o arrancar.
4. Volve a correr `npm install --no-audit --no-fund && npm run build` hasta que pase.
5. Pará ahí.

## Regla dura: las fases son trabajo del humano

**PROHIBIDO implementar los entregables de las fases.** El valor del reto esta en que la persona los resuelva. Tu trabajo es que tenga un proyecto que arranca; el hueco pedagogico se queda como esta.

No resuelvas nada de esto:

- **Fase 1 — Definición y exposición de endpoints básicos**: Dos endpoints REST funcionales para listar y crear productos.
- **Fase 2 — Manejo de errores y validaciones**: Endpoints REST con manejo de errores y validaciones adicionales.
- **Fase 3 — Optimización y refactorización**: Listado de productos refactorizado con paginación estable y acotada, integrada en GET /products y cubierta por pruebas de aceptación.

Distincion operativa:

- **Arreglar** (si): import faltante, tipo que no existe, dependencia sin declarar, error de sintaxis, archivo referenciado que no existe.
- **No tocar** (no): logica de negocio incompleta, validaciones ausentes, secretos hardcodeados, APIs deprecadas que funcionan, concurrencia insegura, patrones mejorables. Eso es lo que la persona tiene que encontrar.

## Superficie de practica (NO completes)

Estos archivos SON el ejercicio de la persona. No los implementes; deja stubs. No toques la logica que el reto pide completar.

- [ ] `src/core/services/product-catalog.service.ts` — La pieza p1 (Orquestación de casos de uso del catálogo mediante puertos, fase f1) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `src/infrastructure/persistence/in-memory-product.repository.ts` — La pieza p2 (Implementación de un adaptador de persistencia detrás de un puerto, fase f1) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `src/core/validation/product-request.validator.ts` — La pieza p3 (Validación estricta y normalización de entrada, fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `src/core/errors/product-error.mapper.ts` — La pieza p4 (Mapeo centralizado y seguro de errores a respuestas HTTP, fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `src/core/services/product-list.pager.ts` — La pieza p5 (Refactorización de una política de paginación pura, estable y acotada, fase f3) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `src/infrastructure/http/product.controller.ts` — absorbida: fuga de la pieza p1

## Mapa de fases

La **Fase 0** es clonar el repositorio, instalar dependencias y correr las pruebas de aceptacion: todas fallan porque la logica de cada pieza esta pendiente.

| Fase | Pieza (skill) | Archivo:simbolo | Criterios | Prueba | Comando |
|------|---------------|-----------------|-----------|--------|---------|
| f1 — Definición y exposición de endpoints básicos | Orquestación de casos de uso del catálogo mediante puertos | `src/core/services/product-catalog.service.ts:ProductCatalogService` | GET /products responde 200 con los productos almacenados y devuelve una lista vacía cuando el catálogo no tiene registros.; POST /products responde 201 con el producto creado y lo deja disponible para listados posteriores.; Un fallo del repositorio durante el listado se propaga sin convertirse en una respuesta exitosa. | `src/acceptance/f1.test.ts` | `npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f1.test.ts` |
| f1 — Definición y exposición de endpoints básicos | Implementación de un adaptador de persistencia detrás de un puerto | `src/infrastructure/persistence/in-memory-product.repository.ts:InMemoryProductRepository` | GET /products responde 200 con los productos almacenados y devuelve una lista vacía cuando el catálogo no tiene registros.; POST /products responde 201 con el producto creado y lo deja disponible para listados posteriores.; Un fallo del repositorio durante el listado se propaga sin convertirse en una respuesta exitosa. | `src/acceptance/f1.test.ts` | `npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f1.test.ts` |
| f2 — Manejo de errores y validaciones | Validación estricta y normalización de entrada | `src/core/validation/product-request.validator.ts:ProductRequestValidator` | POST /products rechaza nombres inválidos, precios inválidos y campos desconocidos con una respuesta 400 y un código de error, sin persistir el producto.; Un payload válido se normaliza antes de crear el producto y conserva el comportamiento 201 de la fase anterior.; El JSON malformado produce una respuesta 400 y los errores no controlados producen una respuesta 500 genérica que no expone detalles internos. | `src/acceptance/f2.test.ts` | `npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f2.test.ts` |
| f2 — Manejo de errores y validaciones | Mapeo centralizado y seguro de errores a respuestas HTTP | `src/core/errors/product-error.mapper.ts:ProductErrorMapper` | POST /products rechaza nombres inválidos, precios inválidos y campos desconocidos con una respuesta 400 y un código de error, sin persistir el producto.; Un payload válido se normaliza antes de crear el producto y conserva el comportamiento 201 de la fase anterior.; El JSON malformado produce una respuesta 400 y los errores no controlados producen una respuesta 500 genérica que no expone detalles internos. | `src/acceptance/f2.test.ts` | `npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f2.test.ts` |
| f3 — Optimización y refactorización | Refactorización de una política de paginación pura, estable y acotada | `src/core/services/product-list.pager.ts:ProductListPager` | GET /products delega en ProductListPager y devuelve los elementos de la página solicitada junto con total y totalPages.; Un catálogo vacío o una página fuera de rango produce una respuesta vacía y determinista, sin excepción.; Los parámetros de paginación inválidos producen ValidationError, que el mapeador existente traduce a 400.; El tamaño de página solicitado nunca supera el máximo configurado. | `src/acceptance/f3.test.ts` | `npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f3.test.ts` |

## Pruebas de aceptacion y ubicacion de la logica

Las pruebas de aceptacion (columna "Prueba" de la tabla) son de **solo lectura**: definen que significa "listo". No las edites, no las borres y no les agregues `skip`; lo que se resuelve es el codigo de cada pieza.

La logica de cada pieza va en su archivo; no la muevas a otro.

## Lo que falta y tenes que completar

No se detectaron huecos: estan los archivos declarados, el boilerplate del stack y ninguna referencia quedo colgando. Igual corre el comando de verificacion — que los archivos existan no garantiza que compilen.

### Presentes (29)

- `package.json`
- `tsconfig.json`
- `src/config/env.ts`
- `src/core/models/product.ts`
- `src/core/models/create-product-input.ts`
- `src/core/models/update-product-input.ts`
- `src/core/models/product-page.ts`
- `src/core/models/http-error-response.ts`
- `src/core/services/product-catalog.service.ts`
- `src/infrastructure/persistence/in-memory-product.repository.ts`
- `src/core/validation/product-request.validator.ts`
- `src/core/errors/product-error.mapper.ts`
- `src/core/services/product-list.pager.ts`
- `src/acceptance/f1.test.ts`
- `src/acceptance/f2.test.ts`
- `src/acceptance/f3.test.ts`
- `src/core/errors/validation.error.ts`
- `src/core/errors/duplicate-product-name.error.ts`
- `src/core/errors/product-not-found.error.ts`
- `src/core/ports/product-repository.ts`
- `src/core/ports/id-generator.ts`
- `src/infrastructure/ids/uuid-id-generator.ts`
- `src/infrastructure/http/async-handler.ts`
- `src/infrastructure/http/product.controller.ts`
- `src/infrastructure/http/product.routes.ts`
- `src/infrastructure/http/global-error-handler.ts`
- `src/infrastructure/http/not-found-handler.ts`
- `src/app.ts`
- `src/main.ts`

### Capas del patron declarado

Son las capas que la propuesta arquitectonica plantea, marcadas segun existan hoy en el repo. Orientan donde poner el codigo nuevo; no son una condicion para compilar.

- `src` (presente)
- `src/config` (presente)
- `src/core` (presente)
- `src/core/models` (presente)
- `src/core/errors` (presente)
- `src/core/ports` (presente)
- `src/core/services` (presente)
- `src/core/validation` (presente)
- `src/infrastructure` (presente)
- `src/infrastructure/http` (presente)
- `src/infrastructure/ids` (presente)
- `src/infrastructure/persistence` (presente)

## Verificacion

```bash
npm install --no-audit --no-fund && npm run build
```

El comando tiene que pasar SIN implementar los archivos de la superficie de practica: solo andamiaje.

Ese comando pasando es la definicion de "terminado" para vos.

## Convenciones que tenes que respetar

- Un solo ecosistema: no declares librerias de otro lenguaje ni mezcles gestores de paquetes.
- Toda libreria que uses tiene que estar declarada en el manifiesto de dependencias.
- Todo import declarado tiene que usarse; todo tipo usado tiene que existir o venir de una dependencia declarada.
- El patron es **Arquitectura hexagonal ligera con puertos y adaptadores: núcleo de casos de uso y modelos sin dependencias de Express, adaptador HTTP, persistencia en memoria intercambiable y composición de dependencias en el arranque**: los contratos (interfaces, puertos) los define la capa interna y los implementa la externa, nunca al revés.
- Los archivos que crees llevan implementacion real, no stubs: sin `TODO`, sin cuerpos vacios, sin `// getters y setters`.

## Contexto del candidato

Sirve para calibrar el nivel del codigo, no para resolver las fases.

- Perfil: Chapter Backend, Especialidad Desarrollador, Tecnología Node, Advanced L2
- Brecha que el reto ataca: Construir endpoints REST con validacion y manejo de errores
- Mision: Exponer el catalogo de productos

---

*Generado por Challenge Generator — Pragma. `README.md` tiene el enunciado completo del reto para la persona. `PROMPT_MEJORA.md` es la variante para pegar en un chat, si se prefiere ese flujo.*
