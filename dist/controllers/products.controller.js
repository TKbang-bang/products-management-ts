"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteProduct = exports.updateProduct = exports.getProductById = exports.getAllProducts = exports.createProduct = void 0;
const product_service_1 = require("../services/product.service");
const createProduct = async (req, res) => {
    try {
        const { name, price, stock, category } = req.body;
        const product = await (0, product_service_1.creatingProduct)({ name, price, stock, category });
        return res.status(201).json({ message: "Product created", product });
    }
    catch (error) {
        return res.status(500).json({ message: "Internal server error" });
    }
};
exports.createProduct = createProduct;
const getAllProducts = async (_, res) => {
    try {
        // getting products
        const products = await (0, product_service_1.gettingAllProducts)();
        return res.status(200).json({ products });
    }
    catch (error) {
        return res.status(500).json({ message: "Internal server error" });
    }
};
exports.getAllProducts = getAllProducts;
const getProductById = async (req, res) => {
    try {
        // getting product id
        const { id } = req.params;
        // getting product
        const product = await (0, product_service_1.gettingProductById)(Number(id));
        if (!product)
            return res.status(404).json({ message: "Product not found" });
        return res.status(200).json({ product });
    }
    catch (error) {
        return res.status(500).json({ message: "Internal server error" });
    }
};
exports.getProductById = getProductById;
const updateProduct = async (req, res) => {
    console.log("Hello world");
    try {
        // getting product id and updating product values
        const { id } = req.params;
        const { name, price, stock, category } = req.body;
        // getting product
        const product = await (0, product_service_1.gettingProductById)(Number(id));
        if (!product)
            return res.status(404).json({ message: "Product not found" });
        // updating product
        const updatedProduct = await (0, product_service_1.updatingProduct)({
            id: Number(id),
            name,
            price,
            stock,
            category,
        });
        return res
            .status(200)
            .json({ message: "Product updated", product: updatedProduct });
    }
    catch (error) {
        return res.status(500).json({ message: "Internal server error" });
    }
};
exports.updateProduct = updateProduct;
const deleteProduct = async (req, res) => {
    try {
        // getting product id
        const { id } = req.params;
        // getting product
        const product = await (0, product_service_1.gettingProductById)(Number(id));
        if (!product)
            return res.status(404).json({ message: "Product not found" });
        // deleting product
        await (0, product_service_1.deletingProduct)(Number(id));
        return res.status(200).json({ message: "Product deleted" });
    }
    catch (error) {
        return res.status(500).json({ message: "Internal server error" });
    }
};
exports.deleteProduct = deleteProduct;
