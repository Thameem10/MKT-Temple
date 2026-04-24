import { z } from "zod";

export const adminSchema = z.object({
  name: z.string().min(1),
  username: z.string().min(1),
  email: z.string().email().nullable(),
  password: z.string().min(6),
  phone: z.string().nullable(),
  recaptchaToken: z.string().min(1)
});

export const loginSchema = z.object({
  username: z.string().min(1),
  password: z.string().min(6),
  remember_me: z.boolean().optional().default(false)
});

export const serviceSchema = z.object({
  service_id: z.number().optional(),
  name: z.string().min(1).max(60, "Name must be at most 60 characters"),
  name_in_tamil: z
    .string()
    .min(1)
    .max(60, "Name in tamil must be at most 60 characters"),
  description: z
    .string()
    .min(1)
    .max(150, "Description must be at most 500 characters"),
  price: z.number().min(1),
  duration: z.string().min(1),
  type: z.string().min(1),
  icon: z.string().min(1),
  requirements: z.any(),
  benefits: z.any()
});

export const categorySchema = z.object({
  category_id: z.string().optional(),
  name: z.string().min(1).max(60, "Name must be at most 60 characters"),
  description: z
    .string()
    .min(1)
    .max(150, "Description must be at most 150 characters"),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Date must be YYYY-MM-DD")
});

export const gallerySchema = z.object({
  gallery_id: z.string().optional(),
  category_name: z
    .string()
    .max(60, "Category name must be at most 60 characters")
    .optional(),
  name: z
    .string()
    .min(1)
    .max(60, "Category name must be at most 60 characters"),
  description: z
    .string()
    .min(1)
    .max(150, "Description must be at most 150 characters"),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Date must be YYYY-MM-DD")
});

export const festivalSchema = z.object({
  festival_id: z.number().optional(),
  name: z.string().min(1).max(60, "Name must be at most 60 characters"),
  name_in_tamil: z
    .string()
    .min(1)
    .max(60, "Name in tamil must be at most 60 characters"),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Date must be YYYY-MM-DD"),
  time: z.string().min(1),
  description: z
    .string()
    .min(1)
    .max(150, "Description must be at most 150 characters"),
  location: z
    .string()
    .min(1)
    .max(150, "Location must be at most 150 characters"),
  type: z.string().min(1),
  activities: z.any()
});

export const newsletterSchema = z.object({
  email: z.string().min(1).email(),
  recaptchaToken: z.string().min(1)
});

export const VolunteerSchema = z.object({
  name: z
    .string()
    .min(1, "Name is required")
    .max(60, "Name must be at most 60 characters"),

  email: z.string().min(1, "Email is required").email("Invalid email format"),

  phone_no: z
    .string()
    .min(1, "Phone number is required")
    .regex(/^[0-9]{8,15}$/, "Phone number must contain 8–15 digits"),

  subject: z
    .string()
    .min(1, "Subject is required")
    .max(60, "Subject must be at most 60 characters"),

  message: z
    .string()
    .min(1, "Message is required")
    .max(500, "Message must be at most 500 characters"),

  recaptchaToken: z.string().min(1, "Recaptcha verification is required")
});

export const contactUsSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Name is required")
    .max(60, "Name must be at most 60 characters"),

  email: z
    .string()
    .trim()
    .min(1, "Email is required")
    .email("Invalid email format"),

  phone_no: z
    .string()
    .trim()
    .regex(/^[0-9]{8,15}$/, "Phone number must contain 8–15 digits"),

  subject: z
    .string()
    .trim()
    .min(1, "Subject is required")
    .max(60, "Subject must be at most 60 characters"),

  message: z
    .string()
    .trim()
    .min(1, "Message is required")
    .max(500, "Message must be at most 500 characters"),

  recaptchaToken: z.string().min(1, "Recaptcha verification is required")
});

export const settingsSchema = z.record(z.string(), z.any());

export const templeTimingSchema = z.object({
  timing_id: z.number().optional(),
  icon: z.string().optional().nullable(),
  time: z.string().min(1),
  ritual: z.string().min(1),
  ritual_in_tamil: z.string().min(1),
  description: z.string().min(1)
});

export const templeResourceSchema = z.object({
  resource_id: z.coerce.number().optional(),
  name: z.string().min(1).max(60, "Name must be at most 60 characters"),
  name_in_tamil: z
    .string()
    .min(1)
    .max(60, "Name in tamil must be at most 60 characters"),
  description: z
    .string()
    .min(1)
    .max(150, "Description must be at most 150 characters")
});

export const recaptchaResponseSchema = z.object({
  success: z.boolean(),
  score: z.number().optional(), // v3 returns score
  action: z.string().optional(), // v3 returns action
  challenge_ts: z.string().optional(),
  hostname: z.string().optional(),
  "error-codes": z.array(z.string()).optional()
});

export type RecaptchaVerificationResult =
  | { ok: true }
  | { ok: false; reason: string };
