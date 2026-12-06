import { Router } from "express";
import { eventController } from "./event.controller";
import auth from "../../middleware/auth.middleware";
import { USER_ROLE } from "../../types/type";

const router = Router();

//!Create New EVENT ROOT START
router.post("/",auth(USER_ROLE.organizer),eventController.createEventController)
//!Create New EVENT ROOT END

//!Get All Events route START
router.get("/", eventController.getAllEventsController)
//!Get All Events route END

//! Get Single Event by ID START
router.get("/:id", eventController.getSingleEventController)
//! Get Single Event by ID END

//! Update Event Root Only Organizer START
router.patch("/:id",auth(USER_ROLE.organizer),eventController.updateEventController)
//! Update Event Root Only Organizer END

//!Delete Event Root Can Access Only Organizer START
router.delete("/:id",auth(USER_ROLE.organizer),eventController.deleteEventController)
//!Delete Event Root Can Access Only Organizer END

export const eventRouter = router;