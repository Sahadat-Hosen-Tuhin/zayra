import type { RequestHandler } from "express";
import jwt from "jsonwebtoken";
import { env } from "../config/env.js";

export const adminCookieName = "zayra_admin_session";

export const requireAdmin: RequestHandler = (request, response, next) => {
  const token: unknown = request.cookies?.[adminCookieName];

  if (typeof token !== "string") {
    response.status(401).json({ message: "Admin authentication required" });
    return;
  }

  try {
    const payload = jwt.verify(token, env.JWT_SECRET);
    if (typeof payload === "string" || payload.role !== "admin") {
      response.status(401).json({ message: "Invalid admin session" });
      return;
    }

    next();
  } catch (error) {
    if (error instanceof jwt.JsonWebTokenError) {
      response.status(401).json({ message: "Admin session expired or invalid" });
      return;
    }

    next(error);
  }
};
