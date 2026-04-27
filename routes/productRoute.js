import express from "express";
import {
  createProduct,
  getAllProducts,
  getProductById,
  updateProduct,
  deleteProduct,
} from "../controllers/productController.js";

const router = express.Router();

// CREATE
router.post("/create", createProduct);

// GET ALL
router.get("/all", getAllProducts);

// GET ONE
router.get("/get/:id", getProductById);

// UPDATE
router.put("/update/:id", updateProduct);

// DELETE
router.delete("/delete/:id", deleteProduct);

export default router;