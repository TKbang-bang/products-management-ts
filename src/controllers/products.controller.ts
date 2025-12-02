import { Response, Request } from "express";
import Product from "../types/product";
import {
  creatingProduct,
  deletingProduct,
  getCategoryId,
  gettingAllProducts,
  gettingProductById,
  updatingProduct,
} from "../services/product.service";
import axios from "axios";

export const createProduct = async (
  req: Request,
  res: Response
): Promise<Response> => {
  try {
    const { name, price, stock, category } = req.body as Product;

    const product = await creatingProduct({ name, price, stock, category });

    return res.status(201).json({ message: "Product created", product });
  } catch (error) {
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const getAllProducts = async (req: Request, res: Response) => {
  try {
    const { search, category, minPrice, maxPrice } = req.query;
    let query = `SELECT "p"."id", "p"."name", "p"."price", "p"."stock", "c"."name" as "category", "p"."created_at", "p"."updated_at" FROM "Products" "p" INNER JOIN "Categories" "c" ON "p"."category_id" = "c"."id"`;
    let conditions: string[] = [];

    if (search) conditions.push(`"p"."name" ILIKE '%${search}%'`);
    if (category) {
      const category_id = await getCategoryId(String(category));
      conditions.push(`"p"."category_id" = ${category_id}`);
    }
    if (minPrice) conditions.push(`"p"."price" >= ${minPrice}`);
    if (maxPrice) conditions.push(`"p"."price" <= ${maxPrice}`);

    if (conditions.length > 0) {
      query += ` WHERE ${conditions.join(" AND ")}`;
    }

    // getting products
    const products = await gettingAllProducts(query);

    return res.status(200).json({ products });
  } catch (error) {
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const getProductById = async (
  req: Request,
  res: Response
): Promise<Response> => {
  try {
    // getting product id
    const { id } = req.params;

    // getting product
    const product = await gettingProductById(Number(id));
    if (!product) return res.status(404).json({ message: "Product not found" });

    return res.status(200).json({ product });
  } catch (error) {
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const updateProduct = async (
  req: Request,
  res: Response
): Promise<Response> => {
  try {
    // getting product id and updating product values
    const { id } = req.params;
    const { name, price, stock, category } = req.body as Product;

    // getting product
    const product = await gettingProductById(Number(id));
    if (!product) return res.status(404).json({ message: "Product not found" });

    // updating product
    const updatedProduct = await updatingProduct({
      id: Number(id),
      name,
      price,
      stock,
      category,
    });

    return res
      .status(200)
      .json({ message: "Product updated", product: updatedProduct });
  } catch (error) {
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const deleteProduct = async (
  req: Request,
  res: Response
): Promise<Response> => {
  try {
    // getting product id
    const { id } = req.params;

    // getting product
    const product = await gettingProductById(Number(id));
    if (!product) return res.status(404).json({ message: "Product not found" });

    // deleting product
    await deletingProduct(Number(id));

    return res.status(200).json({ message: "Product deleted" });
  } catch (error) {
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const buyProduct = async (
  req: Request,
  res: Response
): Promise<Response> => {
  try {
    // getting product id
    const { id } = req.params;

    // getting product
    const product = await gettingProductById(Number(id));
    if (!product) return res.status(404).json({ message: "Product not found" });

    // check if stock is greater than 0
    if (product.stock === 0)
      return res.status(400).json({ message: "Product out of stock" });

    // updating product
    await updatingProduct({
      id: Number(id),
      name: product.name,
      price: product.price,
      stock: product.stock - 1,
      category: product.category,
    });

    if (product.stock <= 6) {
      await axios.post(
        `${process.env.SERVER_URL}/products/webhooks/low-stock`,
        {
          product_id: product.id,
          stock: product.stock,
        }
      );
    }

    return res.status(200).json({ message: "Product bought" });
  } catch (error) {
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const lowStock = async (
  req: Request,
  res: Response
): Promise<Response> => {
  try {
    const { product_id, stock } = req.body;

    console.log({ product_id, stock, message: "Out of stock" });

    return res.status(200).json({ message: "Product low of stock" });
  } catch (error) {
    return res.status(500).json({ message: "Internal server error" });
  }
};
