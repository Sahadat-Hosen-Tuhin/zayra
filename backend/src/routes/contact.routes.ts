import { Router } from "express";
import { rateLimit } from "express-rate-limit";
import nodemailer from "nodemailer";
import { z } from "zod";
import { env } from "../config/env.js";

const contactRouter = Router();
const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: true,
  legacyHeaders: false,
});

const contactSchema = z
  .object({
    name: z.string().trim().min(2).max(80),
    phone: z
      .string()
      .trim()
      .regex(/^\+?[0-9\s().-]{7,30}$/)
      .or(z.literal(""))
      .optional(),
    email: z
      .string()
      .trim()
      .email()
      .max(254)
      .or(z.literal(""))
      .optional(),
    subject: z.enum(["Order Issue", "Size Help", "Return", "Other"]),
    orderNumber: z.string().trim().max(60).optional(),
    message: z.string().trim().min(10).max(2000),
    website: z.string().trim().max(200).optional(),
  })
  .refine((value) => Boolean(value.email || value.phone), {
    message: "Add a phone number or email so we can reply",
    path: ["email"],
  });

function isContactEmailConfigured(): boolean {
  return Boolean(
    env.SMTP_HOST &&
      env.SMTP_USER &&
      env.SMTP_PASSWORD &&
      env.SMTP_FROM &&
      env.CONTACT_EMAIL,
  );
}

contactRouter.post("/", contactLimiter, async (request, response) => {
  const parsed = contactSchema.safeParse(request.body);
  if (!parsed.success) {
    response.status(400).json({
      message: "Check your details and provide a phone number or email.",
    });
    return;
  }

  if (parsed.data.website) {
    response.status(400).json({ message: "Unable to submit this message." });
    return;
  }

  if (!isContactEmailConfigured()) {
    response.status(503).json({
      message:
        "The contact form is temporarily unavailable because email delivery is not configured.",
    });
    return;
  }

  const transporter = nodemailer.createTransport({
    host: env.SMTP_HOST,
    port: env.SMTP_PORT,
    secure: env.SMTP_SECURE || env.SMTP_PORT === 465,
    auth: {
      user: env.SMTP_USER,
      pass: env.SMTP_PASSWORD,
    },
  });

  const { name, phone, email, subject, orderNumber, message } = parsed.data;
  const messageLines = [
    `Name: ${name}`,
    `Phone: ${phone || "Not provided"}`,
    `Email: ${email || "Not provided"}`,
    `Order number: ${orderNumber || "Not provided"}`,
    "",
    message,
  ];

  try {
    await transporter.sendMail({
      from: env.SMTP_FROM,
      to: env.CONTACT_EMAIL,
      replyTo: email || undefined,
      subject: `Contact form: ${subject}`,
      text: messageLines.join("\n"),
    });
  } catch (error) {
    console.error("Failed to deliver contact form message:", error);
    response.status(502).json({
      message: "We could not send your message. Please try again later.",
    });
    return;
  }

  response.status(202).json({
    message: "Thanks — your message was received. We will reply as soon as possible.",
  });
});

export { contactRouter };
