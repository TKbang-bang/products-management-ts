"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.productSchema = void 0;
const zod_1 = require("zod");
exports.productSchema = zod_1.z.object({
    name: zod_1.z.string().min(2).max(30),
    price: zod_1.z.number().min(1).max(100000),
    stock: zod_1.z.number().min(1).max(1000),
    category: zod_1.z.string().min(2).max(30),
});
