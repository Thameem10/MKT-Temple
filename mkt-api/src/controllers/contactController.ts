import { Response } from "express";
import { AuthenticatedRequest } from "@/interfaces";
import { prisma } from "@/lib/prisma";
import { sendSuccessResponse } from "@/utils/helpers";

export const getContact = async (req: AuthenticatedRequest, res: Response) => {
  const contact = await prisma.contact.findMany({});

  const result: any = {
    contact
  };
  return sendSuccessResponse(res, result, "contact list");
};
