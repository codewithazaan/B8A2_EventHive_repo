import { pool } from "../../config/db";
import type { EventTicketType } from "./booking.interface";

//! Booking Ticket Repository START
const bookingEventTicketsRepository = async(payload: EventTicketType, attendeeId: number, total_price: number) =>{

    //!Destructuring All The Needed Value FROM payload
    const{event_id, tickets_booked} = payload;

    const result = await pool.query(`
        INSERT INTO bookings(event_id, attendee_id, tickets_booked, total_price) VALUES($1, $2, $3, $4) RETURNING *
        `,[event_id, attendeeId, tickets_booked, total_price]);

        return result.rows[0];

}
//! Booking Ticket Repository END

export const bookingRepository = {
    bookingEventTicketsRepository
}