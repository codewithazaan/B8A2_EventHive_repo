import { AppError } from "../../middleware/error.middleware";
import { eventRepository } from "../event/event.repository";
import type { EventTicketType } from "./booking.interface";
import { bookingRepository } from './booking.repository';

const bookingEventTicketsService = async(payload: EventTicketType, attendeeId: number) =>{

    //!Destructuring All The Needed Value FROM payload
    const{event_id, tickets_booked} = payload;

    const ticketsBooked = Number(tickets_booked);

    if(!Number.isInteger(ticketsBooked) ||
        ticketsBooked <= 0
){
          throw new AppError(400,[{
            field: "tickets_booked",
            message: "Invalid ticket count. Only positive whole numbers are allowed."
        }],"validation failure")
}



    //*Get Old Event Data From DB By single Specified Event Id
    const oldEventData = await eventRepository.getSingleEventFromDB(event_id);

    //*Match Event Exist Or Not In DB
    if(!oldEventData){

            throw new AppError(404,[{
            field: "event id",
            message: "Unable to find an event with the provided ID."
        }],"event not found")
    }

   
    //*Check OrganizerId Owner Is Valid Or Not
    if(attendeeId === oldEventData.organizer_id){

          throw new AppError(403,[{
            field: "organizer_id",
            message: "unauthorized access"
        }],"organizers cannot book their own events")

    }

  

    if(new Date(oldEventData.date) < new Date()){
             throw new AppError( 400,[{
            field: "date",
            message: "Cannot book tickets for an event that has already ended."
        }],"validation failure")

    }

 

    if(!(oldEventData.available_seats >= ticketsBooked)){

            throw new AppError( 400,[{
            field: "tickets_booked",
            message: "Sold Out / Insufficient seats"
        }],"validation failure")

    }

  
    const total_price  = oldEventData.price * ticketsBooked;


    

    //*Decrement available_seats on the event and insert the booking record with status confirmed.
      const availableSeats = oldEventData.available_seats - ticketsBooked;
      

    
    //* Send Data From Service To Repository
    const result = await bookingRepository.bookingEventTicketsInDB(payload, attendeeId, total_price, availableSeats);

    return result;

}


//!Get User Bookings Tickets Service START
const getBookingEventTicketsService = async(attendeeId: number) =>{
    const result = await bookingRepository.getBookingEventTicketsFromDB(attendeeId);

    return result;
}
//!Get User Bookings Tickets Service END


//!Cancel Booking Event Tickets Service by specific attendeeID START
const cancelBookingEventTicketsService = async(bookingId: number, attendeeId: number) =>{

    //*get single booking ticket by booking.id
    const singleBookingTicket = await bookingRepository.getSingleBookingTicketFromDB(bookingId);

    //*Booking Ticket Exist Or Not In DB
    if(!singleBookingTicket){

            throw new AppError(404,[{
            field: "booking id",
            message: "Unable to find an booking ticket with the provided ID."
        }],"booking not found")
    }

    //*Check Booking Ticket Ownership Valid Or Not
    if(Number(singleBookingTicket.attendee_id) !== Number(attendeeId)){

              throw new AppError(403,[{
            field: "attendee_id",
            message: "unauthorized access"
        }],"booking belongs to another user")

    }

    //*Check Status was cancelled Or Not(Try to Double Cancelled in One ticket)
    if(singleBookingTicket.status === "cancelled"){

              throw new AppError(409,[{
            field: "status",
            message: "the booking status is already cancelled"
        }],"already cancelled")

    }

    //*Try To Cancelled Ticket for passed Events error handle
    if(new Date(singleBookingTicket.date) <= new Date()){

            throw new AppError(400,[{
            field: "date",
            message: "Cannot cancel tickets for an event that has already ended."
        }],"event already passed")

    }

   
    const result = await bookingRepository.CancelBookingEventTicketsFromDB(bookingId, singleBookingTicket.tickets_booked, singleBookingTicket.event_id);

    return result;
}
//!Cancel Booking Event Tickets Service by specific attendeeID END


export const bookingService = {
    bookingEventTicketsService,
    getBookingEventTicketsService,
    cancelBookingEventTicketsService
}