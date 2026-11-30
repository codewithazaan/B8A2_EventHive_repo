import express, { type Application } from "express";
import { authRouter } from "./modules/auth/auth.route";
import globalErrorHandler from "./middleware/error.middleware";

//!Application Create
const app: Application = express()

//?Needed Middleware Method Package
app.use(express.json());
app.use(express.text());
app.use(express.urlencoded({extended: true}))

//todo ROOT URL Created 
app.use("/api/v1/auth", authRouter)


app.use(globalErrorHandler);



export default app;