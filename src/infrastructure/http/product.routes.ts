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