import cookieParser from "cookie-parser";
import cors from "cors";
import express, { type ErrorRequestHandler } from "express";
import helmet from "helmet";
import multer from "multer";
import { env } from "./config/env.js";
import { adminAuthRouter } from "./routes/admin-auth.routes.js";
import { adminBlogsRouter } from "./routes/admin-blogs.routes.js";
import { adminProductsRouter } from "./routes/admin-products.routes.js";
import { contactRouter } from "./routes/contact.routes.js";
import { healthRouter } from "./routes/health.routes.js";
import { publicProductsRouter } from "./routes/public-products.routes.js";
import { publicBlogsRouter } from "./routes/public-blogs.routes.js";
import { seoRouter } from "./routes/seo.routes.js";

const app = express();

app.use(helmet());
app.use(cors({ origin: env.FRONTEND_URL, credentials: true }));
app.use(express.json({ limit: "1mb" }));
app.use(cookieParser());

app.use("/api/health", healthRouter);
app.use("/api/contact", contactRouter);
app.use("/api/blogs", publicBlogsRouter);
app.use("/api/products", publicProductsRouter);
app.use("/api/admin/auth", adminAuthRouter);
app.use("/api/admin/blogs", adminBlogsRouter);
app.use("/api/admin/products", adminProductsRouter);
app.use(seoRouter);

app.use((_request, response) => {
  response.status(404).json({ message: "Route not found" });
});

const errorHandler: ErrorRequestHandler = (error, _request, response, _next) => {
  if (error instanceof multer.MulterError) {
    const status = error.code === "LIMIT_FILE_SIZE" ? 413 : 400;
    response.status(status).json({
      message:
        error.code === "LIMIT_FILE_SIZE"
          ? "Image must be 8 MB or smaller"
          : "Invalid image upload",
    });
    return;
  }

  console.error("Unhandled request error:", error);
  response.status(500).json({ message: "Internal server error" });
};

app.use(errorHandler);

export { app };
