import { Router } from "express";
import {
  createProduct,
  deleteProduct,
  getAllProducts,
  getProductById,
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

export default productRouter;
