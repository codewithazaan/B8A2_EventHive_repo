import type { NextFunction, Request, Response } from "express";
import type { Role } from "../types/type";
import { AppError } from "./error.middleware";
import { pool } from "../config/db";

const auth = (...roles: Role[]) => {

return async(req: Request, res: Response, next: NextFunction) =>{

    try {
        console.log("Roles", roles)

        const{name, email, password, role} = req.body;

        //?Validation For SIGN UP START

         //todo Required filed Error Handle Condition
         if(!name){
            return next(
                new AppError(400, [{
                    field: "name",
                    message: "Name must be provided"
                }],
                "validation failure"
            )
            )
         }

             if(!email){
            return next(
                new AppError(400, [{
                    field: "email",
                    message: "email must be provided"
                }],
                "validation failure"
            )
            )
         }

         //*Error Handle Of Typing Valid Email Format
         const validEmailFormat : RegExp = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
         if(!validEmailFormat.test(email)){
               return next(
                new AppError(400, [{
                    field: "email",
                    message:"Please provide a valid email address"
                }],
                "validation failure"
            )
            )
         }

             if(!password){
            return next(
                new AppError(400, [{
                    field: "password",
                    message: "password must be provided"
                }],
                "validation failure"
            )
            )
         }

         if(password.length < 8){
               return next(
                new AppError(400, [{
                    field: "password",
                    message: "Password length must be at least 8 characters"
                }],
                "validation failure"
            )
            )
         }
   

        //*Existing Email Register Error Handle
        const userEmail = await pool.query(`
                SELECT * FROM users WHERE email=$1
            `,[email])

            if(userEmail.rows[0]){
                return next(
                    new AppError(
                        409,
                        [{
                            field: "email",
                            message: "email already registered"
                        }],
                        "Duplicate Email Conflict Error"
                    )
                )
            }

                 if(role && !["attendee", "organizer"].includes(role)){
            return next(
                new AppError(400, [{
                     field: "role",
                     message: "Allowed Role must be either attendee or organizer"
                }],"Invalid role provided")
            )
        }

           


        //?Validation For SIGN UP END
        next()
    } catch (error) {
        next(error)
    }
}
}

export default auth;