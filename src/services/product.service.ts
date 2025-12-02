import Product from "../types/product";
import pool from "../db/pool";

export const creatingProduct = async (
  product: Product
): Promise<Product> | never => {
  try {
    // product data
    const { name, price, stock, category } = product;
    // category id
    let category_id: number;

    // check if category exists
    const getCategory = await pool.query(
      `SELECT * FROM "Categories" WHERE "name" = $1`,
      [category]
    );

    // category management
    if (getCategory.rows[0]) {
      category_id = getCategory.rows[0].id;
    } else {
      const insertCategory = await pool.query(
        `INSERT INTO "Categories" (name) VALUES ($1) RETURNING *`,
        [category]
      );
      category_id = insertCategory.rows[0].id;
    }

    // creating product
    const insertProduct = await pool.query(
      `INSERT INTO "Products" (name, price, stock, category_id) VALUES ($1, $2, $3, $4) RETURNING *`,
      [name, price, stock, category_id]
    );

    // return product
    return insertProduct.rows[0];
  } catch (error) {
    console.log(error);
    throw error;
  }
};

export const gettingAllProducts = async (
  query: string
): Promise<Product[]> | never => {
  try {
    const products = await pool.query(query);
    return products.rows;
  } catch (error) {
    throw error;
  }
};

export const gettingProductById = async (
  id: number
): Promise<Product> | never => {
  try {
    const product = await pool.query(
      `SELECT p."id", p."name", p."price", p."stock", c."name" as "category", p."created_at", p."updated_at" FROM "Products" p INNER JOIN "Categories" c ON p."category_id" = c."id" WHERE p."id" = $1`,
      [id]
    );
    return product.rows[0];
  } catch (error) {
    throw error;
  }
};

export const updatingProduct = async (
  product: Product
): Promise<Product> | never => {
  try {
    const { id, name, price, stock, category } = product;

    // category id
    let category_id: number;

    // check if category exists
    const getCategory = await pool.query(
      `SELECT * FROM "Categories" WHERE "name" = $1`,
      [category]
    );

    // category management
    if (getCategory.rows[0]) {
      category_id = getCategory.rows[0].id;
    } else {
      const insertCategory = await pool.query(
        `INSERT INTO "Categories" (name) VALUES ($1) RETURNING *`,
        [category]
      );
      category_id = insertCategory.rows[0].id;
    }

    // creating product
    const insertProduct = await pool.query(
      `UPDATE "Products" SET "name" = $1, "price" = $2, "stock" = $3, "category_id" = $4, "updated_at" = NOW() WHERE "id" = $5 RETURNING *`,
      [name, price, stock, category_id, id]
    );

    // return product
    return insertProduct.rows[0];
  } catch (error) {
    throw error;
  }
};

export const deletingProduct = async (id: number): Promise<void> | never => {
  try {
    await pool.query(`DELETE FROM "Products" WHERE "id" = $1`, [id]);
  } catch (error) {
    throw error;
  }
};

export const getCategoryId = async (
  category: string
): Promise<number | null> | never => {
  try {
    const getCategory = await pool.query(
      `SELECT * FROM "Categories" WHERE "name" = $1`,
      [category]
    );
    return getCategory.rows[0] ? getCategory.rows[0].id : null;
  } catch (error) {
    console.log(error);
    throw error;
  }
};
