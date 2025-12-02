import { Router } from "express";
import {
  buyProduct,
  createProduct,
  deleteProduct,
  getAllProducts,
  getProductById,
  lowStock,
  updateProduct,
} from "../../controllers/products.controller";
import validate from "../../middlewares/zod-validate";
import { productSchema } from "../../validations/product.validation";

const productRouter = Router();

productRouter.post("/", validate(productSchema), createProduct);
productRouter.get("/", getAllProducts);
productRouter.get("/:id", getProductById);
productRouter.put("/:id", validate(productSchema), updateProduct);
productRouter.delete("/:id", deleteProduct);

productRouter.get("/buy/:id", buyProduct);
productRouter.post("/webhooks/low-stock", lowStock);

export default productRouter;
