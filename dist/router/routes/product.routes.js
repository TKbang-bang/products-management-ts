"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const products_controller_1 = require("../../controllers/products.controller");
const zod_validate_1 = __importDefault(require("../../middlewares/zod-validate"));
const product_validation_1 = require("../../validations/product.validation");
const productRouter = (0, express_1.Router)();
productRouter.post("/", (0, zod_validate_1.default)(product_validation_1.productSchema), products_controller_1.createProduct);
productRouter.get("/", products_controller_1.getAllProducts);
productRouter.get("/:id", products_controller_1.getProductById);
productRouter.put("/:id", (0, zod_validate_1.default)(product_validation_1.productSchema), products_controller_1.updateProduct);
productRouter.delete("/:id", products_controller_1.deleteProduct);
productRouter.get("/buy/:id", products_controller_1.buyProduct);
productRouter.post("/webhooks/low-stock", products_controller_1.lowStock);
exports.default = productRouter;
