import { Response } from "express";
import { AuthenticatedRequest } from "@/interfaces";
import { gallerySchema } from "@/utils/validationSchemes";
import { prisma } from "@/lib/prisma";
import slug from "slug";
import {
  sendErrorResponse,
  sendSuccessResponse,
  storage_url
} from "@/utils/helpers";
import { ValidationError, storage_delete_file } from "@/utils/helpers";
import { number, ZodError } from "zod";

export const createGallery = async (
  req: AuthenticatedRequest,
  res: Response
) => {
  try {
    const { name, description, date, category_name } = gallerySchema.parse(
      req.body
    );

    if (!req.file) {
      return sendErrorResponse(res, "Thumbnail image is required", 400);
    }

    const galleryImages = req.files as Express.Multer.File[] | undefined;

    const slug_name = slug(name);

    const categoryRecord = await prisma.galleryCategory.findFirst({
      where: {
        name: category_name?.trim()
      }
    });

    if (!categoryRecord) {
      storage_delete_file(req.file.filename, "uploads/galleries");
      return sendErrorResponse(res, "Category not found", 404);
    }

    const isExistGallery = await prisma.gallery.findFirst({
      where: { slug: slug_name }
    });

    if (isExistGallery) {
      storage_delete_file(req.file.filename, "uploads/galleries");
      return sendErrorResponse(res, "Gallery already exists", 400);
    }

    const user_id = req.auth_user.id;
    const thumb_file = req.file.filename;

    // Transaction
    const gallery = await prisma.$transaction(async (tx) => {
      // Create gallery
      const createdGallery = await tx.gallery.create({
        data: {
          category_id: Number(categoryRecord.id),
          name,
          description,
          date: new Date(date),
          image: thumb_file, // thumbnail
          slug: slug_name,
          created_by: user_id,
          updated_by: user_id
        }
      });

      // Insert multiple gallery images
      if (galleryImages && galleryImages.length > 0) {
        await tx.galleryImage.createMany({
          data: galleryImages.map((file, index) => ({
            gallery_id: createdGallery.id,
            name: file.filename,
            is_default: index === 0, // first image as default
            created_by: user_id,
            updated_by: user_id
          }))
        });
      }

      return createdGallery;
    });

    return sendSuccessResponse(res, gallery, "Gallery created successfully");
  } catch (error) {
    console.error(error);

    // Cleanup uploaded files on failure
    if (req.file?.filename) {
      storage_delete_file(req.file.filename, "uploads/galleries");
    }

    if (Array.isArray(req.files)) {
      req.files.forEach((file) => {
        storage_delete_file(file.filename, "uploads/galleries");
      });
    }

    if (error instanceof ZodError) {
      return ValidationError(error, res);
    }

    return sendErrorResponse(res, "Something went wrong");
  }
};

export const updateGallery = async (
  req: AuthenticatedRequest,
  res: Response
) => {
  let newThumb: string | undefined;

  try {
    if (req.file) {
      newThumb = req.file.filename;
    }

    const galleryImages = req.files as Express.Multer.File[] | undefined;

    const { name, description, date, category_name, gallery_id } =
      gallerySchema.parse(req.body);

    if (!gallery_id) {
      if (newThumb) storage_delete_file(newThumb, "uploads/galleries");
      return sendErrorResponse(res, "Gallery ID is required", 400);
    }

    const slug_name = slug(name);

    const isExistGallery = await prisma.gallery.findFirst({
      where: {
        slug: slug_name,
        NOT: { id: Number(gallery_id) }
      }
    });

    if (isExistGallery) {
      if (newThumb) storage_delete_file(newThumb, "uploads/galleries");
      return sendErrorResponse(res, "Gallery already exists", 400);
    }

    const categoryRecord = await prisma.galleryCategory.findFirst({
      where: { name: category_name?.trim() }
    });

    if (!categoryRecord) {
      if (newThumb) storage_delete_file(newThumb, "uploads/galleries");
      return sendErrorResponse(res, "Category not found", 404);
    }

    const existingGallery = await prisma.gallery.findUnique({
      where: { id: Number(gallery_id) }
    });

    if (!existingGallery) {
      if (newThumb) storage_delete_file(newThumb, "uploads/galleries");
      return sendErrorResponse(res, "Gallery not found", 404);
    }

    const oldFile = existingGallery.image;
    const user_id = req.auth_user.id;

    const updatedGallery = await prisma.$transaction(async (tx) => {
      const gallery = await tx.gallery.update({
        where: { id: Number(gallery_id) },
        data: {
          name,
          slug: slug_name,
          date: new Date(date),
          description,
          updated_by: user_id,
          category_id: categoryRecord.id,
          ...(newThumb && { image: newThumb })
        }
      });

      // Add new gallery images (if any)
      if (galleryImages && galleryImages.length > 0) {
        await tx.galleryImage.createMany({
          data: galleryImages.map((file) => ({
            gallery_id: gallery.id,
            name: file.filename,
            created_by: user_id,
            updated_by: user_id
          }))
        });
      }

      return gallery;
    });

    // Delete old thumbnail after successful update
    if (newThumb && oldFile) {
      storage_delete_file(oldFile, "uploads/galleries");
    }

    const result = {
      ...updatedGallery,
      thumbnail_image_url: storage_url(
        updatedGallery.image,
        "uploads/galleries"
      )
    };

    return sendSuccessResponse(res, result, "Gallery updated successfully");
  } catch (error) {
    console.error(error);

    // Cleanup uploaded files on failure
    if (newThumb) {
      storage_delete_file(newThumb, "uploads/galleries");
    }

    if (Array.isArray(req.files)) {
      req.files.forEach((file) =>
        storage_delete_file(file.filename, "uploads/galleries")
      );
    }

    if (error instanceof ZodError) {
      return ValidationError(error, res);
    }

    return sendErrorResponse(res, "Something went wrong");
  }
};

export const galleries = async (req: AuthenticatedRequest, res: Response) => {
  const categoryId = req.params.id ?? null;
  if (!categoryId) {
    return sendErrorResponse(res, "category id is required", 400);
  }
  const pageSize: number = Number(process.env.PAGINATELENTH) || 10;
  const page: number = Number(req.query.page) || 1;

  const skip = (page - 1) * pageSize;
  const galleries: any[] = await prisma.gallery.findMany({
    where: {
      category_id: Number(categoryId)
    },
    include: {
      gallery_categories: {
        select: {
          name: true
        }
      },
      gallery_images: {
        select: {
          id: true,
          name: true
        }
      }
    },
    skip,
    take: pageSize
  });
  const total = await prisma.gallery.count({
    where: {
      category_id: Number(categoryId)
    }
  });
  const totalPages = Math.ceil(total / pageSize);
  const datas = galleries.map((item) => ({
    ...item,
    thumbnail_image_url: storage_url(item.image, "uploads/galleries"),
    gallery_images: item.gallery_images.map((img: any) => ({
      ...img,
      image_url: storage_url(img.name, "uploads/galleries")
    }))
  }));

  const result: any = {
    currentPage: page,
    datas,
    total,
    pageSize,
    totalPages
  };
  return sendSuccessResponse(res, result, "Gallery list");
};

export const editGalleryById = async (
  req: AuthenticatedRequest,
  res: Response
) => {
  try {
    const gallery_id = req.params.id ?? null;
    if (!gallery_id) {
      return sendErrorResponse(res, "gallery id is required", 400);
    }

    const gallery = await prisma.gallery.findUnique({
      where: { id: Number(gallery_id) }
    });

    if (!gallery) {
      return sendErrorResponse(res, "Data not found", 404);
    }
    let image_name = gallery.image;
    let result = {
      ...gallery,
      thumbnail_image_url: storage_url(image_name, "uploads/galleries")
    };
    return sendSuccessResponse(res, result, "gallery get by id");
  } catch (error) {
    return sendErrorResponse(res, "Something went wrong");
  }
};

export const deleteGalleryById = async (
  req: AuthenticatedRequest,
  res: Response
) => {
  try {
    const gallery_id = req.params.id ?? null;
    if (!gallery_id) {
      return sendErrorResponse(res, "Gallery id is required", 400);
    }

    const gallery = await prisma.gallery.findUnique({
      where: { id: Number(gallery_id) }
    });

    if (!gallery) {
      return sendErrorResponse(res, "Data not found", 404);
    }

    const galleryDelete = await prisma.gallery.delete({
      where: { id: Number(gallery_id) }
    });

    return sendSuccessResponse(res, galleryDelete, "Deleted success fully");
  } catch (error) {
    return sendErrorResponse(res, "Something went wrong");
  }
};

export const deleteGalleryImageById = async (
  req: AuthenticatedRequest,
  res: Response
) => {
  try {
    const gallery_image_id = req.params.id ?? null;
    if (!gallery_image_id) {
      return sendErrorResponse(res, "Gallery Image id is required", 400);
    }

    const gallery = await prisma.galleryImage.findUnique({
      where: { id: Number(gallery_image_id) }
    });

    if (!gallery) {
      return sendErrorResponse(res, "Data not found", 404);
    }

    const galleryDelete = await prisma.galleryImage.delete({
      where: { id: Number(gallery_image_id) }
    });

    return sendSuccessResponse(res, galleryDelete, "Deleted success fully");
  } catch (error) {
    return sendErrorResponse(res, "Something went wrong");
  }
};

export const updateGalleryStatus = async (
  req: AuthenticatedRequest,
  res: Response
) => {
  try {
    const { gallery_id, status } = req.body;
    if (!gallery_id || gallery_id == undefined) {
      return sendErrorResponse(res, "Id is required");
    }

    const user_id = req.auth_user.id;
    const user = await prisma.gallery.update({
      where: { id: Number(gallery_id) },
      data: {
        status: status,
        updated_by: user_id
      }
    });
    let result = user;
    return sendSuccessResponse(
      res,
      result,
      "gallery Status updated successfully"
    );
  } catch (error) {
    if (error instanceof ZodError) {
      return ValidationError(error, res);
    }
    return sendErrorResponse(res, "Something went wrong");
  }
};

export const galleriesApi = async (
  req: AuthenticatedRequest,
  res: Response
) => {
  const categoryId = req.params.id ?? null;
  if (!categoryId) {
    return sendErrorResponse(res, "category id is required", 400);
  }
  const pageSize: number = Number(process.env.PAGINATELENTH) || 10;
  const page: number = Number(req.query.page) || 1;

  const skip = (page - 1) * pageSize;
  const galleries: any[] = await prisma.gallery.findMany({
    where: {
      category_id: Number(categoryId),
      status: "published"
    },
    include: {
      gallery_categories: {
        select: {
          name: true
        }
      },
      gallery_images: {
        select: {
          id: true,
          name: true
        }
      }
    },
    skip,
    take: pageSize
  });
  const total = await prisma.gallery.count({
    where: {
      category_id: Number(categoryId)
    }
  });
  const totalPages = Math.ceil(total / pageSize);
  const datas = galleries.map((item) => ({
    ...item,
    thumbnail_image_url: storage_url(item.image, "uploads/galleries"),
    gallery_images: item.gallery_images.map((img: any) => ({
      ...img,
      image_url: storage_url(img.name, "uploads/galleries")
    }))
  }));

  const result: any = {
    currentPage: page,
    datas,
    total,
    pageSize,
    totalPages
  };
  return sendSuccessResponse(res, result, "Gallery list");
};
