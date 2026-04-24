import multer from "multer";
import { Request, NextFunction, Response } from "express";
import { sendErrorResponse } from "@utils/helpers";

const storage = multer.diskStorage({
  destination: "uploads/galleries",
  filename: (req, file, cb) => {
    cb(null, file.fieldname + "-" + Date.now() + "-" + file.originalname);
  }
});

const max_file_size: any = process.env.MAX_UPLOAD_SIZE || 5;
const fileSizeLimit = max_file_size * 1024 * 1024;

export const gallery = multer({
  storage,
  limits: {
    fileSize: fileSizeLimit
  },
  fileFilter: (req, file, cb) => {
    const allowedTypes = ["image/jpeg", "image/jpg", "image/png"];
    if (!allowedTypes.includes(file.mimetype)) {
      return cb(new Error("Only jpeg|jpg|png files are allowed"));
    } else {
      cb(null, true);
    }
  }
});

const upload = gallery.single("thumb_file");

export const categoryUpload = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  upload(req, res, (err) => {
    if (err instanceof multer.MulterError) {
      // Multer error handling
      switch (err.code) {
        case "LIMIT_FILE_SIZE":
          return sendErrorResponse(
            res,
            "File size exceeds the limit of 5MB.",
            400
          );
        case "LIMIT_UNEXPECTED_FILE":
          return sendErrorResponse(res, "Only CSV files are allowed", 400);
        default:
          return sendErrorResponse(res, err.message, 400);
      }
    } else if (err) {
      return sendErrorResponse(res, err.message, 400);
    }
    next();
  });
};

const uploadGallery = gallery.fields([
  { name: "thumb_file", maxCount: 1 },
  { name: "images", maxCount: 10 }
]);

export const galleryUpload = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  uploadGallery(req, res, (err) => {
    if (err instanceof multer.MulterError) {
      switch (err.code) {
        case "LIMIT_FILE_SIZE":
          return sendErrorResponse(
            res,
            "File size exceeds the limit of 5MB.",
            400
          );
        case "LIMIT_UNEXPECTED_FILE":
          return sendErrorResponse(res, "Unexpected file field.", 400);
        default:
          return sendErrorResponse(res, err.message, 400);
      }
    }

    if (err) {
      return sendErrorResponse(res, err.message, 400);
    }

    // Map files for controller convenience
    if (req.files && typeof req.files === "object") {
      req.file = (req.files as any).thumb_file?.[0];
      req.files = (req.files as any).images;
    }

    next();
  });
};

const logoStorage = multer.diskStorage({
  destination: "uploads/logo",
  filename: (req, file, cb) => {
    cb(null, file.fieldname + "-" + Date.now() + "-" + file.originalname);
  }
});

export const logoUploader = multer({
  storage: logoStorage,
  limits: {
    fileSize: fileSizeLimit
  },
  fileFilter: (req, file, cb) => {
    const allowedTypes = ["image/jpeg", "image/jpg", "image/png"];
    if (!allowedTypes.includes(file.mimetype)) {
      return cb(new Error("Only jpeg|jpg|png files are allowed"));
    } else {
      cb(null, true);
    }
  }
});

const uploadLogo = logoUploader.single("logo_file");

export const logoUpload = (req: Request, res: Response, next: NextFunction) => {
  uploadLogo(req, res, (err) => {
    if (err instanceof multer.MulterError) {
      switch (err.code) {
        case "LIMIT_FILE_SIZE":
          return sendErrorResponse(
            res,
            "File size exceeds the limit of 5MB.",
            400
          );
        case "LIMIT_UNEXPECTED_FILE":
          return sendErrorResponse(res, "Unexpected file field", 400);
        default:
          return sendErrorResponse(res, err.message, 400);
      }
    } else if (err) {
      return sendErrorResponse(res, err.message, 400);
    }
    next();
  });
};

const resourceStorage = multer.diskStorage({
  destination: "uploads/resources",
  filename: (req, file, cb) => {
    cb(null, file.fieldname + "-" + Date.now() + "-" + file.originalname);
  }
});

export const resourceUploader = multer({
  storage: resourceStorage,
  limits: {
    fileSize: fileSizeLimit
  },
  fileFilter: (req, file, cb) => {
    const allowedTypes = ["image/jpeg", "image/jpg", "image/png"];
    if (!allowedTypes.includes(file.mimetype)) {
      return cb(new Error("Only jpeg|jpg|png files are allowed"));
    } else {
      cb(null, true);
    }
  }
});

const uploadResource = resourceUploader.single("image_file");

export const resourceUpload = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  uploadResource(req, res, (err) => {
    if (err instanceof multer.MulterError) {
      switch (err.code) {
        case "LIMIT_FILE_SIZE":
          return sendErrorResponse(
            res,
            "File size exceeds the limit of 5MB.",
            400
          );
        case "LIMIT_UNEXPECTED_FILE":
          return sendErrorResponse(res, "Unexpected file field", 400);
        default:
          return sendErrorResponse(res, err.message, 400);
      }
    } else if (err) {
      return sendErrorResponse(res, err.message, 400);
    }
    next();
  });
};
