import express from "express";
import {
  createCategory,
  getAllCategories,
  getCategoryById,
  updateCategory,
  deleteCategory,
} from "../controllers/categoryController.js";

const router = express.Router();

// ✅ CREATE
router.post("/create", createCategory);

// ✅ GET ALL
router.get("/all", getAllCategories);

// ✅ GET BY ID (FIXED)
router.get("/get/:id", getCategoryById);

// ✅ UPDATE
router.put("/update/:id", updateCategory);

// ✅ DELETE
router.delete("/delete/:id", deleteCategory);

export default router;