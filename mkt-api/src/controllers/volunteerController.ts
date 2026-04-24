import { Response } from "express";
import { AuthenticatedRequest } from "@/interfaces";
import { prisma } from "@/lib/prisma";
import { sendSuccessResponse } from "@/utils/helpers";

export const getVolunteer = async (
  req: AuthenticatedRequest,
  res: Response
) => {
  const volunteer = await prisma.volunteer.findMany({});

  const result: any = {
    volunteer
  };
  return sendSuccessResponse(res, result, "Volunteer list");
};
