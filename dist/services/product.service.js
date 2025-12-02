"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getCategoryId = exports.deletingProduct = exports.updatingProduct = exports.gettingProductById = exports.gettingAllProducts = exports.creatingProduct = void 0;
const pool_1 = __importDefault(require("../db/pool"));
const creatingProduct = async (product) => {
    try {
        // product data
        const { name, price, stock, category } = product;
        // category id
        let category_id;
        // check if category exists
        const getCategory = await pool_1.default.query(`SELECT * FROM "Categories" WHERE "name" = $1`, [category]);
        // category management
        if (getCategory.rows[0]) {
            category_id = getCategory.rows[0].id;
        }
        else {
            const insertCategory = await pool_1.default.query(`INSERT INTO "Categories" (name) VALUES ($1) RETURNING *`, [category]);
            category_id = insertCategory.rows[0].id;
        }
        // creating product
        const insertProduct = await pool_1.default.query(`INSERT INTO "Products" (name, price, stock, category_id) VALUES ($1, $2, $3, $4) RETURNING *`, [name, price, stock, category_id]);
        // return product
        return insertProduct.rows[0];
    }
    catch (error) {
        console.log(error);
        throw error;
    }
};
exports.creatingProduct = creatingProduct;
const gettingAllProducts = async (query) => {
    try {
        const products = await pool_1.default.query(query);
        return products.rows;
    }
    catch (error) {
        throw error;
    }
};
exports.gettingAllProducts = gettingAllProducts;
const gettingProductById = async (id) => {
    try {
        const product = await pool_1.default.query(`SELECT p."id", p."name", p."price", p."stock", c."name" as "category", p."created_at", p."updated_at" FROM "Products" p INNER JOIN "Categories" c ON p."category_id" = c."id" WHERE p."id" = $1`, [id]);
        return product.rows[0];
    }
    catch (error) {
        throw error;
    }
};
exports.gettingProductById = gettingProductById;
const updatingProduct = async (product) => {
    try {
        const { id, name, price, stock, category } = product;
        // category id
        let category_id;
        // check if category exists
        const getCategory = await pool_1.default.query(`SELECT * FROM "Categories" WHERE "name" = $1`, [category]);
        // category management
        if (getCategory.rows[0]) {
            category_id = getCategory.rows[0].id;
        }
        else {
            const insertCategory = await pool_1.default.query(`INSERT INTO "Categories" (name) VALUES ($1) RETURNING *`, [category]);
            category_id = insertCategory.rows[0].id;
        }
        // creating product
        const insertProduct = await pool_1.default.query(`UPDATE "Products" SET "name" = $1, "price" = $2, "stock" = $3, "category_id" = $4, "updated_at" = NOW() WHERE "id" = $5 RETURNING *`, [name, price, stock, category_id, id]);
        // return product
        return insertProduct.rows[0];
    }
    catch (error) {
        throw error;
    }
};
exports.updatingProduct = updatingProduct;
const deletingProduct = async (id) => {
    try {
        await pool_1.default.query(`DELETE FROM "Products" WHERE "id" = $1`, [id]);
    }
    catch (error) {
        throw error;
    }
};
exports.deletingProduct = deletingProduct;
const getCategoryId = async (category) => {
    try {
        const getCategory = await pool_1.default.query(`SELECT * FROM "Categories" WHERE "name" = $1`, [category]);
        return getCategory.rows[0] ? getCategory.rows[0].id : null;
    }
    catch (error) {
        console.log(error);
        throw error;
    }
};
exports.getCategoryId = getCategoryId;
