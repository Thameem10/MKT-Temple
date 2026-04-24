import { Response, Request, NextFunction } from 'express';
import { sendErrorResponse} from '../utils/helpers';
import jwt from 'jsonwebtoken';
import { PrismaClient } from "@prisma/client";
import { AuthenticatedRequest } from '@/interfaces';

const prisma = new PrismaClient();
export const auth = async (req : AuthenticatedRequest, res : Response, next : NextFunction) => {
    const JWT_SECRET = process.env.JWT_SECRET as string;
    const token = req.header("Authorization")?.split(" ")[1];
    if (!token) {
        return sendErrorResponse(res, 'Unauthorized', 401);
    }
    try {
        const decode_token = jwt.verify(token,JWT_SECRET) as {user_id: number};
        const user = await prisma.admin.findUnique({
            omit:{
                password:true
            },
            where:{
                id:decode_token.user_id
            }
        });
        req.auth_user = user;
        next();
    } catch (error){
        return sendErrorResponse(res, 'Invalid token', 200)
    }
}
