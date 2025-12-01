import { z } from "zod";

export const productSchema = z.object({
  name: z.string().min(2).max(30),
  price: z.number().min(1).max(100000),
  stock: z.number().min(1).max(1000),
  category: z.string().min(2).max(30),
});
