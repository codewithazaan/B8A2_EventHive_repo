import { Router } from "express";
import auth from "../../middleware/auth.middleware";
import { USER_ROLE } from "../../types/type";
import { bookingController } from "./booking.controller";

const router = Router();

//!Create Booking Event Tickets ROOT START
router.post("/",auth(USER_ROLE.organizer, USER_ROLE.attendee), bookingController.bookingEventTicketsController)
//!Create Booking Event Tickets ROOT END




export const bookingRouter = router;