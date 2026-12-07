import { pool } from "../../config/db";
import type { EventTicketType } from "./booking.interface";

//! Booking Ticket Repository START
const bookingEventTicketsInDB = async(payload: EventTicketType, attendeeId: number, total_price: number, availableSeats: number) =>{

    //!Destructuring All The Needed Value FROM payload
    const{event_id, tickets_booked} = payload;

    //?After Booking Event Tickets Decrease Available Seats In Events Table
    await pool.query(`
            UPDATE events 
            SET available_seats = $1
            WHERE id = $2
        `,[availableSeats, event_id]);

    const result = await pool.query(`
        INSERT INTO bookings(event_id, attendee_id, tickets_booked, total_price) VALUES($1, $2, $3, $4) RETURNING *
        `,[event_id, attendeeId, tickets_booked, total_price]);

        return result.rows[0];

}
//! Booking Ticket Repository END



//!Get User Bookings Tickets Repository START
const getBookingEventTicketsFromDB = async(attendeeId: number) =>{

    const result = await pool.query(`
            SELECT
            bookings.id,
            json_build_object(
            'id', events.id,
            'title', events.title,
            'date', events.date,
            'location', events.location
            ) AS event,
            bookings.tickets_booked,
            bookings.total_price,
            bookings.status,
            bookings.created_at
            FROM bookings
            JOIN events
            ON bookings.event_id = events.id
            WHERE bookings.attendee_id = $1
            ORDER BY bookings.created_at DESC
        `,[attendeeId]);

        return result.rows;

}
//!Get User Bookings Tickets Repository END

//!Get Single Booking Ticket By Booking ID START
const getSingleBookingTicketFromDB = async(bookingId: number) =>{

    const result = await pool.query(`
            SELECT
            bookings.id,
            bookings.event_id,
            bookings.attendee_id,
            bookings.tickets_booked,
            bookings.status,
            events.date
            FROM bookings
            JOIN events
            ON bookings.event_id = events.id
            WHERE bookings.id = $1
        `,[bookingId]);

        return result.rows[0];

}
//!Get Single Booking Ticket By Booking ID END



//!Cancel Booking Event Tickets Repository by specific attendeeID START
const CancelBookingEventTicketsFromDB = async(bookingId: number, tickets_booked: number,event_id: number) =>{

    await pool.query(`
        UPDATE events 
        SET available_seats = available_seats + $1
        WHERE id = $2
        `,[tickets_booked, event_id]);

    const result = await pool.query(`
        UPDATE bookings
        SET status = 'cancelled'
        WHERE id = $1
        RETURNING *
        `,[bookingId]);

        return result.rows[0];
}
//!Cancel Booking Event Tickets Repository by specific attendeeID END



export const bookingRepository = {
     bookingEventTicketsInDB,
     getBookingEventTicketsFromDB,
     CancelBookingEventTicketsFromDB,
     getSingleBookingTicketFromDB
    

}