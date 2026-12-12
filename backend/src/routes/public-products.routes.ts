import { Router } from "express";
import { Product } from "../models/product.model.js";

const publicProductsRouter = Router();

publicProductsRouter.get("/latest", async (_request, response) => {
  const products = await Product.find({ status: "active" })
    .select("name slug price salePrice saleStartsAt saleEndsAt tags imageUrl createdAt")
    .sort({ createdAt: -1 })
    .limit(6)
    .lean();

  response.status(200).json({
    products: products.map((product) => ({
      ...product,
      slug: product.slug || `product-${product._id.toString()}`,
      tags: product.tags ?? [],
      salePrice: product.salePrice ?? null,
      saleStartsAt: product.saleStartsAt ?? null,
      saleEndsAt: product.saleEndsAt ?? null,
    })),
  });
});

publicProductsRouter.get("/:slug/recommended", async (request, response) => {
  const slug = request.params.slug;
  if (typeof slug !== "string") {
    response.status(400).json({ message: "Invalid product slug" });
    return;
  }

  let product = await Product.findOne({ slug, status: "active" })
    .select("_id")
    .lean();

  if (!product && /^product-[a-f\d]{24}$/i.test(slug)) {
    product = await Product.findOne({
      _id: slug.slice("product-".length),
      status: "active",
      slug: { $exists: false },
    })
      .select("_id")
      .lean();
  }

  if (!product) {
    response.status(404).json({ message: "Product not found" });
    return;
  }

  const recommendations = await Product.find({
    status: "active",
    _id: { $ne: product._id },
  })
    .select("name slug price salePrice saleStartsAt saleEndsAt tags imageUrl createdAt")
    .sort({ createdAt: -1 })
    .limit(3)
    .lean();

  response.status(200).json({
    products: recommendations.map((recommendation) => ({
      ...recommendation,
      slug:
        recommendation.slug ||
        `product-${recommendation._id.toString()}`,
      tags: recommendation.tags ?? [],
      salePrice: recommendation.salePrice ?? null,
      saleStartsAt: recommendation.saleStartsAt ?? null,
      saleEndsAt: recommendation.saleEndsAt ?? null,
    })),
  });
});

publicProductsRouter.get("/:slug", async (request, response) => {
  const slug = request.params.slug;
  if (typeof slug !== "string") {
    response.status(400).json({ message: "Invalid product slug" });
    return;
  }

  const productFields =
    "name slug description brand sections type tags price salePrice saleStartsAt saleEndsAt sizeType sizes colors.name colors.hex colors.imageUrl variants.size variants.colorName variants.colorHex variants.stock variants.extraPrice images.url images.isPrimary imageUrl sizeChartImage.url fabric fit careInstructions ageRange construction modelHeight modelSize createdAt";
  let product = await Product.findOne({ slug, status: "active" })
    .select(productFields)
    .lean();

  if (!product && /^product-[a-f\d]{24}$/i.test(slug)) {
    product = await Product.findOne({
      _id: slug.slice("product-".length),
      status: "active",
      slug: { $exists: false },
    })
      .select(productFields)
      .lean();
  }

  if (!product) {
    response.status(404).json({ message: "Product not found" });
    return;
  }

  response.status(200).json({
    product: {
      ...product,
      slug: product.slug || `product-${product._id.toString()}`,
      description: product.description ?? "",
      sections: product.sections ?? [],
      type: product.type ?? "",
      sizeType: product.sizeType ?? "custom",
      tags: product.tags ?? [],
      sizes: product.sizes ?? [],
      colors: product.colors ?? [],
      variants: product.variants ?? [],
      images:
        product.images?.length
          ? product.images
          : [{ url: product.imageUrl, isPrimary: true }],
      careInstructions: product.careInstructions ?? [],
    },
  });
});

export { publicProductsRouter };
