import { Router, type Request, type Response } from "express";
import { z } from "zod";
import { requireAdmin } from "../middleware/admin-auth.js";
import { imageUpload } from "../middleware/image-upload.js";
import { Blog } from "../models/blog.model.js";
import { createBlogSlug } from "../services/blog-slug.service.js";
import { deleteImage, uploadImage } from "../services/cloudinary-image.service.js";

const adminBlogsRouter = Router();

const blogDataSchema = z.object({
  title: z.string().trim().min(4).max(160),
  slug: z
    .string()
    .trim()
    .min(2)
    .max(180)
    .transform(createBlogSlug)
    .pipe(
      z
        .string()
        .min(2)
        .max(180)
        .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
    ),
  excerpt: z.string().trim().min(20).max(280),
  content: z.string().trim().min(20).max(20000),
  status: z.enum(["draft", "published"]),
});

interface UploadedImage {
  publicId: string;
  url: string;
}

function isDuplicateKeyError(error: unknown): boolean {
  return (
    typeof error === "object" &&
    error !== null &&
    "code" in error &&
    error.code === 11000
  );
}

async function removeUnusedCover(image: UploadedImage | undefined): Promise<void> {
  if (!image) return;
  try {
    await deleteImage(image.publicId);
  } catch (error) {
    console.error("Failed to clean up an unused blog cover image:", error);
  }
}

adminBlogsRouter.use(requireAdmin);

adminBlogsRouter.get("/", async (_request, response) => {
  const blogs = await Blog.find().sort({ updatedAt: -1 }).lean();
  response.status(200).json({ blogs });
});

const saveBlogHandler = async (
  request: Request,
  response: Response,
) => {
  const isUpdate = request.method === "PATCH";
  const blogId = request.params.blogId;

  if (
    isUpdate &&
    (typeof blogId !== "string" || !/^[a-f\d]{24}$/i.test(blogId))
  ) {
    response.status(400).json({ message: "Invalid blog post ID" });
    return;
  }

  const existingBlog = isUpdate ? await Blog.findById(blogId) : null;
  if (isUpdate && !existingBlog) {
    response.status(404).json({ message: "Blog post not found" });
    return;
  }

  const rawData = request.body.data;
  if (typeof rawData !== "string") {
    response.status(400).json({ message: "Blog post details are required" });
    return;
  }

  let data: unknown;
  try {
    data = JSON.parse(rawData);
  } catch {
    response.status(400).json({ message: "Blog post details are invalid" });
    return;
  }

  const parsed = blogDataSchema.safeParse(data);
  if (!parsed.success) {
    response.status(400).json({
      message: parsed.error.issues[0]?.message ?? "Check the blog post details",
    });
    return;
  }

  const duplicateSlug = await Blog.findOne({
    slug: parsed.data.slug,
    ...(existingBlog ? { _id: { $ne: existingBlog._id } } : {}),
  })
    .select("_id")
    .lean();
  if (duplicateSlug) {
    response.status(409).json({
      message: "That URL slug is already in use. Choose another slug.",
    });
    return;
  }

  const uploadedFile = request.file;
  if (uploadedFile && uploadedFile.size > 8 * 1024 * 1024) {
    response.status(413).json({ message: "Cover image must be 8 MB or smaller" });
    return;
  }

  let uploadedCover: UploadedImage | undefined;
  try {
    if (uploadedFile) {
      uploadedCover = await uploadImage(uploadedFile.buffer, "blog");
    }

    const now = new Date();
    const publishedAt =
      parsed.data.status === "published"
        ? existingBlog?.status === "published"
          ? existingBlog.publishedAt ?? now
          : now
        : null;
    const blogValues = {
      ...parsed.data,
      coverImage:
        uploadedCover ??
        existingBlog?.coverImage ??
        null,
      publishedAt,
    };

    const blog = existingBlog
      ? await Blog.findByIdAndUpdate(existingBlog._id, blogValues, {
          new: true,
          runValidators: true,
        })
      : await Blog.create(blogValues);

    if (!blog) {
      await removeUnusedCover(uploadedCover);
      response.status(404).json({ message: "Blog post not found" });
      return;
    }

    if (
      uploadedCover &&
      existingBlog?.coverImage?.publicId &&
      existingBlog.coverImage.publicId !== uploadedCover.publicId
    ) {
      try {
        await deleteImage(existingBlog.coverImage.publicId);
      } catch (error) {
        console.error("Failed to delete the replaced blog cover image:", error);
        response.status(isUpdate ? 200 : 201).json({
          blog,
          warning:
            "The post was saved, but its previous cover image could not be removed.",
        });
        return;
      }
    }

    response.status(isUpdate ? 200 : 201).json({ blog });
  } catch (error) {
    await removeUnusedCover(uploadedCover);

    if (isDuplicateKeyError(error)) {
      response.status(409).json({
        message: "That URL slug is already in use. Choose another slug.",
      });
      return;
    }

    throw error;
  }
};

adminBlogsRouter.post("/", imageUpload.single("coverImage"), saveBlogHandler);
adminBlogsRouter.patch(
  "/:blogId",
  imageUpload.single("coverImage"),
  saveBlogHandler,
);

export { adminBlogsRouter };
