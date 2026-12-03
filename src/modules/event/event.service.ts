import { AppError } from "../../middleware/error.middleware";
import { authRepository } from "../auth/auth.repository";
import type { CreateEventType } from "./event.interface";
import { eventRepository } from './event.repository';

const createEventService = async(payload : CreateEventType, organizer_id: number) =>{

    //!Destructuring All The Needed Value FROM payload
    const{title, description, category, date, location, total_seats,price} = payload;

    //! title Verification
    if(typeof title !== "string" || !title.trim()){
        throw new AppError(400,[{
            field: "title",
            message: "Title is mandatory"
        }],"validation failure")
    }

    //!description Verification

       if(typeof description !== "string" || !description.trim()){
        throw new AppError(400,[{
            field: "description",
            message: "Description is mandatory"
        }],"validation failure")
    }

    //!category Verification
     if(typeof category !== "string" || !category.trim()){
        throw new AppError(400,[{
            field: "category",
            message: "Category is mandatory"
        }],"validation failure")
    }

    //!date Verification
    if(typeof date !== "string" || !date.trim() || isNaN(new Date(date).getTime())){
        throw new AppError(400,[{
            field: "date",
            message: "Date is mandatory"
        }],"validation failure")
    }


    //!location Verification
     if(typeof location !== "string" || !location.trim()){
        throw new AppError(400,[{
            field: "location",
            message: "Location is required"
        }],"validation failure")
    }

    //!total_seats validation
    if(typeof total_seats !== "number" || !Number.isInteger(total_seats) || total_seats <=0){
        throw new AppError(400,[{
            field: "total_seats",
            message: "The seat count must be a positive integer"
        }],"validation failure")
    }

    //!price validation
    if(typeof price !== "number" || !Number.isFinite(price) || price <= 0){
         throw new AppError(400,[{
            field: "price",
            message: "The price must be a valid Positive Number"
        }],"validation failure")
        
    }

    const available_seats = total_seats;

    const result = await eventRepository.createEventIntoDB({
        ...payload,
        available_seats,
        organizer_id
    })

    return result;
};

//! Get All Events Service START
const getAllEventsFromService = async(search?: string) =>{

    const events = await eventRepository.getAllEventsFromDB(search);

    return events;

}
//! Get All Events Service START

//? Get Single Event Service START
const getSingleEventFromService = async(id: number) =>{

    const event = await eventRepository.getSingleEventFromDB(id);

    if(!event){
        throw new AppError(404, [
            {
            field: "id",
            message: "No event found with the provided ID."
        }
    ],"Event not found")
    };

    return event;
    

}
//? Get Single Event Service END


export const eventService = {
    createEventService,
    getAllEventsFromService,
    getSingleEventFromService
}