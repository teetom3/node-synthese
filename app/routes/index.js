import express from "express";
import userRoutes from "./user.js";
import productRoutes from "./product.js";

const router = express.Router();

router.use("/products", productRoutes);
router.use("/auth", userRoutes);

export default router;
