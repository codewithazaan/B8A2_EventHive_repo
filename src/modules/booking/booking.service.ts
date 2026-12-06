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

  

    // Error Cases: 400 validation failure / insufficient seats / event already passed · 401 · 403 organizer booking own event · 404 event not found

      // Find the event by event_id. If not found, return 404 Not Found.

    //*Get Old Event Data From DB By single Specified Event Id
    const oldEventData = await eventRepository.getSingleEventFromDB(event_id);

    //*Match Event Exist Or Not In DB
    if(!oldEventData){

            throw new AppError(404,[{
            field: "event id",
            message: "Unable to find an event with the provided ID."
        }],"event not found")
    }

    // If the event's organizer_id equals req.user.id, return 403 Forbidden (organizers cannot book their own events).

    //*Check OrganizerId Owner Is Valid Or Not
    if(attendeeId === oldEventData.organizer_id){

          throw new AppError(403,[{
            field: "organizer_id",
            message: "unauthorized access"
        }],"organizers cannot book their own events")

    }

    // If the event date has already passed, return 400 Bad Request.

    if(new Date(oldEventData.date) < new Date()){
             throw new AppError( 400,[{
            field: "date",
            message: "Cannot book tickets for an event that has already ended."
        }],"validation failure")

    }

    // Check if available_seats >= tickets_booked. If insufficient, return 400 Bad Request (Sold Out / Insufficient seats)

    if(!(oldEventData.available_seats >= ticketsBooked)){

            throw new AppError( 400,[{
            field: "tickets_booked",
            message: "Sold Out / Insufficient seats"
        }],"validation failure")

    }

    //Calculate total_price = event.price * tickets_booked.

    const total_price  = oldEventData.price * ticketsBooked;


    //Decrement available_seats on the event and insert the booking record with status confirmed.



    console.log("Total Price", total_price)

    
    //* Send Data From Service To Repository
    const result = await bookingRepository.bookingEventTicketsRepository(payload, attendeeId, total_price);

    return result;

}


export const bookingService = {
    bookingEventTicketsService
}