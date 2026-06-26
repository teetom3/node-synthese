import express from "express";
import {
  createProduct,
  getProducts,
  updateProduct,
  deleteProduct,
} from "../controllers/product.js";
import { authenticate } from "../middlewares/auth.js";
import { checkProductOwnership } from "../middlewares/access.js";
import { validateProductRequest } from "../middlewares/validateProductRequest.js";

const router = express.Router();

router.use(authenticate);

router.get("/", getProducts);
router.post("/", validateProductRequest, createProduct);
router.put("/:id", checkProductOwnership, validateProductRequest, updateProduct);
router.delete("/:id", checkProductOwnership, deleteProduct);

export default router;
