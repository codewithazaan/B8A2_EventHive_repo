import type { NextFunction, Request, Response } from "express";
import { eventService } from "./event.service";
import sendResponse from "../../utils/sendResponse";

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
        next(error)
    }

}

export const eventController = {
    createEventController
}