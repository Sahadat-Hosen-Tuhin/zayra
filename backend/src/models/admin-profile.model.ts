import mongoose from "mongoose";

const adminProfileSchema = new mongoose.Schema(
  {
    key: { type: String, required: true, unique: true, default: "primary" },
    displayName: { type: String, trim: true, maxlength: 60, default: null },
    avatarUrl: { type: String, default: null },
    avatarPublicId: { type: String, default: null },
  },
  { timestamps: true },
);

export const AdminProfile =
  mongoose.models.AdminProfile ??
  mongoose.model("AdminProfile", adminProfileSchema);
