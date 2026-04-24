import { Response } from "express";
import { AuthenticatedRequest } from "@/interfaces";
import { settingsSchema } from "@/utils/validationSchemes";
import { prisma } from "@/lib/prisma";
import { sendErrorResponse, sendSuccessResponse } from "@/utils/helpers";
import { storage_delete_file } from "@/utils/helpers";
import { storage_url } from "@/utils/helpers";

export const upsertSetting = async (
  req: AuthenticatedRequest,
  res: Response
) => {
  try {
    const settings = settingsSchema.parse(req.body);

    if (!settings || typeof settings !== "object") {
      if (req.file) storage_delete_file(req.file.filename, "uploads/logo");
      return sendErrorResponse(res, "Invalid settings data");
    }

    const entries = Object.entries(settings);

    if (req.file) {
      entries.push(["logo", req.file.filename]); // key = "logo"
    }

    const results = await Promise.all(
      entries.map(([key, value]) =>
        prisma.setting.upsert({
          where: { key },
          update: { value: String(value) },
          create: { key, value: String(value) }
        })
      )
    );

    return sendSuccessResponse(res, results, "Settings saved successfully");
  } catch (error) {
    console.error(error);

    if (req.file) {
      storage_delete_file(req.file.filename, "uploads/logo");
    }

    return sendErrorResponse(res, "Something went wrong");
  }
};

export const getSetting = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const settings = await prisma.setting.findMany({
      where: { status: "active" }
    });

    const mappedSettings = settings.reduce((acc: any, item) => {
      acc[item.key] = item.value;

      if (item.key === "logo" && item.value) {
        acc[`${item.key}_url`] = storage_url(item.value, "uploads/logo");
      }

      return acc;
    }, {});

    return sendSuccessResponse(res, mappedSettings, "setting list");
  } catch (error) {
    console.error(error);
    return sendErrorResponse(res, "Something went wrong");
  }
};
