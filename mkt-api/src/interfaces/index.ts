import { Request } from "express";

export interface AuthenticatedRequest extends Request {
    auth_user?: any,
    file?: any,
    page?: number,
    keywords?:any,
}