import { ZodSchema } from "zod";
import { Request, Response, NextFunction } from "express";

const validate =
  (schema: ZodSchema) => (req: Request, res: Response, next: NextFunction) => {
    try {
      schema.parse(req.body);
      next();
    } catch (error: any) {
      return res.status(400).json({
        message: "Invalid data",
        requiredData: {
          name: "String",
          price: "Number",
          stock: "Number",
          category: "String",
        },
        errors: error.errors,
      });
    }
  };

export default validate;
