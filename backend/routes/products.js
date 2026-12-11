import express from "express";
import {
  getProducts,
  getSingleProduct,
  createProduct,
  updateProduct,
  deleteProduct
} from "../controller/productController.js";

import { isAuthenticatedUser, isAdmin } from "../middleware/auth.js";

const router = express.Router();

router.get("/products", getProducts);
router.get("/products/:id", getSingleProduct);
router.post("/admin/products", isAuthenticatedUser, isAdmin, createProduct);
router.put("/admin/products/:id", isAuthenticatedUser, isAdmin, updateProduct);
router.delete("/admin/products/:id", isAuthenticatedUser, isAdmin, deleteProduct);

export default router;
