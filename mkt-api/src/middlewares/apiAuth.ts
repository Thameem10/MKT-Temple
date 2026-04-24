import { Response, Request, NextFunction } from 'express';
import { sendErrorResponse} from '@utils/helpers';

export const apiAuth = (req : Request, res : Response, next : NextFunction) => {
    const reqApiKey = req.header("x-mkt-key");
    const apiKey = process.env.API_KEY;
    if (apiKey != reqApiKey) {
        return sendErrorResponse(res, 'Forbidden', 403);
    }
    try {
        next();
    } catch (error){
        return sendErrorResponse(res, 'Forbidden', 403)
    }
}
