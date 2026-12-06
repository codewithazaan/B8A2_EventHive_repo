import type { NextFunction, Request, Response } from "express";
import sendResponse from "../../utils/sendResponse";
import { bookingService } from "./booking.service";

const bookingEventTicketsController = async(req: Request, res: Response, next: NextFunction) =>{

    try {

        const mainReqBody = req.body;
        const attendeeId = req.user!.id;

        const result = await bookingService.bookingEventTicketsService(mainReqBody, attendeeId);

            sendResponse(res, {
            statusCode:201,
            success: true,
            message: "Tickets booked successfully",
            data: result
        })

        
    } catch (error) {
        return next(error)
    }

}


export const bookingController = {
    bookingEventTicketsController
}






