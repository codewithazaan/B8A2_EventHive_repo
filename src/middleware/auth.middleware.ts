import type { NextFunction, Request, Response } from "express";
import type { Role } from "../types/type";
import { AppError } from "./error.middleware";
import { pool } from "../config/db";
import jwt, { type JwtPayload } from 'jsonwebtoken';
import { config } from "../config/env";

const auth = (...roles: Role[]) => {


return async(req: Request, res: Response, next: NextFunction) =>{
try {

            //* For Getting Token From From Headers Inside Authorization
            const token = req.headers.authorization; 

            //! Check token exist or not
            if (!token) {
                throw new AppError(401, [{
                    field: "access token",
                    message: "Missing/invalid token"
                }], "Unauthorized Access");
            }

            //! Handle both Bearer and normal token
            const accessToken = token.startsWith("Bearer ")
                ? token.slice(7).trim()
                : token.trim();
            
            //*Condition For Checking Normal TOKEN Or BEARER TOKEN
            if (!accessToken) {
                throw new AppError(401, [{
                    field: "access token",
                    message: "Invalid token"
                }], "Unauthorized Access");
            }

            //* Verify token
            const decoded = jwt.verify(
                accessToken,
                config.jwt_secret
            ) as JwtPayload;


            //!Checking id From TOKEN
            if(!decoded.id){
                    throw new AppError(401, [{
                    field: "Token id",
                    message: "User id not match from TOKEN"
                }], "Unauthorized Access");
            }

            // Find user in database
            const user = await pool.query(`
                SELECT * FROM users WHERE id = $1
            `, [decoded.id]);

            //!checking User Is Exist Database Or Not
            if (user.rows.length === 0) {
                throw new AppError(404, [{
                    field: "user",
                    message: "User Not Found"
                }], "The resource does not exist");
            }

            //! Checking role is verified or not
            if (roles.length && !roles.includes(user.rows[0].role)) {
                throw new AppError(403, [{
                    field: "role",
                    message: "Caller does not have permission"
                }], "Access to the requested resource is forbidden");
            }

            //! Creating new user property inside req.body to access this data needed places
            req.user = decoded;
            next();
        }
        
        catch (error) {
        next(error)
    }
}
}

export default auth;