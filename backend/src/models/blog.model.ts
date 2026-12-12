import mongoose from "mongoose";

const blogImageSchema = new mongoose.Schema(
  {
    url: { type: String, required: true },
    publicId: { type: String, required: true },
  },
  { _id: false },
);

const blogSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 160 },
    slug: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
      maxlength: 180,
    },
    excerpt: { type: String, required: true, trim: true, maxlength: 280 },
    content: { type: String, required: true, trim: true, maxlength: 20000 },
    coverImage: { type: blogImageSchema, default: null },
    status: {
      type: String,
      enum: ["draft", "published"],
      default: "draft",
      required: true,
    },
    publishedAt: { type: Date, default: null },
  },
  { timestamps: true },
);

export const Blog =
  mongoose.models.Blog ?? mongoose.model("Blog", blogSchema);
