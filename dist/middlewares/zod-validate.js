"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const validate = (schema) => (req, res, next) => {
    try {
        schema.parse(req.body);
        next();
    }
    catch (error) {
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
exports.default = validate;
