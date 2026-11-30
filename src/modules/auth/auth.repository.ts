import { pool } from "../../config/db";
import { AppError } from "../../middleware/error.middleware";
import type { logInUserType, signUpUserType } from "./auth.interface";
import bcrypt from "bcryptjs";

//!Existing Email Handle Error
const existingEmail = async(email: string) =>{
     const userEmail = await pool.query(`
                SELECT * FROM users WHERE email=$1
            `,[email])
            return userEmail.rows[0]
}

//!sign up
const signUpUserIntoDB = async(payload: signUpUserType) =>{

    const{name, email, password, role} = payload;

    const result = await pool.query(`
        INSERT INTO users(name, email, password, role) VALUES($1, $2, $3, COALESCE($4, 'attendee')) RETURNING *
        `,[name, email, password, role]);
        return result;
}


//!log in
const logInUserIntoDB = async(payload : logInUserType) =>{
    const{email, password} = payload;

    const user = await pool.query(`
        SELECT * FROM users WHERE email=$1
        `,[email])

        if(user.rowCount === 0){
            throw new AppError(401, [{
                field: "email",
                message: "invalid email"
            }], "invalid email or password")
        }

}

export const authRepository = {
    signUpUserIntoDB,
    logInUserIntoDB,
    existingEmail 
}