import mongoose from "mongoose";

const categorySchema = new mongoose.Schema(
  {
    categoryName: {
      type: String,
      required: true,
    },

    image: {
      type: String,
      required: true,
    },

    price: {
      type: Number,
      required: true,
    },

    discountPrice: {
      type: Number,
    },

    offers: {
      type: String,
    },

    returnPolicy: {
      type: String,
    },

    deliveryDetails: {
      type: String,
    },

    description: {
      type: String,
    },

    totalProducts: {
      type: Number,
      default: 0,
    },

    isActive: {
      type: Boolean,
      default: true,
    },

    colors: {
      type: [String], // ["red", "blue"]
      default: [],
    },
  },
  { timestamps: true }
);

export default mongoose.model("Category", categorySchema);