import { Request, Response } from "express";
import { AuthenticatedRequest } from "@/interfaces";
import { templeResourceSchema } from "@/utils/validationSchemes";
import { prisma } from "@/lib/prisma";
import {
  sendErrorResponse,
  sendSuccessResponse,
  storage_url,
  ValidationError,
  storage_delete_file
} from "@/utils/helpers";
import { ZodError } from "zod";

export const createTempleResource = async (
  req: AuthenticatedRequest,
  res: Response
) => {
  try {
    const { name, name_in_tamil, description } = templeResourceSchema.parse(
      req.body
    );

    if (!req.file) {
      return sendErrorResponse(res, "Resource image is required", 400);
    }

    const image_file = req.file.filename;
    const user_id = req.auth_user.id;

    const resource = await prisma.templeResources.create({
      data: {
        name,
        name_in_tamil,
        description,
        image: image_file,
        created_by: user_id,
        updated_by: user_id
      }
    });

    return sendSuccessResponse(res, resource, "Resource created successfully");
  } catch (error) {
    if (error instanceof ZodError) {
      if (req.file) {
        storage_delete_file(req.file.filename, "uploads/resources");
      }
      return ValidationError(error, res);
    }
    if (req.file) {
      storage_delete_file(req.file.filename, "uploads/resources");
    }
    return sendErrorResponse(res, "Something went wrong");
  }
};

export const updateTempleResource = async (
  req: AuthenticatedRequest,
  res: Response
) => {
  let newImage: string | undefined;
  try {
    if (req.file) {
      newImage = req.file.filename;
    }

    const {
      resource_id,
      name,
      name_in_tamil,
      description
    } = templeResourceSchema.parse(req.body);

    if (!resource_id) {
      if (newImage) {
        storage_delete_file(newImage, "uploads/resources");
      }
      return sendErrorResponse(res, "Resource id is required");
    }

    const existingResource = await prisma.templeResources.findUnique({
      where: { id: Number(resource_id) }
    });

    if (!existingResource) {
      if (newImage) {
        storage_delete_file(newImage, "uploads/resources");
      }
      return sendErrorResponse(res, "Resource not found", 404);
    }

    const oldImage = existingResource.image;
    const user_id = req.auth_user.id;

    const updateData: any = {
      name,
      name_in_tamil,
      description,
      updated_by: user_id
    };

    if (newImage) {
      updateData.image = newImage;
    }

    const updatedResource = await prisma.templeResources.update({
      where: { id: Number(resource_id) },
      data: updateData
    });

    if (newImage && oldImage) {
      storage_delete_file(oldImage, "uploads/resources");
    }

    return sendSuccessResponse(
      res,
      {
        ...updatedResource,
        image_url: storage_url(updatedResource.image, "uploads/resources")
      },
      "Resource updated successfully"
    );
  } catch (error) {
    if (newImage) {
      storage_delete_file(newImage, "uploads/resources");
    }
    if (error instanceof ZodError) {
      return ValidationError(error, res);
    }
    return sendErrorResponse(res, "Something went wrong");
  }
};

export const templeResources = async (
  req: AuthenticatedRequest,
  res: Response
) => {
  const pageSize: number = Number(process.env.PAGINATELENTH) || 10;
  const page: number = Number(req.query.page) || 1;

  const skip = (page - 1) * pageSize;
  const resources = await prisma.templeResources.findMany({
    skip,
    take: pageSize
  });

  const total = await prisma.templeResources.count();
  const totalPages = Math.ceil(total / pageSize);

  const datas = resources.map((item: any) => ({
    ...item,
    image_url: storage_url(item.image, "uploads/resources")
  }));

  const result = {
    currentPage: page,
    datas,
    total,
    pageSize,
    totalPages
  };
  return sendSuccessResponse(res, result, "Resource list");
};

export const editTempleResourceById = async (
  req: AuthenticatedRequest,
  res: Response
) => {
  try {
    const resourceId = req.params.id ?? null;
    if (!resourceId) {
      return sendErrorResponse(res, "Resource id is required", 400);
    }

    const resource = await prisma.templeResources.findUnique({
      where: { id: Number(resourceId) }
    });

    if (!resource) {
      return sendErrorResponse(res, "Data not found", 404);
    }

    const result = {
      ...resource,
      image_url: storage_url(resource.image, "uploads/resources")
    };
    return sendSuccessResponse(res, result, "Resource get by id");
  } catch (error) {
    return sendErrorResponse(res, "Something went wrong");
  }
};

export const deleteTempleResourceById = async (
  req: AuthenticatedRequest,
  res: Response
) => {
  try {
    const resourceId = req.params.id ?? null;
    if (!resourceId) {
      return sendErrorResponse(res, "Resource id is required", 400);
    }

    const resource = await prisma.templeResources.findUnique({
      where: { id: Number(resourceId) }
    });

    if (!resource) {
      return sendErrorResponse(res, "Data not found", 404);
    }

    const oldImage = resource.image;
    await prisma.templeResources.delete({
      where: { id: Number(resourceId) }
    });

    storage_delete_file(oldImage, "uploads/resources");

    return sendSuccessResponse(res, null, "Deleted successfully");
  } catch (error) {
    return sendErrorResponse(res, "Something went wrong");
  }
};

export const updateTempleResourceStatus = async (
  req: AuthenticatedRequest,
  res: Response
) => {
  try {
    const { resource_id, status } = req.body;
    if (!resource_id) {
      return sendErrorResponse(res, "Id is required");
    }

    const user_id = req.auth_user.id;
    const resource = await prisma.templeResources.update({
      where: { id: Number(resource_id) },
      data: {
        status: status,
        updated_by: user_id
      }
    });

    return sendSuccessResponse(
      res,
      resource,
      "Resource Status updated successfully"
    );
  } catch (error) {
    return sendErrorResponse(res, "Something went wrong");
  }
};

export const templeResourcesApi = async (req: Request, res: Response) => {
  const resources = await prisma.templeResources.findMany({
    where: {
      status: "active"
    }
  });

  const datas = resources.map((item: any) => ({
    ...item,
    image_url: storage_url(item.image, "uploads/resources")
  }));

  return sendSuccessResponse(res, datas, "Resource list");
};
