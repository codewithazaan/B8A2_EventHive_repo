import type { NextFunction, Request, Response } from "express";
import sendResponse from "../../utils/sendResponse";
import { bookingService } from "./booking.service";

//!Create Booking Event START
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
//!Create Booking Event END


//!Get User Bookings Tickets Controller START
const getBookingEventTicketsController = async(req: Request, res: Response, next: NextFunction) =>{
    try {

            const attendeeId = req.user!.id;

            const result = await bookingService.getBookingEventTicketsService(attendeeId);

            sendResponse(res, {
            statusCode:200,
            success: true,
            message: "Bookings retrieved successfully",
            data: result
            
        })
        
    } catch (error) {
        return next(error)
        
    }
}
//!Get User Bookings Tickets Controller END


export const bookingController = {
    bookingEventTicketsController,
    getBookingEventTicketsController
}






