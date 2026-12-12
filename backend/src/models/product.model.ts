import mongoose from "mongoose";

const productImageSchema = new mongoose.Schema(
  {
    url: { type: String, required: true },
    publicId: { type: String, required: true },
    isPrimary: { type: Boolean, default: false },
  },
  { _id: false },
);

const productColorSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 40 },
    hex: { type: String, required: true, match: /^#[0-9a-fA-F]{6}$/ },
    imageUrl: { type: String, default: null },
  },
  { _id: false },
);

const productVariantSchema = new mongoose.Schema(
  {
    size: { type: String, required: true, trim: true, maxlength: 32 },
    colorName: { type: String, required: true, trim: true, maxlength: 40 },
    colorHex: { type: String, required: true, match: /^#[0-9a-fA-F]{6}$/ },
    stock: { type: Number, required: true, min: 0 },
    extraPrice: { type: Number, required: true, min: 0, default: 0 },
  },
  { _id: false },
);

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 120 },
    description: { type: String, required: true, trim: true, maxlength: 3000 },
    sku: {
      type: String,
      required: true,
      unique: true,
      sparse: true,
      trim: true,
      uppercase: true,
      maxlength: 64,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      sparse: true,
      trim: true,
      lowercase: true,
      maxlength: 200,
    },
    brand: { type: String, required: true, trim: true, maxlength: 80 },
    sections: { type: [String], required: true, default: [] },
    type: { type: String, required: true, trim: true, maxlength: 60 },
    category: { type: String, trim: true, maxlength: 60 },
    tags: {
      type: [String],
      enum: ["new-arrival", "sale"],
      default: [],
    },
    price: { type: Number, required: true, min: 0 },
    salePrice: { type: Number, min: 0, default: null },
    saleStartsAt: { type: Date, default: null },
    saleEndsAt: { type: Date, default: null },
    costPrice: { type: Number, min: 0, default: null },
    sizeType: {
      type: String,
      enum: ["alphabet", "number", "kids-age", "free-size", "custom"],
      required: true,
    },
    sizes: { type: [String], required: true },
    colors: { type: [productColorSchema], required: true },
    variants: { type: [productVariantSchema], required: true },
    images: { type: [productImageSchema], required: true },
    imageUrl: { type: String, required: true },
    imagePublicId: { type: String, required: true },
    sizeChartImage: { type: productImageSchema, default: null },
    fabric: { type: String, trim: true, maxlength: 120, default: null },
    fit: { type: String, trim: true, maxlength: 120, default: null },
    careInstructions: { type: [String], default: [] },
    ageRange: { type: String, trim: true, maxlength: 40, default: null },
    modelHeight: { type: Number, min: 1, default: null },
    modelSize: { type: String, trim: true, maxlength: 32, default: null },
    construction: {
      type: String,
      enum: ["stitched", "unstitched"],
      default: null,
    },
    status: { type: String, enum: ["active", "draft"], default: "draft" },
    featured: { type: Boolean, default: false },
    stock: { type: Number, required: true, min: 0, default: 0 },
  },
  { timestamps: true },
);

export const Product =
  mongoose.models.Product ?? mongoose.model("Product", productSchema);
