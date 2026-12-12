import bcrypt from "bcryptjs";
import { Router } from "express";
import { rateLimit } from "express-rate-limit";
import jwt from "jsonwebtoken";
import { z } from "zod";
import { env } from "../config/env.js";
import { adminCookieName, requireAdmin } from "../middleware/admin-auth.js";
import { imageUpload } from "../middleware/image-upload.js";
import { AdminProfile } from "../models/admin-profile.model.js";
import { deleteImage, uploadImage } from "../services/cloudinary-image.service.js";

const adminAuthRouter = Router();
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: true,
  legacyHeaders: false,
});

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

const profileSchema = z.object({
  displayName: z.string().trim().min(2).max(60),
});

let adminPasswordHash: Promise<string> | undefined;

function getAdminPasswordHash(): Promise<string> {
  if (!adminPasswordHash) {
    adminPasswordHash = bcrypt.hash(env.ADMIN_PASSWORD, 12);
  }

  return adminPasswordHash;
}

function cookieOptions() {
  return {
    httpOnly: true,
    secure: env.NODE_ENV === "production",
    sameSite: "lax" as const,
    path: "/api/admin",
  };
}

adminAuthRouter.post("/login", loginLimiter, async (request, response) => {
  const parsed = loginSchema.safeParse(request.body);
  if (!parsed.success) {
    response.status(400).json({ message: "Enter a valid email and password" });
    return;
  }

  const passwordMatches = await bcrypt.compare(
    parsed.data.password,
    await getAdminPasswordHash(),
  );
  const emailMatches =
    parsed.data.email.trim().toLowerCase() === env.ADMIN_EMAIL.toLowerCase();

  if (!emailMatches || !passwordMatches) {
    response.status(401).json({ message: "Email or password is incorrect" });
    return;
  }

  const token = jwt.sign({ role: "admin" }, env.JWT_SECRET, {
    expiresIn: "12h",
  });
  response.cookie(adminCookieName, token, {
    ...cookieOptions(),
    maxAge: 12 * 60 * 60 * 1000,
  });
  response.status(200).json({ message: "Login successful" });
});

adminAuthRouter.get("/me", requireAdmin, async (_request, response) => {
  const profile = await AdminProfile.findOne({ key: "primary" }).lean();
  response.status(200).json({
    email: env.ADMIN_EMAIL,
    displayName: profile?.displayName ?? null,
    avatarUrl: profile?.avatarUrl ?? null,
  });
});

adminAuthRouter.patch("/profile", requireAdmin, async (request, response) => {
  const parsed = profileSchema.safeParse(request.body);
  if (!parsed.success) {
    response.status(400).json({ message: "Name must be between 2 and 60 characters" });
    return;
  }

  const profile = await AdminProfile.findOneAndUpdate(
    { key: "primary" },
    { $set: { displayName: parsed.data.displayName } },
    { new: true, upsert: true, runValidators: true, setDefaultsOnInsert: true },
  ).lean();

  response.status(200).json({
    displayName: profile.displayName,
    avatarUrl: profile.avatarUrl,
  });
});

adminAuthRouter.post(
  "/avatar",
  requireAdmin,
  imageUpload.single("image"),
  async (request, response) => {
    if (!request.file) {
      response.status(400).json({ message: "Choose a PNG, JPEG, or WebP image" });
      return;
    }

    const uploaded = await uploadImage(request.file.buffer, "profile");

    try {
      const profile = await AdminProfile.findOneAndUpdate(
        { key: "primary" },
        {
          $set: {
            avatarUrl: uploaded.url,
            avatarPublicId: uploaded.publicId,
          },
        },
        { new: true, upsert: true, runValidators: true, setDefaultsOnInsert: true },
      ).lean();

      response.status(200).json({
        displayName: profile.displayName,
        avatarUrl: profile.avatarUrl,
      });
    } catch (error) {
      try {
        await deleteImage(uploaded.publicId);
      } catch (cleanupError) {
        console.error("Failed to clean up an unused profile image:", cleanupError);
      }

      throw error;
    }
  },
);

adminAuthRouter.post("/logout", (_request, response) => {
  response.clearCookie(adminCookieName, cookieOptions());
  response.sendStatus(204);
});

export { adminAuthRouter };
