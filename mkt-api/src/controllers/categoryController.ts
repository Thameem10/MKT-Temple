import { Response } from "express";
import { AuthenticatedRequest } from "@/interfaces";
import { categorySchema } from "@/utils/validationSchemes";
import { prisma } from "@/lib/prisma";
import slug from "slug";
import {
  sendErrorResponse,
  sendSuccessResponse,
  storage_url
} from "@/utils/helpers";
import { ValidationError, storage_delete_file } from "@/utils/helpers";
import { ZodError } from "zod";

export const createCategory = async (
  req: AuthenticatedRequest,
  res: Response
) => {
  try {
    const { name, description, date } = categorySchema.parse(req.body);
    let slug_name = slug(name);
    if (!req.file) {
      return sendErrorResponse(res, "Thumbnail image is required", 400);
    }

    const isExistCategory = await prisma.galleryCategory.findFirst({
      where: { slug: slug_name }
    });
    let thumb_file = req.file.filename;
    if (isExistCategory) {
      storage_delete_file(thumb_file, "uploads/galleries");
      return sendErrorResponse(res, "Category already exists", 400);
    }
    const user_id = req.auth_user.id;
    const category = await prisma.galleryCategory.create({
      data: {
        name: name,
        date: new Date(date),
        description: description,
        slug: slug_name,
        thumbnail_image: thumb_file,
        created_by: user_id,
        updated_by: user_id
      }
    });
    let result = category;
    return sendSuccessResponse(res, result, "Category created successfully");
  } catch (error) {
    if (error instanceof ZodError) {
      return ValidationError(error, res);
    }
    storage_delete_file(req.file.filename, "uploads/galleries");
    return sendErrorResponse(res, "Something went wrong");
  }
};

export const updateCategory = async (
  req: AuthenticatedRequest,
  res: Response
) => {
  let newThumb: string | undefined;
  try {
    if (req.file) {
      newThumb = req.file.filename;
    }
    const { name, description, date, category_id } = categorySchema.parse(
      req.body
    );
    if (!category_id || category_id == undefined) {
      if (newThumb) {
        storage_delete_file(newThumb, "uploads/galleries");
      }
      return sendErrorResponse(res, "Category is required");
    }
    let slug_name = slug(name);
    const isExistCategory = await prisma.galleryCategory.findFirst({
      where: {
        slug: slug_name,
        NOT: {
          id: Number(category_id)
        }
      }
    });
    if (isExistCategory) {
      if (newThumb) {
        storage_delete_file(newThumb, "uploads/galleries");
      }
      return sendErrorResponse(res, "Category already exists", 400);
    }
    const existingCategory = await prisma.galleryCategory.findUnique({
      where: { id: Number(category_id) }
    });
    let oldFile = existingCategory?.thumbnail_image;
    const user_id = req.auth_user.id;
    const updateData: any = {
      name: name,
      date: new Date(date),
      description: description,
      updated_by: user_id
    };
    if (newThumb) {
      updateData.thumbnail_image = newThumb;
    }
    const updateCategory = await prisma.galleryCategory.update({
      where: { id: Number(category_id) },
      data: updateData
    });
    if (newThumb && oldFile) {
      storage_delete_file(oldFile, "uploads/galleries");
    }
    let image_name = updateCategory.thumbnail_image;
    let result = {
      ...updateCategory,
      thumbnail_image_url: storage_url(image_name, "uploads/galleries")
    };
    return sendSuccessResponse(res, result, "Category updated successfully");
  } catch (error) {
    if (error instanceof ZodError) {
      return ValidationError(error, res);
    }
    return sendErrorResponse(res, "Something went wrong");
  }
};

export const categories = async (req: AuthenticatedRequest, res: Response) => {
  const pageSize: number = Number(process.env.PAGINATELENTH) || 10;
  const page: number = Number(req.query.page) || 1;

  const skip = (page - 1) * pageSize;
  const categories: any[] = await prisma.galleryCategory.findMany({
    skip,
    take: pageSize
  });
  const total = await prisma.galleryCategory.count();
  const totalPages = Math.ceil(total / pageSize);
  const datas = categories.map((item) => ({
    ...item,
    thumbnail_image_url: storage_url(item.thumbnail_image, "uploads/galleries")
  }));
  const result: any = {
    currentPage: page,
    datas,
    total,
    pageSize,
    totalPages
  };
  return sendSuccessResponse(res, result, "Category list");
};

export const editCategoryById = async (
  req: AuthenticatedRequest,
  res: Response
) => {
  try {
    const category_id = req.params.id ?? null;
    if (!category_id) {
      return sendErrorResponse(res, "Service id is required", 400);
    }

    const category = await prisma.galleryCategory.findUnique({
      where: { id: Number(category_id) }
    });

    if (!category) {
      return sendErrorResponse(res, "Data not found", 404);
    }
    let image_name = category.thumbnail_image;
    let result = {
      ...category,
      thumbnail_image_url: storage_url(image_name, "uploads/galleries")
    };
    return sendSuccessResponse(res, result, "Category get by id");
  } catch (error) {
    return sendErrorResponse(res, "Something went wrong");
  }
};

export const deleteCategoryById = async (
  req: AuthenticatedRequest,
  res: Response
) => {
  try {
    const category_id = req.params.id ?? null;
    if (!category_id) {
      return sendErrorResponse(res, "Category id is required", 400);
    }

    const galleryCategory = await prisma.galleryCategory.findUnique({
      where: { id: Number(category_id) }
    });

    if (!galleryCategory) {
      return sendErrorResponse(res, "Data not found", 404);
    }

    const galleryCategoryDelete = await prisma.galleryCategory.delete({
      where: { id: Number(category_id) }
    });

    return sendSuccessResponse(
      res,
      galleryCategoryDelete,
      "Deleted success fully"
    );
  } catch (error) {
    return sendErrorResponse(res, "Something went wrong");
  }
};

export const updateCategoryStatus = async (
  req: AuthenticatedRequest,
  res: Response
) => {
  try {
    const { category_id, status } = req.body;
    if (!category_id || category_id == undefined) {
      return sendErrorResponse(res, "Id is required");
    }

    const user_id = req.auth_user.id;
    const user = await prisma.galleryCategory.update({
      where: { id: Number(category_id) },
      data: {
        status: status,
        updated_by: user_id
      }
    });
    let result = user;
    return sendSuccessResponse(
      res,
      result,
      "category Status updated successfully"
    );
  } catch (error) {
    if (error instanceof ZodError) {
      return ValidationError(error, res);
    }
    return sendErrorResponse(res, "Something went wrong");
  }
};

export const categoriesApi = async (
  req: AuthenticatedRequest,
  res: Response
) => {
  const pageSize: number = Number(process.env.PAGINATELENTH) || 10;
  const page: number = Number(req.query.page) || 1;

  const skip = (page - 1) * pageSize;
  const categories: any[] = await prisma.galleryCategory.findMany({
    skip,
    take: pageSize,
    where: {
      status: "published"
    }
  });
  const total = await prisma.galleryCategory.count();
  const totalPages = Math.ceil(total / pageSize);
  const datas = categories.map((item) => ({
    ...item,
    thumbnail_image_url: storage_url(item.thumbnail_image, "uploads/galleries")
  }));
  const result: any = {
    currentPage: page,
    datas,
    total,
    pageSize,
    totalPages
  };
  return sendSuccessResponse(res, result, "Category list");
};
