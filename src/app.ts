import express, { type Application } from "express";
import { authRouter } from "./modules/auth/auth.route";
import globalErrorHandler from "./middleware/error.middleware";
import { eventRouter } from './modules/event/event.route';

//!Application Create
const app: Application = express()

//?Needed Middleware Method Package
app.use(express.json());
app.use(express.text());
app.use(express.urlencoded({extended: true}))

//todo ROOT URL Created 
app.use("/api/v1/auth", authRouter)

//todo Create EVENT && Get All Events Root
app.use("/api/v1/events", eventRouter)


//todo Global Error Handler
app.use(globalErrorHandler);





export default app;