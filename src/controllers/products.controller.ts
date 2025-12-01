import { Response, Request } from "express";
import Product from "../types/product";
import {
  creatingProduct,
  deletingProduct,
  gettingAllProducts,
  gettingProductById,
  updatingProduct,
} from "../services/product.service";

export const createProduct = async (req: Request, res: Response) => {
  try {
    const { name, price, stock, category } = req.body as Product;

    const product = await creatingProduct({ name, price, stock, category });

    return res.status(201).json({ message: "Product created", product });
  } catch (error) {
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const getAllProducts = async (_: Request, res: Response) => {
  try {
    // getting products
    const products = await gettingAllProducts();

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

export const updateProduct = async (req: Request, res: Response) => {
  console.log("Hello world");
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
