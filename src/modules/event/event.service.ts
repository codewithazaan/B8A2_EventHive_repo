import { AppError } from "../../middleware/error.middleware";
import type {  CreateEventType } from "./event.interface";
import { eventRepository } from './event.repository';



//!Create EVENT START
const createEventService = async(payload : CreateEventType, organizer_id: number) =>{

    //!Destructuring All The Needed Value FROM payload
    const{title, description, category, date, location, total_seats,price} = payload;


        //* 1. Applied trim() For All The Fields before keeping data in DB 
    for (const key of ["title", "description", "category", "location"] as const) {
        if (typeof payload[key] === "string") {
            payload[key] = payload[key].trim();
        }
    }

    //! title Verification
    if(typeof title !== "string" ||  
        !/^(?=(?:.*[a-zA-Z]){3})[a-zA-Z0-9\s.,!?'-]+$/.test(title) || 
        title.trim() === ""||
        title.length < 3 || title.length >100){
        throw new AppError(400,[{
            field: "title",
            message: "Title is mandatory"
        }],"validation failure")
    }

    //!description Verification
       if(typeof description !== "string" ||
            !/^(?=(?:.*[a-zA-Z]){10})[a-zA-Z0-9\s.,!?'-]+$/.test(description) || 
             description.trim() === "" || 
             description.length < 10 || description.length >1000){
        throw new AppError(400,[{
            field: "description",
            message: "Description is mandatory"
        }],"validation failure")
    }

    //!category Verification
    if(typeof category !== "string" || 
        !/^(?=(?:.*[a-zA-Z]){3})[a-zA-Z0-9\s.,!?'-]+$/.test(category) ||
        category.trim() === "" || 
        category.length < 3 || category.length >100){
        throw new AppError(400,[{
            field: "category",
            message: "Category is mandatory"
        }],"validation failure")
    }

    //!date Verification
     if(typeof date !== "string" || 
           isNaN(new Date(date).getTime()) ||
           date.trim()=== ""){
        throw new AppError(400,[{
            field: "date",
            message: "Date is mandatory"
        }],"validation failure")
    }


    //!location Verification
    if(typeof location !== "string" 
            || location.trim() === ""
            ||!/^(?=(?:.*[a-zA-Z]){3})[a-zA-Z0-9\s.,!?'-]+$/.test(location)
            || location.length < 3 || location.length > 255){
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
//!Create EVENT END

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
    ],"event not found")
    };

    return event;
    

}
//? Get Single Event Service END

//!Update Event Service START
const updateEventService = async(payload: CreateEventType, organizerId: number, eventId: number) =>{

    const {title, description, category, date, location, total_seats, price} = payload;

    //* 1. Applied trim() For All The Fields before keeping data in DB 
    for (const key of ["title", "description", "category", "location"] as const) {
        if (typeof payload[key] === "string") {
            payload[key] = payload[key].trim();
        }
    }

    //*Get Old Event Data From DB By single Specified Event Id
    const OldEventData = await eventRepository.getSingleEventFromDB(eventId);

    //*Match Event Exist Or Not In DB
    if(!OldEventData){

        throw new AppError(404,[{
            field: "event id",
            message: "Unable to find an event with the provided ID."
        }],"event not found")

    }

    //*Check OrganizerId Owner Is Valid Or Not
    if(organizerId !== OldEventData.organizer_id){

          throw new AppError(403,[{
            field: "organizer_id",
            message: "unauthorized access"
        }],"not the owner")

    }

    //* Compare Updated Event Data With Old Event Data Before Updating START
    const isModified = (title !== undefined && title !== OldEventData.title) ||
                    (description !== undefined && description !== OldEventData.description) ||
                    (category !== undefined && category !== OldEventData.category) ||
                    (date !== undefined && new Date(date).getTime() !== new Date(OldEventData.date).getTime()) ||
                    (location !== undefined && location !== OldEventData.location) ||
                    (total_seats !== undefined && total_seats !== OldEventData.total_seats) ||
                    (price !== undefined && Number(price) !== Number(OldEventData.price));


    if(!isModified){

         throw new AppError(400,[{
            field: "event",
            message: "at least one field is required"

        }]," validation failure")
        
    }
     //* Compare Updated Event Data With Old Event Data Before Updating END

   
    //*Event title update validation
    if(title !== undefined){
        if(typeof title !== "string" ||  
        !/^(?=(?:.*[a-zA-Z]){3})[a-zA-Z0-9\s.,!?'-]+$/.test(title) ||
        title.trim() === ""||
        title.length < 3 || title.length >100){

         throw new AppError(400,[{
            field: "title",
            message: "Title is invalid. It must contain at least 3 and no more than 100 characters."
        }],"validation failure")
        }
    }
 
    //*Event description Update validation
     if(description !== undefined){
        if(typeof description !== "string" ||
            !/^(?=(?:.*[a-zA-Z]){10})[a-zA-Z0-9\s.,!?'-]+$/.test(description) ||
             description.trim() === "" || 
             description.length < 10 || description.length >1000){

         throw new AppError(400,[{
            field: "description",
            message: "description is invalid. It must contain at least 10 and no more than 1000 characters."
        }],"validation failure")
        }
    }

    //* Event category update validation
     if(category !== undefined){
        if(typeof category !== "string" || 
          !/^(?=(?:.*[a-zA-Z]){3})[a-zA-Z0-9\s.,!?'-]+$/.test(category) ||
        category.trim() === "" || 
        category.length < 3 || category.length >100){

         throw new AppError(400,[{
            field: "category",
            message: "category is invalid. It must contain at least 3 and no more than 100 characters"
        }],"validation failure")
        }
    }

     //* Event date update validation
    if(date !== undefined){
        if(typeof date !== "string" || 
           isNaN(new Date(date).getTime()) ||
           date.trim()=== ""){

            throw new AppError(400,[{
            field: "date",
            message: "Invalid date"
        }],"validation failure")
        }
    }

    //* Event location update validation
    if(location !== undefined){
         if(typeof location !== "string" 
            || location.trim() === ""
            ||!/^(?=(?:.*[a-zA-Z]){3})[a-zA-Z0-9\s.,!?'-]+$/.test(location)
            || location.length < 3 || location.length > 255){

        throw new AppError(400,[{
            field: "location",
            message: "Invalid location"
        }],"validation failure")
    }
    }

    //* Event total_seats update validation
    if(total_seats !== undefined){
        if(typeof total_seats !== "number" ||
          !Number.isInteger(total_seats) || 
          total_seats <=0){

        throw new AppError(400,[{
            field: "total_seats",
            message: "The seat count must be a positive integer"
        }],"validation failure")
    } 
    }

    //?update price validation
    if(price !== undefined){   
    if(typeof price !== "number" || !Number.isFinite(price) || price<=0){

         throw new AppError(400,[{
            field: "price",
            message: "The price must be a valid Positive Number"
        }],"validation failure")
        
    }
    }

    // const available_seats: number | undefined = total_seats !== undefined ? total_seats : undefined;

    let availableSeats: number | undefined;

    if(total_seats !== undefined){

        const sold = await eventRepository.getSumConfirmedStatusTicketsFromDB(eventId);

        availableSeats = total_seats - sold;

        if(availableSeats < 0){

            throw new AppError(400,[{
            field: "available_seats",
            message: "The seat count must be a positive integer"
        }],"validation failure")

        }
    }



     const result = await eventRepository.updateEventInDB(payload, organizerId, eventId, availableSeats);

     return result;
  
}
//!Update Event Service END

//!Delete Event Service START
const deleteEventService = async(eventId: number, organizerId: number) =>{

    //*Get Old Event Data From DB By single Specified Event Id
    const OldEventData = await eventRepository.getSingleEventFromDB(eventId);


    //*Match Event Exist Or Not In DB
    if(!OldEventData){

        throw new AppError(404,[{
            field: "event id",
            message: "Unable to find an event with the provided ID."
        }],"event not found")
    }

          //*Check OrganizerId Owner Is Valid Or Not
    if(organizerId !== OldEventData.organizer_id){

          throw new AppError(403,[{
            field: "organizer_id",
            message: "unauthorized access"
        }],"not the owner")

    }

    //*Check This Event Has Confirmed Status 
    const confirmedBooking = await eventRepository.checkConfirmStatusFromDB(eventId);

    if(confirmedBooking){

             throw new AppError(400,[{
            field: "booking status",
            message: "Unable to delete this event because it has active confirmed bookings."
        }],"event has confirmed bookings")

    }


    //*send EventID In DB
    const result = await eventRepository.deleteEventFromDB(eventId);

    return result;
}
//!Delete Event Service END


export const eventService = {
    createEventService,
    getAllEventsFromService,
    getSingleEventFromService,
    updateEventService,
    deleteEventService
}


