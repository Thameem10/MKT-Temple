import { Response } from "express";
import { ZodError } from "zod";
import fs from "fs";
import path from "path";
import axios from "axios";
import {
  recaptchaResponseSchema,
  RecaptchaVerificationResult
} from "./validationSchemes";

const messgeFormate = (message: any) => {
  if (Array.isArray(message)) {
    message = message.toString();
  }
  return message;
};

export const sendSuccessResponse = (
  res: Response,
  data: any = [],
  message: string,
  code: number = 200
) => {
  message = messgeFormate(message);
  if (res.headersSent) {
    console.warn("Attempted to send success response after headers were sent");
    return;
  }
  res.status(code).json({
    success: true,
    message: message,
    data: data
  });
};

export const sendErrorResponse = (
  res: Response,
  message: string,
  code: number = 400
) => {
  if (res.headersSent) {
    console.warn("Attempted to send success response after headers were sent");
    return;
  }
  res.status(code).json({
    success: false,
    message: message
  });
};

export const ValidationError = (error: ZodError, res: Response) => {
  const formattedErrors = error.issues.map((err: any) => ({
    field: err.path.join("."),
    message: err.message
  }));
  const message = formattedErrors.map((result: any) => result.message);
  res.status(400).json({
    success: false,
    message: message.join(","),
    errors: formattedErrors
  });
};

export const commonErrorHandler = (error: any, res: Response) => {
  res.status(400).json({
    success: false,
    message: error.message
  });
};

export const serviceCategory = () => {
  return [
    { key: "athma-shanti", label: "Athma Shanti" },
    { key: "athma-jothi", label: "Athma Jothi" },
    { key: "archana", label: "Archana/Abhishekam" },
    { key: "other", label: "Other Service" }
  ];
};

export const storage_delete_file = (filename: string, dir: string) => {
  const filePath = path.join(process.cwd(), dir, filename);
  if (fs.existsSync(filePath)) {
    fs.unlinkSync(filePath);
  }
};

export const storage_url = (filename: string | null, dir: string) => {
  const BASE_URL = process.env.APP_URL;
  if (!filename) {
    return null;
  }
  return `${BASE_URL}/${dir}/${filename}`;
};

export const festivalCategory = () => {
  return [
    { key: "minor-festival", label: "Minor Festival" },
    { key: "major-festival", label: "Major Festival" }
  ];
};

export const templeTimes = () => {
  return [
    {
      icon: "Sun",
      time: "5:30 AM",
      ritual: "Temple Opens",
      tamilRitual: "கோயில் திறப்பு",
      description: "Morning prayers and meditation"
    },
    {
      icon: "Bell",
      time: "6:00 AM",
      ritual: "Suprabhatham",
      tamilRitual: "சுப்ரபாதம்",
      description: "Morning ritual to wake up the deity"
    },
    {
      icon: "Star",
      time: "8:00 AM",
      ritual: "Kalasandhi Puja",
      tamilRitual: "காலசந்தி பூஜை",
      description: "Morning abhishekam and alankaram"
    },
    {
      icon: "Sun",
      time: "12:00 PM",
      ritual: "Uchikalam Puja",
      tamilRitual: "உச்சிகால பூஜை",
      description: "Afternoon rituals and archana"
    },
    {
      icon: "Star",
      time: "6:00 PM",
      ritual: "Sayaratchai Puja",
      tamilRitual: "சாயரட்சை பூஜை",
      description: "Evening abhishekam and deepaaradhana"
    },
    {
      icon: "Moon",
      time: "8:30 PM",
      ritual: "Temple Closes",
      tamilRitual: "கோயில் மூடல்",
      description: "Night prayers and final aarti"
    }
  ];
};

export async function verifyRecaptcha(
  token: string,
  expectedAction?: string
): Promise<RecaptchaVerificationResult> {
  try {
    const response = await axios.post(
      "https://www.google.com/recaptcha/api/siteverify",
      new URLSearchParams({
        secret: process.env.RECAPTCHA_SECRET_KEY!,
        response: token
      })
    );
    const parsed = recaptchaResponseSchema.safeParse(response.data);

    if (!parsed.success) {
      return { ok: false, reason: "Invalid captcha response format" };
    }

    const data = parsed.data;
    if (!data.success) {
      const errorCodes = data["error-codes"]?.join(", ") || "Unknown error";
      return { ok: false, reason: `Captcha failed: ${errorCodes}` };
    }

    // v3 specific checks
    if (expectedAction) {
      if (data.action !== expectedAction) {
        return {
          ok: false,
          reason: `Captcha action mismatch: expected ${expectedAction}, got ${data.action}`
        };
      }
      if (data.score !== undefined && data.score < 0.5) {
        return { ok: false, reason: `Low captcha score: ${data.score}` };
      }
    }
    return { ok: true };
  } catch (error) {
    return { ok: false, reason: "Captcha verification failed internally" };
  }
}

export const formatZodError = (error: ZodError): string => {
  return error.issues[0]?.message || "Invalid input";
};
