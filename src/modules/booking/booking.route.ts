import { Router } from "express";
import auth from "../../middleware/auth.middleware";
import { USER_ROLE } from "../../types/type";
import { bookingController } from "./booking.controller";

const router = Router();

//!Create Booking Event Tickets ROOT START
router.post("/",auth(USER_ROLE.organizer, USER_ROLE.attendee), bookingController.bookingEventTicketsController)
//!Create Booking Event Tickets ROOT END

//!Get User Bookings Tickets By Get Method ROOT START
router.get("/", auth(USER_ROLE.organizer, USER_ROLE.attendee), bookingController.getBookingEventTicketsController)
//!Get User Bookings Tickets By Get Method ROOT END

//!Cancel Booking Event Tickets ROOT by specific attendeeID START
router.patch("/:id/cancel", auth(USER_ROLE.organizer, USER_ROLE.attendee), bookingController.cancelBookingEventTicketsController)
//!Cancel Booking Event Tickets ROOT by specific attendeeID END




export const bookingRouter = router;