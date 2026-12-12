import { Router } from "express";
import { env } from "../config/env.js";
import { Blog } from "../models/blog.model.js";
import { Product } from "../models/product.model.js";

const seoRouter = Router();

interface SitemapProduct {
  _id: { toString(): string };
  slug?: string;
  updatedAt?: Date;
  createdAt?: Date;
  imageUrl?: string;
  images?: { url: string }[];
}

interface SitemapBlog {
  slug?: string;
  updatedAt?: Date;
  publishedAt?: Date;
  coverImage?: { url?: string } | null;
}

function getSiteUrl(): string {
  return new URL(env.FRONTEND_URL).origin;
}

function escapeXml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

seoRouter.get("/sitemap.xml", async (_request, response) => {
  const [products, blogs] = await Promise.all([
    Product.find({ status: "active" })
      .select("slug updatedAt createdAt imageUrl images.url")
      .sort({ updatedAt: -1 })
      .lean<SitemapProduct[]>(),
    Blog.find({
      status: "published",
      publishedAt: { $lte: new Date() },
    })
      .select("slug updatedAt publishedAt coverImage.url")
      .sort({ publishedAt: -1 })
      .lean<SitemapBlog[]>(),
  ]);

  const siteUrl = getSiteUrl();
  const productEntries = products.map((product) => {
    const slug = product.slug || `product-${product._id.toString()}`;
    const productUrl = `${siteUrl}/product/${encodeURIComponent(slug)}`;
    const lastModified = product.updatedAt ?? product.createdAt;
    const imageUrls = [
      ...new Set([
        ...(product.images ?? []).map((image) => image.url),
        product.imageUrl,
      ]),
    ].filter((imageUrl): imageUrl is string => Boolean(imageUrl));
    const imageEntries = imageUrls
      .map(
        (imageUrl) =>
          `<image:image><image:loc>${escapeXml(imageUrl)}</image:loc></image:image>`,
      )
      .join("");

    return [
      "<url>",
      `<loc>${escapeXml(productUrl)}</loc>`,
      lastModified
        ? `<lastmod>${new Date(lastModified).toISOString()}</lastmod>`
        : "",
      imageEntries,
      "</url>",
    ].join("");
  });
  const blogEntries = blogs.map((blog) => {
    const blogUrl = `${siteUrl}/blog/${encodeURIComponent(blog.slug ?? "")}`;
    const lastModified = blog.updatedAt ?? blog.publishedAt;
    const imageEntry = blog.coverImage?.url
      ? `<image:image><image:loc>${escapeXml(blog.coverImage.url)}</image:loc></image:image>`
      : "";

    return [
      "<url>",
      `<loc>${escapeXml(blogUrl)}</loc>`,
      lastModified
        ? `<lastmod>${new Date(lastModified).toISOString()}</lastmod>`
        : "",
      imageEntry,
      "</url>",
    ].join("");
  });

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">',
    `<url><loc>${escapeXml(siteUrl)}/</loc><changefreq>daily</changefreq><priority>1.0</priority></url>`,
    `<url><loc>${escapeXml(siteUrl)}/company</loc><changefreq>monthly</changefreq><priority>0.6</priority></url>`,
    `<url><loc>${escapeXml(siteUrl)}/leadership</loc><changefreq>monthly</changefreq><priority>0.5</priority></url>`,
    `<url><loc>${escapeXml(siteUrl)}/press</loc><changefreq>monthly</changefreq><priority>0.5</priority></url>`,
    `<url><loc>${escapeXml(siteUrl)}/careers</loc><changefreq>monthly</changefreq><priority>0.5</priority></url>`,
    `<url><loc>${escapeXml(siteUrl)}/blog</loc><changefreq>weekly</changefreq><priority>0.7</priority></url>`,
    `<url><loc>${escapeXml(siteUrl)}/about-us</loc><changefreq>monthly</changefreq><priority>0.6</priority></url>`,
    `<url><loc>${escapeXml(siteUrl)}/help-center</loc><changefreq>monthly</changefreq><priority>0.6</priority></url>`,
    `<url><loc>${escapeXml(siteUrl)}/support-team</loc><changefreq>monthly</changefreq><priority>0.5</priority></url>`,
    `<url><loc>${escapeXml(siteUrl)}/community</loc><changefreq>monthly</changefreq><priority>0.5</priority></url>`,
    `<url><loc>${escapeXml(siteUrl)}/contact</loc><changefreq>monthly</changefreq><priority>0.6</priority></url>`,
    `<url><loc>${escapeXml(siteUrl)}/faq</loc><changefreq>monthly</changefreq><priority>0.6</priority></url>`,
    `<url><loc>${escapeXml(siteUrl)}/privacy-policy</loc><changefreq>yearly</changefreq><priority>0.4</priority></url>`,
    ...blogEntries,
    ...productEntries,
    "</urlset>",
  ].join("");

  response
    .status(200)
    .type("application/xml")
    .set("Cache-Control", "public, max-age=3600, stale-while-revalidate=86400")
    .send(xml);
});

seoRouter.get("/robots.txt", (_request, response) => {
  const siteUrl = getSiteUrl();
  const robots = [
    "User-agent: *",
    "Allow: /",
    "Disallow: /admin",
    "Disallow: /api/",
    `Sitemap: ${siteUrl}/sitemap.xml`,
    "",
  ].join("\n");

  response
    .status(200)
    .type("text/plain")
    .set("Cache-Control", "public, max-age=3600")
    .send(robots);
});

export { seoRouter };
