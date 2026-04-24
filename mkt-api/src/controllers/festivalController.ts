import { Request, Response } from "express";
import { AuthenticatedRequest } from "@/interfaces";
import { festivalSchema } from "@/utils/validationSchemes";
import { prisma } from "@/lib/prisma";
import slug from "slug";
import { sendErrorResponse, sendSuccessResponse } from "@/utils/helpers";
import { ValidationError, festivalCategory } from "@/utils/helpers";
import { ZodError } from "zod";

export const createFestival = async (
  req: AuthenticatedRequest,
  res: Response
) => {
  try {
    const {
      name,
      name_in_tamil,
      date,
      time,
      description,
      location,
      type,
      activities
    } = festivalSchema.parse(req.body);

    let slug_name = slug(name);
    const isExistService = await prisma.festival.findFirst({
      where: { slug: slug_name }
    });
    if (isExistService) {
      return sendErrorResponse(res, "festival already exists", 400);
    }
    const parsedActivities =
      typeof activities === "string" ? JSON.parse(activities) : activities;
    const user_id = req.auth_user.id;
    const user = await prisma.festival.create({
      data: {
        name: name,
        name_in_tamil: name_in_tamil,
        date: new Date(date),
        time: String(time),
        description: description,
        location: location,
        type: type,
        activities: parsedActivities,
        slug: slug_name,
        created_by: user_id,
        updated_by: user_id
      }
    });
    let result = user;
    return sendSuccessResponse(res, result, "Festival created successfully");
  } catch (error) {
    if (error instanceof ZodError) {
      return ValidationError(error, res);
    }
    return sendErrorResponse(res, "Something went wrong");
  }
};

export const updateFestival = async (
  req: AuthenticatedRequest,
  res: Response
) => {
  try {
    const {
      festival_id,
      name,
      name_in_tamil,
      date,
      time,
      description,
      location,
      type,
      activities
    } = festivalSchema.parse(req.body);
    if (!festival_id || festival_id == undefined) {
      return sendErrorResponse(res, "Id is required");
    }
    let slug_name = slug(name);
    const isExistFestival = await prisma.festival.findFirst({
      where: {
        slug: slug_name,
        NOT: {
          id: Number(festival_id)
        }
      }
    });
    if (isExistFestival) {
      return sendErrorResponse(res, " already exists", 400);
    }
    const parsedActivities =
      typeof activities === "string" ? JSON.parse(activities) : activities;
    const user_id = req.auth_user.id;
    const user = await prisma.festival.update({
      where: { id: Number(festival_id) },
      data: {
        name: name,
        name_in_tamil: name_in_tamil,
        date: new Date(date),
        time: time,
        description: description,
        location: location,
        type: type,
        activities: parsedActivities,
        slug: slug_name,
        updated_by: user_id
      }
    });
    let result = user;
    return sendSuccessResponse(res, result, "festival updated successfully");
  } catch (error) {
    if (error instanceof ZodError) {
      return ValidationError(error, res);
    }
    return sendErrorResponse(res, "Something went wrong");
  }
};

export const festival = async (req: AuthenticatedRequest, res: Response) => {
  const formatDateOnly = (date: Date) => {
    return date.toISOString().split("T")[0];
  };

  const pageSize: number = Number(process.env.PAGINATELENTH) || 10;
  const page: number = Number(req.query.page) || 1;

  const skip = (page - 1) * pageSize;
  const festivalRaw: any[] = await prisma.festival.findMany({
    skip,
    take: pageSize
  });
  const festival = festivalRaw.map((f) => ({
    ...f,
    date: formatDateOnly(f.date)
  }));

  const total = await prisma.festival.count();
  const totalPages = Math.ceil(total / pageSize);
  const result: any = {
    currentPage: page,
    festival,
    total,
    pageSize,
    totalPages
  };
  return sendSuccessResponse(res, result, "festival list");
};

export const editFestivalById = async (
  req: AuthenticatedRequest,
  res: Response
) => {
  try {
    const festivalId = req.params.id ?? null;
    if (!festivalId) {
      return sendErrorResponse(res, "festival id is required", 400);
    }

    const festival = await prisma.festival.findUnique({
      where: { id: Number(festivalId) }
    });

    if (!festival) {
      return sendErrorResponse(res, "Data not found", 404);
    }
    return sendSuccessResponse(res, festival, "festival get by id");
  } catch (error) {
    return sendErrorResponse(res, "Something went wrong");
  }
};

export const deleteFestivalById = async (
  req: AuthenticatedRequest,
  res: Response
) => {
  try {
    const festivalId = req.params.id ?? null;
    if (!festivalId) {
      return sendErrorResponse(res, "Festival id is required", 400);
    }

    const festival = await prisma.festival.findUnique({
      where: { id: Number(festivalId) }
    });

    if (!festival) {
      return sendErrorResponse(res, "Data not found", 404);
    }

    const festivalDelete = await prisma.festival.delete({
      where: { id: Number(festivalId) }
    });

    return sendSuccessResponse(res, festivalDelete, "Deleted success fully");
  } catch (error) {
    return sendErrorResponse(res, "Something went wrong");
  }
};

export const festivalTypes = async (
  req: AuthenticatedRequest,
  res: Response
) => {
  const typeofFestival: any = festivalCategory();
  return sendSuccessResponse(res, typeofFestival, "Type of festival");
};

export const festivalBasedOnMonth = async (
  req: AuthenticatedRequest,
  res: Response
) => {
  const formatDateOnly = (date: Date) => {
    return date.toISOString().split("T")[0];
  };

  const pageSize: number = Number(process.env.PAGINATELENTH) || 10;
  const page: number = Number(req.query.page) || 1;

  const month = Number(req.query.month); // 1–12
  const year = Number(req.query.year);

  const skip = (page - 1) * pageSize;

  // 📅 Build date filter
  let dateFilter: any = {};

  if (month && year) {
    const startDate = new Date(year, month - 1, 1);
    const endDate = new Date(year, month, 1);

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const effectiveStart = today > startDate ? today : startDate;

    dateFilter = {
      date: {
        gte: effectiveStart,
        lt: endDate
      }
    };
  }

  try {
    const festivalRaw = await prisma.festival.findMany({
      where: {
        ...dateFilter,
        status: "active"
      },
      skip,
      take: pageSize,
      orderBy: {
        date: "asc"
      }
    });

    const festival = festivalRaw.map((f) => ({
      ...f,
      date: formatDateOnly(f.date)
    }));

    const total = await prisma.festival.count({
      where: {
        ...dateFilter,
        status: "active"
      }
    });

    const totalPages = Math.ceil(total / pageSize);

    const result = {
      currentPage: page,
      festival,
      total,
      pageSize,
      totalPages
    };

    return sendSuccessResponse(res, result, "festival list");
  } catch (error: any) {
    return sendErrorResponse(res, error.message, 500);
  }
};
