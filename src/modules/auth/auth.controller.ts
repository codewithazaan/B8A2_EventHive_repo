import type { NextFunction, Request, Response } from "express";



//!Sign Up Function Create START
const signUpUser = async(req: Request, res: Response, next: NextFunction) =>{
try {


       
        
  
    
} catch (error) {
  next(error)
}


}

export const authController = {
    signUpUser
}