# Exposición del catálogo de productos a través de endpoints REST

El sistema debe exponer un catálogo de productos a través de endpoints REST. Cada producto tiene un nombre, precio y stock. Los nombres de productos no pueden ser duplicados y los precios no pueden ser negativos. El sistema debe manejar errores de validación y proporcionar respuestas adecuadas.

## Informacion General

| Campo | Valor |
|-------|-------|
| **Tema** | Construccion de APIs REST con Express |
| **Nivel** | advanced-l2 |
| **Tipo** | practical |
| **Tiempo estimado** | 8 horas |

## Stack

- **Lenguaje:** TypeScript 5.7
- **Framework:** Express 4
- **Version:** Node.js 22

## Fases del Reto

### Fase 0: Configuración del Proyecto

**Objetivo:** Tener el proyecto base del reto funcionando en tu máquina: clonar el repositorio, instalar las herramientas y verificar que compila y arranca antes de empezar a practicar.

**Tiempo estimado:** 15-30 minutos

**Instrucciones:**

- Instala las herramientas para ejecutar el proyecto: Node.js 18+ y npm.
- Clona el repositorio del reto (el enlace viene en la entrega del reto y en la sección "Repositorio del Proyecto" del PDF) y ábrelo en tu IDE.
- Instala las dependencias y compila ejecutando `npm install --no-audit --no-fund && npm run build` en la raíz del repositorio.
- Confirma que el comando termina sin errores: el proyecto arranca y sus pruebas corren.
- Ubica los archivos de práctica: son los que contienen `TODO(reto)` (búscalos en el repositorio). Lee el README.md y el AGENTS.md antes de empezar.

**Entregable:** El proyecto compila/arranca sin errores con `npm install --no-audit --no-fund && npm run build`.

<details>
<summary>Pistas de conocimiento</summary>

- Los archivos con `TODO(reto)` son el ejercicio: el resto del repositorio ya está resuelto y no hace falta tocarlo.
- Si el comando de verificación falla, revisa la versión de las herramientas instaladas antes de modificar código.
- AGENTS.md describe el reto, el comando de verificación y las reglas del repositorio.

</details>

### Fase 1: Definición y exposición de endpoints básicos

**Objetivo:** Definir y exponer endpoints REST para listar y crear productos.

**Tiempo estimado:** 2 horas

**Instrucciones:**

- Crear un endpoint para listar todos los productos.
- Crear un endpoint para crear un nuevo producto con validación de entrada.

**Entregable:** Dos endpoints REST funcionales para listar y crear productos.

<details>
<summary>Pistas de conocimiento</summary>

- Considera cómo estructurar la información de los productos.
- Piensa en cómo validar la entrada de datos para evitar duplicados y precios negativos.

</details>

### Fase 2: Manejo de errores y validaciones

**Objetivo:** Implementar manejo de errores y validaciones para los endpoints.

**Tiempo estimado:** 3 horas

**Instrucciones:**

- Agregar manejo de errores para los endpoints existentes.
- Implementar validaciones adicionales para asegurar la integridad de los datos.

**Entregable:** Endpoints REST con manejo de errores y validaciones adicionales.

<details>
<summary>Pistas de conocimiento</summary>

- Explora diferentes estrategias para manejar errores en Express.
- Considera cómo comunicar errores de validación al cliente.

</details>

### Fase 3: Optimización y refactorización

**Objetivo:** Optimizar y refactorizar el código para mejorar la mantenibilidad y rendimiento.

**Tiempo estimado:** 3 horas

**Instrucciones:**

- Reancle la fase a la implementación de ProductListPager: la optimización debe materializarse en una política verificable de paginación, no en un informe de refactorización.
- Extraiga del flujo de listado el cálculo de páginas y metadatos sin duplicar la validación de productos ni el mapeo centralizado de errores.
- Integre el paginador en GET /products y verifique páginas normales, vacías, fuera de rango e inválidas, conservando sin cambios el comportamiento de POST /products.

**Entregable:** Listado de productos refactorizado con paginación estable y acotada, integrada en GET /products y cubierta por pruebas de aceptación.

<details>
<summary>Pistas de conocimiento</summary>

- Considera patrones de diseño para mejorar la mantenibilidad del código.
- Explora técnicas de optimización para mejorar el rendimiento de los endpoints.

</details>

## Dimensiones Evaluadas

- **queEs**: ¿Qué son los endpoints REST y cómo se utilizan en este reto?
- **paraQueSirve**: ¿Para qué sirven los endpoints REST en el contexto de este reto?
- **comoSeUsa**: ¿Cómo se usan los endpoints REST para exponer el catálogo de productos?
- **erroresComunes**: ¿Cuáles son los errores comunes que pueden ocurrir al construir endpoints REST y cómo se manejan en este reto?
- **queDecisionesImplica**: ¿Qué decisiones implica la construcción de endpoints REST en términos de validación, manejo de errores y optimización?

## Criterios de Evaluacion

- Definición y exposición de endpoints REST para listar y crear productos.
- Implementación de manejo de errores y validaciones para los endpoints.
- Refactorización y optimización del código para mejorar la mantenibilidad y rendimiento.

## Mapa de fases

La **Fase 0** es clonar el repositorio, instalar dependencias y correr las pruebas de aceptacion: todas fallan porque la logica de cada pieza esta pendiente.

| Fase | Pieza (skill) | Archivo:simbolo | Criterios | Prueba | Comando |
|------|---------------|-----------------|-----------|--------|---------|
| f1 — Definición y exposición de endpoints básicos | Orquestación de casos de uso del catálogo mediante puertos | `src/core/services/product-catalog.service.ts:ProductCatalogService` | GET /products responde 200 con los productos almacenados y devuelve una lista vacía cuando el catálogo no tiene registros.; POST /products responde 201 con el producto creado y lo deja disponible para listados posteriores.; Un fallo del repositorio durante el listado se propaga sin convertirse en una respuesta exitosa. | `src/acceptance/f1.test.ts` | `npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f1.test.ts` |
| f1 — Definición y exposición de endpoints básicos | Implementación de un adaptador de persistencia detrás de un puerto | `src/infrastructure/persistence/in-memory-product.repository.ts:InMemoryProductRepository` | GET /products responde 200 con los productos almacenados y devuelve una lista vacía cuando el catálogo no tiene registros.; POST /products responde 201 con el producto creado y lo deja disponible para listados posteriores.; Un fallo del repositorio durante el listado se propaga sin convertirse en una respuesta exitosa. | `src/acceptance/f1.test.ts` | `npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f1.test.ts` |
| f2 — Manejo de errores y validaciones | Validación estricta y normalización de entrada | `src/core/validation/product-request.validator.ts:ProductRequestValidator` | POST /products rechaza nombres inválidos, precios inválidos y campos desconocidos con una respuesta 400 y un código de error, sin persistir el producto.; Un payload válido se normaliza antes de crear el producto y conserva el comportamiento 201 de la fase anterior.; El JSON malformado produce una respuesta 400 y los errores no controlados producen una respuesta 500 genérica que no expone detalles internos. | `src/acceptance/f2.test.ts` | `npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f2.test.ts` |
| f2 — Manejo de errores y validaciones | Mapeo centralizado y seguro de errores a respuestas HTTP | `src/core/errors/product-error.mapper.ts:ProductErrorMapper` | POST /products rechaza nombres inválidos, precios inválidos y campos desconocidos con una respuesta 400 y un código de error, sin persistir el producto.; Un payload válido se normaliza antes de crear el producto y conserva el comportamiento 201 de la fase anterior.; El JSON malformado produce una respuesta 400 y los errores no controlados producen una respuesta 500 genérica que no expone detalles internos. | `src/acceptance/f2.test.ts` | `npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f2.test.ts` |
| f3 — Optimización y refactorización | Refactorización de una política de paginación pura, estable y acotada | `src/core/services/product-list.pager.ts:ProductListPager` | GET /products delega en ProductListPager y devuelve los elementos de la página solicitada junto con total y totalPages.; Un catálogo vacío o una página fuera de rango produce una respuesta vacía y determinista, sin excepción.; Los parámetros de paginación inválidos producen ValidationError, que el mapeador existente traduce a 400.; El tamaño de página solicitado nunca supera el máximo configurado. | `src/acceptance/f3.test.ts` | `npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f3.test.ts` |

## Pruebas de aceptacion

Las pruebas de aceptacion (columna "Prueba" de la tabla) son de **solo lectura**: definen que significa "listo". No las edites, no las borres y no les agregues `skip`; lo que se resuelve es el codigo de cada pieza.

## Verificacion

El proyecto esta listo para trabajar cuando este comando corre sin errores:

```bash
npm install --no-audit --no-fund && npm run build
```

---

*Reto generado automaticamente por Challenge Generator - Pragma*
