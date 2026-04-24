import { Request, Response } from "express";
import {
  newsletterSchema,
  VolunteerSchema,
  contactUsSchema,
  RecaptchaVerificationResult
} from "@/utils/validationSchemes";
import { prisma } from "@/lib/prisma";
import {
  sendErrorResponse,
  sendSuccessResponse,
  ValidationError,
  verifyRecaptcha,
  formatZodError
} from "@/utils/helpers";
import { ZodError } from "zod";

export const subscribe = async (req: Request, res: Response) => {
  const { email, recaptchaToken } = newsletterSchema.parse(req.body);
  try {
    const captchaResult: RecaptchaVerificationResult = await verifyRecaptcha(
      recaptchaToken,
      "newsletter"
    );
    if (!captchaResult.ok) {
      return sendErrorResponse(res, captchaResult.reason, 400);
    }
    const isExist = await prisma.newsletter.findFirst({
      where: { email: email }
    });
    if (isExist) {
      return sendErrorResponse(res, "Email already exist.");
    }

    const newsletterCreate = await prisma.newsletter.create({
      data: {
        email: email
      }
    });
    return sendSuccessResponse(
      res,
      newsletterCreate,
      "Newsletter subscribe sucessfully"
    );
  } catch (error) {
    if (error instanceof ZodError) {
      return ValidationError(error, res);
    }
    return sendErrorResponse(res, "Something went wrong");
  }
};

export const volunteerUs = async (req: Request, res: Response) => {
  try {
    const parsed = VolunteerSchema.safeParse(req.body);

    if (!parsed.success) {
      const message = parsed.error.issues[0]?.message || "Invalid input";
      return sendErrorResponse(res, message, 422);
    }

    const { name, email, subject, message, phone_no, recaptchaToken } =
      parsed.data;

    const captchaResult: RecaptchaVerificationResult = await verifyRecaptcha(
      recaptchaToken,
      "volunteer"
    );
    if (!captchaResult.ok) {
      return sendErrorResponse(res, captchaResult.reason, 400);
    }

    const isEmailExist = await prisma.volunteer.findFirst({
      where: { email }
    });
    if (isEmailExist) {
      return sendErrorResponse(res, "Email already exist.", 400);
    }

    const isPhoneNoExist = await prisma.volunteer.findFirst({
      where: { phone_no }
    });
    if (isPhoneNoExist) {
      return sendErrorResponse(res, "Phone Number already exist.", 400);
    }

    const volunteerCreate = await prisma.volunteer.create({
      data: { name, email, subject, message, phone_no }
    });

    return sendSuccessResponse(
      res,
      volunteerCreate,
      "We will get in touch shortly"
    );
  } catch (error) {
    console.error(error);
    return sendErrorResponse(res, "Something went wrong", 500);
  }
};

export const contactUs = async (req: Request, res: Response) => {
  try {
    const parsed = contactUsSchema.safeParse(req.body);

    if (!parsed.success) {
      const message = parsed.error.issues[0]?.message || "Invalid input";
      return sendErrorResponse(res, message, 422);
    }

    const { name, email, subject, message, phone_no, recaptchaToken } =
      parsed.data;

    const captchaResult: RecaptchaVerificationResult = await verifyRecaptcha(
      recaptchaToken,
      "contact"
    );
    if (!captchaResult.ok) {
      return sendErrorResponse(res, captchaResult.reason, 400);
    }

    const isEmailExist = await prisma.contact.findFirst({
      where: { email }
    });
    if (isEmailExist) {
      return sendErrorResponse(res, "Email already exist.");
    }

    const isPhoneNoExist = await prisma.contact.findFirst({
      where: { phone_no }
    });
    if (isPhoneNoExist) {
      return sendErrorResponse(res, "Phone Number already exist.");
    }

    const contactCreate = await prisma.contact.create({
      data: { name, email, subject, message, phone_no }
    });

    return sendSuccessResponse(
      res,
      contactCreate,
      "We will get in touch shortly"
    );
  } catch (error) {
    if (error instanceof ZodError) {
      const message = formatZodError(error);
      return sendErrorResponse(res, message, 422);
    }

    console.error(error);
    return sendErrorResponse(res, "Something went wrong");
  }
};
