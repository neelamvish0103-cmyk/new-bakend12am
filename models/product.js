import mongoose from "mongoose";

const reviewSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
    rating: {
      type: Number,
      min: 1,
      max: 5,
      required: true,
    },
    comment: {
      type: String,
    },
  },
  { timestamps: true }
);

const productSchema = new mongoose.Schema(
  {
    // 🔹 PRODUCT NAME
    name: {
      type: String,
      required: true,
      trim: true,
    },

    // 🔹 CATEGORY (Relation)
    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Category",
      required: true,
    },

    // 🔹 IMAGES (Multiple)
    images: [
      {
        type: String,
        required: true,
      },
    ],

    // 🔹 DESCRIPTION
    description: {
      type: String,
    },

    // 🔹 PRICE
    price: {
      type: Number,
      required: true,
    },

    discountPrice: {
      type: Number,
    },

    // 🔹 OFFER
    offer: {
      type: String,
    },

    // 🔹 POLICY
    returnPolicy: {
      type: String,
    },

    deliveryInfo: {
      type: String,
    },

    // 🔹 VARIANTS
    colors: [
      {
        type: String, // ["red", "blue"]
      },
    ],

    // 🔹 STOCK
    stock: {
      type: Number,
      default: 0,
    },

    // 🔹 STATUS
    isActive: {
      type: Boolean,
      default: true,
    },

    // 🔹 REVIEWS
    reviews: [reviewSchema],

    averageRating: {
      type: Number,
      default: 0,
    },

    // 🔹 FUTURE FIELDS
    brand: String,
    tags: [String], // ["new", "sale"]
    sku: String,

    isFeatured: {
      type: Boolean,
      default: false,
    },

    isBestSeller: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

export default mongoose.model("Product", productSchema);