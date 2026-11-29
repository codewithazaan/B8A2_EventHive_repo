import type { NextFunction, Request, Response } from "express";

class AppError extends Error{
    statusCode: number;
    errors: { field : string; message : string}[];

    constructor(statusCode: number,  errors: { field : string; message : string}[], message: string){
        super(message);
        this.statusCode = statusCode;
        this.errors= errors
    }
}

const globalErrorHandler = (
    err: AppError,
    req: Request,
    res: Response,
    next: NextFunction
) => {

    console.log(err.stack);

    res.status(err.statusCode).json({
        success: false,
        message: err.message || "Validation Error",
        errors: err.errors
        
    });
}
export default globalErrorHandler;