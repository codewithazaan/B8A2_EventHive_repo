import type { NextFunction, Request, Response } from "express";
import { eventService } from "./event.service";
import sendResponse from "../../utils/sendResponse";
import { AppError } from "../../middleware/error.middleware";
import { pool } from "../../config/db";
import { eventRepository } from './event.repository';

const createEventController = async(req: Request, res: Response, next: NextFunction) =>{

    try {

        const mainReqBody = req.body;
        const organizer_id = req.user!.id;

        //!sending parameter userID as an organizerID and also main body
        const result = await eventService.createEventService(mainReqBody, organizer_id)

        sendResponse(res, {
            statusCode:201,
            success: true,
            message: "Event created successfully",
            data: result
        })
        
    } catch (error) {
       return next(error)
    }

};

//!Get All Events Controller START
const getAllEventsController = async(req: Request, res: Response, next: NextFunction) =>{
    try {
        const search = typeof req.query.search === "string"
                        ? req.query.search.trim()
                        : undefined;
        
        const events = await eventService.getAllEventsFromService(search);

           sendResponse(res, {
            statusCode:200,
            success: true,
            message: "Events retrieved successfully",
            data: events
        })

    } catch (error) {
       return next(error)
        
    }
};
//!Get All Events Controller END


//? Get Single Event Controller START
const getSingleEventController = async(req: Request, res: Response, next: NextFunction) =>{

    try {

        const id = Number(req.params.id);
        
        if(!Number.isSafeInteger(id) || id <= 0){
            throw new AppError(400, [
                {
                field: "id",
                message: "Invalid event ID"
                }
            ],"invalid id")
        }
        
        const event = await eventService.getSingleEventFromService(id);

        sendResponse(res, {
            statusCode: 200,
            success: true,
            message: "Event retrieved successfully",
            data: event
        });
        
    } catch (error) {
        return next(error)
    }

}
//? Get Single Event Controller EVENT

//!Update Event Controller START
const updateEventController = async(req: Request, res: Response, next: NextFunction) =>{

    try {
        const eventBody = req.body;
        const organizerId = req.user!.id;
        const eventId = Number(req.params.id);
        const result = await eventService.updateEventService(eventBody, organizerId, eventId)

        sendResponse(res,{
            statusCode:200,
            success:true,
            message:"Event updated successfully",
            data: result
        })
    } catch (error) {
        return next(error)
        
    }

}
//!Update Event Controller END

//todo Delete Event Controller START
const deleteEventController = async(req: Request, res: Response, next: NextFunction) =>{

  try {

      const eventId = Number(req.params.id);
    const organizerId = req.user!.id;

    const result = await eventService.deleteEventService(eventId, organizerId)

    sendResponse(res, {
        statusCode: 200,
        success: true,
        message: "Event deleted successfully",
        data: null
    })
    
  } catch (error) {
    return next(error)
  }
}
//todo Delete Event Controller END

export const eventController = {
    createEventController,
    getAllEventsController,
    getSingleEventController,
    updateEventController,
    deleteEventController
}