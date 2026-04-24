import { Request, Response } from "express";
import { AuthenticatedRequest } from "@/interfaces";
import { serviceSchema } from "@/utils/validationSchemes";
import { prisma } from "@/lib/prisma";
import slug from "slug";
import {
  sendErrorResponse,
  sendSuccessResponse
} from "@/utils/helpers";
import { ValidationError, serviceCategory } from "@/utils/helpers";
import { ZodError } from "zod";

export const createService = async (
  req: AuthenticatedRequest,
  res: Response
) => {
  try {
    const {
      name,
      name_in_tamil,
      description,
      price,
      duration,
      type,
      icon,
      requirements,
      benefits
    } = serviceSchema.parse(req.body);
    let slug_name = slug(name);
    const isExistService = await prisma.service.findFirst({
      where: { slug: slug_name }
    });
    if (isExistService) {
      return sendErrorResponse(res, "Service already exists", 400);
    }
    const parsedRequirements =
      typeof requirements === "string"
        ? JSON.parse(requirements)
        : requirements;
    const parsedbenefits =
      typeof benefits === "string" ? JSON.parse(benefits) : benefits;
    const user_id = req.auth_user.id;
    const user = await prisma.service.create({
      data: {
        name: name,
        name_in_tamil: name_in_tamil,
        description: description,
        price: price,
        duration: duration,
        type: type,
        icon: icon,
        requirements: parsedRequirements,
        benefits: parsedbenefits,
        slug: slug_name,
        created_by: user_id,
        updated_by: user_id
      }
    });
    let result = user;
    return sendSuccessResponse(res, result, "Service created successfully");
  } catch (error) {
    if (error instanceof ZodError) {
      return ValidationError(error, res);
    }
    return sendErrorResponse(res, "Something went wrong");
  }
};

export const updateService = async (
  req: AuthenticatedRequest,
  res: Response
) => {
  try {
    const {
      service_id,
      name,
      name_in_tamil,
      description,
      price,
      duration,
      type,
      icon,
      requirements,
      benefits
    } = serviceSchema.parse(req.body);
    if (!service_id || service_id == undefined) {
      return sendErrorResponse(res, "Id is required");
    }
    let slug_name = slug(name);
    const isExistService = await prisma.service.findFirst({
      where: {
        slug: slug_name,
        NOT: {
          id: Number(service_id)
        }
      }
    });
    if (isExistService) {
      return sendErrorResponse(res, "Service already exists", 400);
    }
    const parsedRequirements =
      typeof requirements === "string"
        ? JSON.parse(requirements)
        : requirements;
    const parsedbenefits =
      typeof benefits === "string" ? JSON.parse(benefits) : benefits;
    const user_id = req.auth_user.id;
    const user = await prisma.service.update({
      where: { id: Number(service_id) },
      data: {
        name: name,
        name_in_tamil: name_in_tamil,
        description: description,
        price: price,
        duration: duration,
        type: type,
        icon: icon,
        requirements: parsedRequirements,
        benefits: parsedbenefits,
        slug: slug_name,
        updated_by: user_id
      }
    });
    let result = user;
    return sendSuccessResponse(res, result, "Service updated successfully");
  } catch (error) {
    if (error instanceof ZodError) {
      return ValidationError(error, res);
    }
    return sendErrorResponse(res, "Something went wrong");
  }
};

export const services = async (req: AuthenticatedRequest, res: Response) => {
  const pageSize: number = Number(process.env.PAGINATELENTH) || 10;
  const page: number = Number(req.query.page) || 1;

  const skip = (page - 1) * pageSize;
  const services: any[] = await prisma.service.findMany({
    skip,
    take: pageSize
  });

  const total = await prisma.service.count();
  const totalPages = Math.ceil(total / pageSize);
  const result: any = {
    currentPage: page,
    services,
    total,
    pageSize,
    totalPages
  };
  return sendSuccessResponse(res, result, "Services list");
};

export const editServiceById = async (
  req: AuthenticatedRequest,
  res: Response
) => {
  try {
    const serviceId = req.params.id ?? null;
    if (!serviceId) {
      return sendErrorResponse(res, "Service id is required", 400);
    }

    const service = await prisma.service.findUnique({
      where: { id: Number(serviceId) }
    });

    if (!service) {
      return sendErrorResponse(res, "Data not found", 404);
    }
    return sendSuccessResponse(res, service, "Service get by id");
  } catch (error) {
    return sendErrorResponse(res, "Something went wrong");
  }
};

export const deleteServiceById = async (
  req: AuthenticatedRequest,
  res: Response
) => {
  try {
    const serviceId = req.params.id ?? null;
    if (!serviceId) {
      return sendErrorResponse(res, "Service id is required", 400);
    }

    const service = await prisma.service.findUnique({
      where: { id: Number(serviceId) }
    });

    if (!service) {
      return sendErrorResponse(res, "Data not found", 404);
    }

    const serviceDelete = await prisma.service.delete({
      where: { id: Number(serviceId) }
    });

    return sendSuccessResponse(res, serviceDelete, "Deleted success fully");
  } catch (error) {
    return sendErrorResponse(res, "Something went wrong");
  }
};

export const serviceTypes = async (
  req: AuthenticatedRequest,
  res: Response
) => {
  const typeofService: any = serviceCategory();
  return sendSuccessResponse(res, typeofService, "Type of services");
};



export const updateServiceStatus = async (
  req: AuthenticatedRequest,
  res: Response
) => {
  try {
    const { service_id, status } = req.body;
    if (!service_id || service_id == undefined) {
      return sendErrorResponse(res, "Id is required");
    }

    const user_id = req.auth_user.id;
    const user = await prisma.service.update({
      where: { id: Number(service_id) },
      data: {
        status: status,
        updated_by: user_id
      }
    });
    let result = user;
    return sendSuccessResponse(
      res,
      result,
      "Service Status updated successfully"
    );
  } catch (error) {
    if (error instanceof ZodError) {
      return ValidationError(error, res);
    }
    return sendErrorResponse(res, "Something went wrong");
  }
};

export const servicesApi = async (req: AuthenticatedRequest, res: Response) => {
  const pageSize: number = Number(process.env.PAGINATELENTH) || 10;
  const page: number = Number(req.query.page) || 1;

  const skip = (page - 1) * pageSize;
  const services: any[] = await prisma.service.findMany({
    skip,
    take: pageSize,
    where: {
      status: "active"
    }
  });

  const total = await prisma.service.count();
  const totalPages = Math.ceil(total / pageSize);
  const result: any = {
    currentPage: page,
    services,
    total,
    pageSize,
    totalPages
  };
  return sendSuccessResponse(res, result, "Services list");
};
