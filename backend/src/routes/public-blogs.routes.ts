import { Router } from "express";
import { Blog } from "../models/blog.model.js";

const publicBlogsRouter = Router();

function publishedBlogFilter() {
  return {
    status: "published",
    publishedAt: { $lte: new Date() },
  };
}

publicBlogsRouter.get("/", async (_request, response) => {
  const posts = await Blog.find(publishedBlogFilter())
    .select("title slug excerpt coverImage publishedAt updatedAt")
    .sort({ publishedAt: -1 })
    .limit(50)
    .lean();

  response.status(200).json({ posts });
});

publicBlogsRouter.get("/:slug", async (request, response) => {
  const post = await Blog.findOne({
    ...publishedBlogFilter(),
    slug: request.params.slug,
  })
    .select("title slug excerpt content coverImage publishedAt updatedAt")
    .lean();

  if (!post) {
    response.status(404).json({ message: "Blog post not found" });
    return;
  }

  response.status(200).json({ post });
});

export { publicBlogsRouter };
