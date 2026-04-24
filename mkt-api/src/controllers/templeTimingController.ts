import { Request, Response } from "express";
import { AuthenticatedRequest } from "@/interfaces";
import { templeTimingSchema } from "@/utils/validationSchemes";
import { prisma } from "@/lib/prisma";
import {
  sendErrorResponse,
  sendSuccessResponse,
  ValidationError
} from "@/utils/helpers";
import { ZodError } from "zod";

export const createTempleTiming = async (
  req: AuthenticatedRequest,
  res: Response
) => {
  try {
    const {
      icon,
      time,
      ritual,
      ritual_in_tamil,
      description
    } = templeTimingSchema.parse(req.body);

    const user_id = req.auth_user.id;
    const templeTiming = await prisma.templeTiming.create({
      data: {
        icon,
        time,
        ritual,
        ritual_in_tamil,
        description,
        created_by: user_id,
        updated_by: user_id
      }
    });

    return sendSuccessResponse(res, templeTiming, "Temple timing created successfully");
  } catch (error) {
    if (error instanceof ZodError) {
      return ValidationError(error, res);
    }
    return sendErrorResponse(res, "Something went wrong");
  }
};

export const updateTempleTiming = async (
  req: AuthenticatedRequest,
  res: Response
) => {
  try {
    const {
      timing_id,
      icon,
      time,
      ritual,
      ritual_in_tamil,
      description
    } = templeTimingSchema.parse(req.body);

    if (!timing_id) {
      return sendErrorResponse(res, "Id is required");
    }

    const user_id = req.auth_user.id;
    const templeTiming = await prisma.templeTiming.update({
      where: { id: Number(timing_id) },
      data: {
        icon,
        time,
        ritual,
        ritual_in_tamil,
        description,
        updated_by: user_id
      }
    });

    return sendSuccessResponse(res, templeTiming, "Temple timing updated successfully");
  } catch (error) {
    if (error instanceof ZodError) {
      return ValidationError(error, res);
    }
    return sendErrorResponse(res, "Something went wrong");
  }
};

export const templeTimings = async (req: AuthenticatedRequest, res: Response) => {
  const pageSize: number = Number(process.env.PAGINATELENTH) || 10;
  const page: number = Number(req.query.page) || 1;

  const skip = (page - 1) * pageSize;
  const timings = await prisma.templeTiming.findMany({
    skip,
    take: pageSize
  });

  const total = await prisma.templeTiming.count();
  const totalPages = Math.ceil(total / pageSize);
  const result = {
    currentPage: page,
    timings,
    total,
    pageSize,
    totalPages
  };
  return sendSuccessResponse(res, result, "Temple timings list");
};

export const editTempleTimingById = async (
  req: AuthenticatedRequest,
  res: Response
) => {
  try {
    const timingId = req.params.id ?? null;
    if (!timingId) {
      return sendErrorResponse(res, "Timing id is required", 400);
    }

    const timing = await prisma.templeTiming.findUnique({
      where: { id: Number(timingId) }
    });

    if (!timing) {
      return sendErrorResponse(res, "Data not found", 404);
    }
    return sendSuccessResponse(res, timing, "Temple timing get by id");
  } catch (error) {
    return sendErrorResponse(res, "Something went wrong");
  }
};

export const deleteTempleTimingById = async (
  req: AuthenticatedRequest,
  res: Response
) => {
  try {
    const timingId = req.params.id ?? null;
    if (!timingId) {
      return sendErrorResponse(res, "Timing id is required", 400);
    }

    const timing = await prisma.templeTiming.findUnique({
      where: { id: Number(timingId) }
    });

    if (!timing) {
      return sendErrorResponse(res, "Data not found", 404);
    }

    const timingDelete = await prisma.templeTiming.delete({
      where: { id: Number(timingId) }
    });

    return sendSuccessResponse(res, timingDelete, "Deleted successfully");
  } catch (error) {
    return sendErrorResponse(res, "Something went wrong");
  }
};

export const updateTempleTimingStatus = async (
  req: AuthenticatedRequest,
  res: Response
) => {
  try {
    const { timing_id, status } = req.body;
    if (!timing_id) {
      return sendErrorResponse(res, "Id is required");
    }

    const user_id = req.auth_user.id;
    const timing = await prisma.templeTiming.update({
      where: { id: Number(timing_id) },
      data: {
        status: status,
        updated_by: user_id
      }
    });
    return sendSuccessResponse(
      res,
      timing,
      "Temple Timing Status updated successfully"
    );
  } catch (error) {
    return sendErrorResponse(res, "Something went wrong");
  }
};

export const templeTimingsApi = async (req: Request, res: Response) => {
  const timings = await prisma.templeTiming.findMany({
    where: {
      status: "active"
    }
  });

  return sendSuccessResponse(res, timings, "Temple timings list");
};
