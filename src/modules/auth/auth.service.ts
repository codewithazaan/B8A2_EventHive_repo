
import bcrypt from "bcryptjs";
import type { signUpUserType } from "./auth.interface";
import { authRepository } from "./auth.repository";
import { pool } from "../../config/db";

const signUpUserService = async(payload: signUpUserType) =>{

    const result = await authRepository.signUpUserIntoDB
    (payload);
    return result;
  
}

export const authService = {
    signUpUserService
}