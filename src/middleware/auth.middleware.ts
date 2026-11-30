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
        if(role && !["attendee", "organizer"].includes(role)){
            return next(
                new AppError(400, [{
                     field: "role",
                     message: "Allowed Role must be either attendee or organizer"
                }],"Invalid role provided")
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

        //?Validation For SIGN UP END
        next()
    } catch (error) {
        next(error)
    }
}
}

export default auth;