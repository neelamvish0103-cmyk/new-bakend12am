import Product from "../models/Product.js";

/* ➤ CREATE PRODUCT */
export const createProduct = async (req, res) => {
  try {
    const {
      name,
      category,
      images,
      description,
      price,
      discountPrice,
      offer,
      returnPolicy,
      deliveryInfo,
      colors,
      stock,
      brand,
    } = req.body;

    // ✅ REQUIRED VALIDATION
    if (!name || !price || !category || !images) {
      return res.status(400).json({
        message: "Name, Price, Category, Images are required",
      });
    }

    const product = await Product.create({
      name,
      category,
      images,
      description,
      price,
      discountPrice,
      offer,
      returnPolicy,
      deliveryInfo,
      colors,
      stock,
      brand,
    });

    res.status(201).json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/* ➤ GET ALL */
export const getAllProducts = async (req, res) => {
  try {
    const products = await Product.find().populate("category");
    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/* ➤ GET ONE */
export const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id).populate("category");

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.status(200).json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/* ➤ UPDATE PRODUCT */
export const updateProduct = async (req, res) => {
  try {
    const updated = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.status(200).json(updated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/* ➤ DELETE PRODUCT */
export const deleteProduct = async (req, res) => {
  try {
    const deleted = await Product.findByIdAndDelete(req.params.id);

    if (!deleted) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.status(200).json({ message: "Product deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};