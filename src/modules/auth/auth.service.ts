
import bcrypt from "bcryptjs";
import type { logInUserType, signUpUserType } from "./auth.interface";
import { authRepository } from "./auth.repository";
import { pool } from "../../config/db";
import { AppError } from "../../middleware/error.middleware";
import jwt, { type Secret, type SignOptions } from "jsonwebtoken";
import { config } from "../../config/env";


const signUpUserService = async(payload: signUpUserType) =>{





        const{name, email, password, role} = payload;

        //?Validation For SIGN UP START

         //todo Required filed Error Handle Condition
         if(!name){
              throw new AppError(400, [{
                    field: "name",
                    message: "Name must be provided"
                }],
                "validation failure"
            )     
         }

             if(!email){
                throw new AppError(400, [{
                    field: "email",
                    message: "email must be provided"
                }],
                "validation failure"
            )
         }

         //*Error Handle Of Typing Valid Email Format
         const validEmailFormat: RegExp = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
         if(!validEmailFormat.test(email)){
              throw new AppError(400, [{
                    field: "email",
                    message:"Please provide a valid email address"
                }],
                "validation failure"
            ) 
         }

             if(!password){
             throw new AppError(400, [{
                    field: "password",
                    message: "password must be provided"
                }],
                "validation failure"
            )
         }

         if(password.length < 8){
               throw new AppError(400, [{
                    field: "password",
                    message: "Password length must be at least 8 characters"
                }],
                "validation failure"
            )
         }
   

        //*Existing Email Register Error Handle
         const existingEmail = await authRepository.existingEmail(email);

            if(existingEmail){
                throw new AppError(
                        409,
                        [{
                            field: "email",
                            message: "email already registered"
                        }],
                        "Duplicate Email Conflict Error"
                    )
            }

                 if(role && !["attendee", "organizer"].includes(role)){
             throw new AppError(400, [{
                     field: "role",
                     message: "Allowed Role must be either attendee or organizer"
                }],"Invalid role provided")
        }
        //?Validation For SIGN UP END

        //todo password Hashed
          const hashPassword = await bcrypt.hash(password, 10);

    const result = await authRepository.signUpUserIntoDB
    ({
        ...payload,
        password: hashPassword
    });
    delete result.rows[0].password;
    return result;
  
}

//! Log In User Service
const logInUserService = async(payload : logInUserType) =>{
    const user = await authRepository.logInUserIntoDB(payload);

    const{password} = payload;
        //*email Exist
       if(user.rowCount === 0){
            throw new AppError(401, [{
                field: "email",
                message: "invalid email"
            }], "invalid email or password")
        }

            //*password Match
        const comparePassword = await bcrypt.compare(password, user.rows[0].password);

        if(!comparePassword){
               throw new AppError(401, [{
                field: "password",
                message: "invalid password"
            }], "invalid email or password")
        }

        delete user.rows[0].password;

        //todo Token generate
        const userBody = user.rows[0];

        const jwtPayload =  {
            id: userBody.id,
            role: userBody.role
        }

       const jwt_expires_in: SignOptions = {
    expiresIn: config.jwt_expires_in 
};

//* Access Token Body Create
const accessToken = jwt.sign(
    jwtPayload,
    config.jwt_secret as Secret,
    jwt_expires_in
);

return {accessToken, user: user.rows[0]}
        
}



export const authService = {
    signUpUserService,
    logInUserService
}