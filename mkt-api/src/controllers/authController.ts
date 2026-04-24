import {
  sendSuccessResponse,
  sendErrorResponse,
  ValidationError
} from "@utils/helpers";
import bcrypt from "bcrypt";
import { object, z, ZodError } from "zod";
import { adminSchema, loginSchema } from "@utils/validationSchemes";
import { Request, Response } from "express";
import { prisma } from "@/lib/prisma";
import jwt from "jsonwebtoken";
import { AuthenticatedRequest } from "@/interfaces";

export const register = async (req: Request, res: Response) => {
  try {
    const { email, password, username, phone, name } = adminSchema.parse(
      req.body
    );
    const isExistUserByEmail = await prisma.admin.findFirst({
      where: {
        OR: [{ email: email }, { username: username }, { phone: phone }]
      }
    });
    if (isExistUserByEmail) {
      return sendErrorResponse(res, "User already exists", 400);
    }
    const hashPassword = await bcrypt.hash(password, 10);
    const user = await prisma.admin.create({
      data: {
        name: name,
        email: email,
        phone: phone,
        username: username,
        password: hashPassword
      }
    });
    let result = user;
    return sendSuccessResponse(res, result, "Register successfully");
  } catch (error) {
    if (error instanceof ZodError) {
      return ValidationError(error, res);
    }
    console.log(error);
    return sendErrorResponse(res, "Something went wrong");
  }
};

export const login = async (req: Request, res: Response) => {
  const JWT_SECRET = process.env.JWT_SECRET as string;
  try {
    const { username, password, remember_me } = loginSchema.parse(req.body);
    const user = await prisma.admin.findFirst({
      where: { username: username }
    });
    if (!user) {
      return sendErrorResponse(res, "User doesn't exist!", 404);
    }
    const validatePassword = await bcrypt.compare(password, user.password);
    if (!validatePassword) {
      return sendErrorResponse(res, "Invalid credentials", 400);
    }
    const expires_in = remember_me ? "7d" : "7h";
    const token = jwt.sign({ user_id: user.id }, JWT_SECRET, {
      expiresIn: expires_in
    });
    const result = { token: token };
    return sendSuccessResponse(res, result, "Login successfully!");
  } catch (error) {
    if (error instanceof ZodError) {
      return ValidationError(error, res);
    }
    return sendErrorResponse(res, "Something went wrong");
  }
};

export const dashboard = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const totalServices = await prisma.service.count();
    const totalUsers = await prisma.admin.count();
    const data = [
      {
        label: "Total Service",
        value: totalServices,
        icon: "Star"
      },
      {
        label: "Active Users",
        value: totalUsers,
        icon: "Star"
      }
    ];
    return sendSuccessResponse(res, data, "Total Records List");
  } catch (error) {
    return sendErrorResponse(res, "Something went wrong");
  }
};

export const changeAdminPassword = async (
  req: AuthenticatedRequest,
  res: Response
) => {
  try {
    const { username, oldPassword, newPassword } = req.body;

    if (!username || !oldPassword || !newPassword) {
      return sendErrorResponse(res, "All fields are required", 400);
    }

    const admin = await prisma.admin.findFirst({
      where: { username }
    });

    if (!admin) {
      return sendErrorResponse(res, "Admin username not found", 404);
    }

    const isMatch = await bcrypt.compare(oldPassword, admin.password);

    if (!isMatch) {
      return sendErrorResponse(res, "Old password is incorrect", 400);
    }

    const samePassword = await bcrypt.compare(newPassword, admin.password);
    if (samePassword) {
      return sendErrorResponse(
        res,
        "New password cannot be the same as old password",
        400
      );
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10);

    await prisma.admin.update({
      where: { id: admin.id },
      data: { password: hashedPassword }
    });

    return sendSuccessResponse(res, null, "Password updated successfully");
  } catch (error) {
    console.error(error);
    return sendErrorResponse(res, "Something went wrong");
  }
};
