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