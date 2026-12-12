import { Router, type RequestHandler } from "express";
import { z } from "zod";
import { imageUpload } from "../middleware/image-upload.js";
import { requireAdmin } from "../middleware/admin-auth.js";
import { Product } from "../models/product.model.js";
import { deleteImage, uploadImage } from "../services/cloudinary-image.service.js";
import { createProductSlug } from "../services/product-slug.service.js";

const adminProductsRouter = Router();
const maxProductImages = 5;
const maxProductSizes = 20;
const maxProductColors = 10;

function isValidDateOnly(value: string): boolean {
  const date = new Date(`${value}T00:00:00.000Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

const productDataSchema = z
  .object({
    name: z.string().trim().min(2).max(120),
    description: z.string().trim().min(5).max(3000),
    sku: z
      .string()
      .trim()
      .min(2)
      .max(64)
      .regex(/^[a-zA-Z0-9][a-zA-Z0-9_-]*$/)
      .transform((value) => value.toUpperCase()),
    brand: z.string().trim().min(1).max(80),
    sections: z.array(z.enum(["Men", "Women", "Kid's"])).min(1),
    type: z.string().trim().min(2).max(60),
    tags: z.array(z.enum(["new-arrival", "sale"])).default([]),
    price: z.number().finite().positive(),
    salePrice: z.number().finite().positive().optional(),
    saleStartsAt: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
    saleEndsAt: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
    costPrice: z.number().finite().nonnegative().optional(),
    sizeType: z.enum(["alphabet", "number", "kids-age", "free-size", "custom"]),
    sizes: z.array(z.string().trim().min(1).max(32)).min(1).max(maxProductSizes),
    colors: z
      .array(
        z.object({
          name: z.string().trim().min(1).max(40),
          hex: z.string().regex(/^#[0-9a-fA-F]{6}$/),
          imageIndex: z.number().int().min(0).optional(),
          imageUrl: z.string().url().nullable().optional(),
        }),
      )
      .min(1)
      .max(maxProductColors),
    variants: z
      .array(
        z.object({
          size: z.string().trim().min(1).max(32),
          colorName: z.string().trim().min(1).max(40),
          colorHex: z.string().regex(/^#[0-9a-fA-F]{6}$/),
          stock: z.number().int().nonnegative(),
          extraPrice: z.number().finite().nonnegative(),
        }),
      )
      .min(1)
      .max(200),
    primaryImageIndex: z.number().int().min(0).max(maxProductImages - 1),
    fabric: z.string().trim().max(120).optional(),
    fit: z.string().trim().max(120).optional(),
    careInstructions: z.array(z.string().trim().min(1).max(200)).max(15),
    ageRange: z.string().trim().max(40).optional(),
    modelHeight: z.number().finite().min(1).max(300).optional(),
    modelSize: z.string().trim().max(32).optional(),
    construction: z.enum(["stitched", "unstitched"]).optional(),
    status: z.enum(["active", "draft"]),
    featured: z.boolean(),
  })
  .superRefine((data, context) => {
    const hasSaleTag = data.tags.includes("sale");
    if (hasSaleTag && data.salePrice === undefined) {
      context.addIssue({
        code: "custom",
        message: "Enter a sale price for products tagged as on sale",
        path: ["salePrice"],
      });
    }

    if (!hasSaleTag && data.salePrice !== undefined) {
      context.addIssue({
        code: "custom",
        message: "Select the sale tag to use a sale price",
        path: ["salePrice"],
      });
    }

    if (data.salePrice !== undefined && data.salePrice >= data.price) {
      context.addIssue({
        code: "custom",
        message: "Sale price must be lower than the regular price",
        path: ["salePrice"],
      });
    }

    if ((data.saleStartsAt || data.saleEndsAt) && !hasSaleTag) {
      context.addIssue({
        code: "custom",
        message: "Sale dates require the on-sale tag",
        path: ["saleStartsAt"],
      });
    }

    if (
      data.saleStartsAt &&
      data.saleEndsAt &&
      data.saleStartsAt > data.saleEndsAt
    ) {
      context.addIssue({
        code: "custom",
        message: "Sale end date must be on or after the start date",
        path: ["saleEndsAt"],
      });
    }

    if (
      data.saleStartsAt &&
      !isValidDateOnly(data.saleStartsAt)
    ) {
      context.addIssue({
        code: "custom",
        message: "Enter a valid sale start date",
        path: ["saleStartsAt"],
      });
    }

    if (
      data.saleEndsAt &&
      !isValidDateOnly(data.saleEndsAt)
    ) {
      context.addIssue({
        code: "custom",
        message: "Enter a valid sale end date",
        path: ["saleEndsAt"],
      });
    }

    if (
      (data.sizeType === "free-size" && (data.sizes.length !== 1 || data.sizes[0] !== "Free Size")) ||
      (data.sizeType !== "free-size" && data.sizes.includes("Free Size"))
    ) {
      context.addIssue({
        code: "custom",
        message: "Size options do not match the selected size type",
        path: ["sizes"],
      });
    }

    const colorByName = new Map(
      data.colors.map((color) => [color.name.toLowerCase(), color]),
    );
    if (colorByName.size !== data.colors.length) {
      context.addIssue({
        code: "custom",
        message: "Color names must be unique",
        path: ["colors"],
      });
    }

    const expectedPairs = new Set(
      data.sizes.flatMap((size) =>
        data.colors.map((color) => `${size}\u0000${color.name.toLowerCase()}`),
      ),
    );
    const actualPairs = new Set<string>();

    for (const variant of data.variants) {
      const key = `${variant.size}\u0000${variant.colorName.toLowerCase()}`;
      const color = colorByName.get(variant.colorName.toLowerCase());
      if (!expectedPairs.has(key) || !color || color.hex !== variant.colorHex) {
        context.addIssue({
          code: "custom",
          message: "Each variant must use a selected size and color",
          path: ["variants"],
        });
        break;
      }

      if (actualPairs.has(key)) {
        context.addIssue({
          code: "custom",
          message: "A size and color combination can only be listed once",
          path: ["variants"],
        });
        break;
      }
      actualPairs.add(key);
    }

    if (actualPairs.size !== expectedPairs.size) {
      context.addIssue({
        code: "custom",
        message: "Add stock details for every size and color combination",
        path: ["variants"],
      });
    }
  });

interface UploadedImage {
  publicId: string;
  url: string;
}

interface ProductGalleryImage extends UploadedImage {
  isPrimary: boolean;
}

async function cleanUpImages(images: UploadedImage[]): Promise<void> {
  const results = await Promise.allSettled(
    images.map((image) => deleteImage(image.publicId)),
  );
  results.forEach((result) => {
    if (result.status === "rejected") {
      console.error("Failed to clean up an unused product image:", result.reason);
    }
  });
}

function isDuplicateKeyError(error: unknown): boolean {
  return (
    typeof error === "object" &&
    error !== null &&
    "code" in error &&
    error.code === 11000
  );
}

adminProductsRouter.use(requireAdmin);

adminProductsRouter.get("/", async (_request, response) => {
  const products = await Product.find().sort({ createdAt: -1 }).lean();
  response.status(200).json({ products });
});

const saveProductHandler: RequestHandler = async (request, response) => {
    const isUpdate = request.method === "PATCH";
    const productId = request.params.productId;
    if (isUpdate && (typeof productId !== "string" || !/^[a-f\d]{24}$/i.test(productId))) {
      response.status(400).json({ message: "Invalid product ID" });
      return;
    }

    const existingProduct = isUpdate
      ? await Product.findById(productId)
      : null;

    if (isUpdate && !existingProduct) {
      response.status(404).json({ message: "Product not found" });
      return;
    }

    const rawData = request.body.data;
    if (typeof rawData !== "string") {
      response.status(400).json({ message: "Product details are required" });
      return;
    }

    let data: unknown;
    try {
      data = JSON.parse(rawData);
    } catch {
      response.status(400).json({ message: "Product details are invalid" });
      return;
    }

    const parsed = productDataSchema.safeParse(data);
    if (!parsed.success) {
      response.status(400).json({
        message: parsed.error.issues[0]?.message ?? "Check the product details",
      });
      return;
    }

    const fileFields = Array.isArray(request.files) ? {} : request.files ?? {};
    const productImageFiles = fileFields.images ?? [];
    const sizeChartFile = fileFields.sizeChartImage?.[0];

    if (
      (!isUpdate && productImageFiles.length === 0) ||
      productImageFiles.length > maxProductImages
    ) {
      response.status(400).json({
        message: isUpdate
          ? `Choose no more than ${maxProductImages} product images`
          : `Choose between 1 and ${maxProductImages} product images`,
      });
      return;
    }

    if (
      productImageFiles.length > 0 &&
      parsed.data.primaryImageIndex >= productImageFiles.length
    ) {
      response.status(400).json({ message: "Choose a valid main product image" });
      return;
    }

    if (
      productImageFiles.length > 0 &&
      parsed.data.colors.some(
        (color) =>
          color.imageIndex !== undefined &&
          color.imageIndex >= productImageFiles.length,
      )
    ) {
      response.status(400).json({ message: "A color image selection is invalid" });
      return;
    }

    const uploadedImages: UploadedImage[] = [];
    let uploadedSizeChart: UploadedImage | undefined;

    try {
      for (const file of productImageFiles) {
        uploadedImages.push(await uploadImage(file.buffer, "product"));
      }

      if (sizeChartFile) {
        uploadedSizeChart = await uploadImage(sizeChartFile.buffer, "product");
      }

      const existingImages: ProductGalleryImage[] = existingProduct?.images.length
        ? existingProduct.images.map((image: ProductGalleryImage) => ({
            url: image.url,
            publicId: image.publicId,
            isPrimary: image.isPrimary,
          }))
        : existingProduct
          ? [
              {
                url: existingProduct.imageUrl,
                publicId: existingProduct.imagePublicId,
                isPrimary: true,
              },
            ]
          : [];
      const productImages: ProductGalleryImage[] = productImageFiles.length
        ? uploadedImages.map((image, index) => ({
            ...image,
            isPrimary: index === parsed.data.primaryImageIndex,
          }))
        : existingImages;
      const primaryImage =
        productImageFiles.length > 0
          ? productImages[parsed.data.primaryImageIndex]
          : productImages.find((image) => image.isPrimary) ?? productImages[0];
      if (!primaryImage) {
        response.status(400).json({ message: "Choose a product image" });
        return;
      }

      const totalStock = parsed.data.variants.reduce(
        (total, variant) => total + variant.stock,
        0,
      );

      const productValues = {
        ...parsed.data,
        slug: createProductSlug(parsed.data.name, parsed.data.sku),
        category: parsed.data.type,
        saleStartsAt: parsed.data.saleStartsAt
          ? new Date(`${parsed.data.saleStartsAt}T00:00:00.000Z`)
          : null,
        saleEndsAt: parsed.data.saleEndsAt
          ? new Date(`${parsed.data.saleEndsAt}T23:59:59.999Z`)
          : null,
        salePrice: parsed.data.salePrice ?? null,
        costPrice: parsed.data.costPrice ?? null,
        fabric: parsed.data.fabric || null,
        fit: parsed.data.fit || null,
        ageRange: parsed.data.ageRange || null,
        modelHeight: parsed.data.modelHeight ?? null,
        modelSize: parsed.data.modelSize || null,
        colors: parsed.data.colors.map((color) => ({
          name: color.name,
          hex: color.hex,
          imageUrl:
            color.imageIndex === undefined
              ? productImageFiles.length > 0
                ? null
                : existingProduct?.colors.find(
                    (existingColor: { name: string; imageUrl?: string | null }) =>
                      existingColor.name.toLowerCase() === color.name.toLowerCase(),
                  )?.imageUrl ?? null
              : uploadedImages[color.imageIndex].url,
        })),
        images: productImages,
        imageUrl: primaryImage.url,
        imagePublicId: primaryImage.publicId,
        sizeChartImage:
          uploadedSizeChart ??
          existingProduct?.sizeChartImage ??
          null,
        stock: totalStock,
      };
      const product = existingProduct
        ? await Product.findByIdAndUpdate(existingProduct._id, productValues, {
            new: true,
            runValidators: true,
          })
        : await Product.create(productValues);

      if (!product) {
        await cleanUpImages([
          ...uploadedImages,
          ...(uploadedSizeChart ? [uploadedSizeChart] : []),
        ]);
        response.status(404).json({ message: "Product not found" });
        return;
      }

      response.status(isUpdate ? 200 : 201).json({ product });

      if (existingProduct) {
        const keptPublicIds = new Set([
          ...productImages.map((image: ProductGalleryImage) => image.publicId),
          ...(uploadedSizeChart
            ? [uploadedSizeChart.publicId]
            : existingProduct.sizeChartImage?.publicId
              ? [existingProduct.sizeChartImage.publicId]
              : []),
        ]);
        const oldImages =
          productImageFiles.length > 0
            ? existingImages.filter(
                (image: ProductGalleryImage) => !keptPublicIds.has(image.publicId),
              )
            : [];
        const oldSizeChart =
          uploadedSizeChart && existingProduct.sizeChartImage?.publicId
            ? [
                {
                  publicId: existingProduct.sizeChartImage.publicId,
                  url: existingProduct.sizeChartImage.url,
                },
              ]
            : [];
        await cleanUpImages(
          [...oldImages, ...oldSizeChart].filter(
            (image) => !keptPublicIds.has(image.publicId),
          ),
        );
      }
    } catch (error) {
      await cleanUpImages([
        ...uploadedImages,
        ...(uploadedSizeChart ? [uploadedSizeChart] : []),
      ]);

      if (isDuplicateKeyError(error)) {
        response.status(409).json({ message: "That SKU is already in use" });
        return;
      }

      throw error;
    }
};

const productImageFields = imageUpload.fields([
  { name: "images", maxCount: maxProductImages },
  { name: "sizeChartImage", maxCount: 1 },
]);

adminProductsRouter.post("/", productImageFields, saveProductHandler);
adminProductsRouter.patch(
  "/:productId",
  productImageFields,
  saveProductHandler,
);

export { adminProductsRouter };
