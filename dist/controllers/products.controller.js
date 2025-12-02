"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.lowStock = exports.buyProduct = exports.deleteProduct = exports.updateProduct = exports.getProductById = exports.getAllProducts = exports.createProduct = void 0;
const product_service_1 = require("../services/product.service");
const axios_1 = __importDefault(require("axios"));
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
const getAllProducts = async (req, res) => {
    try {
        const { search, category, minPrice, maxPrice } = req.query;
        let query = `SELECT "p"."id", "p"."name", "p"."price", "p"."stock", "c"."name" as "category", "p"."created_at", "p"."updated_at" FROM "Products" "p" INNER JOIN "Categories" "c" ON "p"."category_id" = "c"."id"`;
        let conditions = [];
        if (search)
            conditions.push(`"p"."name" ILIKE '%${search}%'`);
        if (category) {
            const category_id = await (0, product_service_1.getCategoryId)(String(category));
            conditions.push(`"p"."category_id" = ${category_id}`);
        }
        if (minPrice)
            conditions.push(`"p"."price" >= ${minPrice}`);
        if (maxPrice)
            conditions.push(`"p"."price" <= ${maxPrice}`);
        if (conditions.length > 0) {
            query += ` WHERE ${conditions.join(" AND ")}`;
        }
        // getting products
        const products = await (0, product_service_1.gettingAllProducts)(query);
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
const buyProduct = async (req, res) => {
    try {
        // getting product id
        const { id } = req.params;
        // getting product
        const product = await (0, product_service_1.gettingProductById)(Number(id));
        if (!product)
            return res.status(404).json({ message: "Product not found" });
        // check if stock is greater than 0
        if (product.stock === 0)
            return res.status(400).json({ message: "Product out of stock" });
        // updating product
        await (0, product_service_1.updatingProduct)({
            id: Number(id),
            name: product.name,
            price: product.price,
            stock: product.stock - 1,
            category: product.category,
        });
        if (product.stock <= 6) {
            await axios_1.default.post(`${process.env.SERVER_URL}/products/webhooks/low-stock`, {
                product_id: product.id,
                stock: product.stock,
            });
        }
        return res.status(200).json({ message: "Product bought" });
    }
    catch (error) {
        return res.status(500).json({ message: "Internal server error" });
    }
};
exports.buyProduct = buyProduct;
const lowStock = async (req, res) => {
    try {
        const { product_id, stock } = req.body;
        console.log({ product_id, stock, message: "Out of stock" });
        return res.status(200).json({ message: "Product low of stock" });
    }
    catch (error) {
        return res.status(500).json({ message: "Internal server error" });
    }
};
exports.lowStock = lowStock;
