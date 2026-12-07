import { pool } from "../../config/db";
import { AppError } from "../../middleware/error.middleware";
import type { CreateEventType, EventInsertType } from "./event.interface";

//! Create Event START
const createEventIntoDB = async(payload : EventInsertType) =>{

const{title, description, category, date, location, total_seats, available_seats, price, organizer_id} = payload;

const result = await pool.query(`
        INSERT INTO events(title, description, category, date, location, total_seats, available_seats, price, organizer_id) VALUES($1, $2, $3, $4, $5, $6, $7, $8, $9) RETURNING *
    `,[title, description, category, date, location, total_seats, available_seats, price, organizer_id]);

    return result.rows[0];
};
//! Create Event END


//! Get All Events From Database START
const getAllEventsFromDB = async(search?: string) =>{
    if(search){
        const result = await pool.query(`
            SELECT * FROM events
            WHERE title ILIKE $1
            OR description ILIKE $1
            ORDER BY created_at DESC
            `,[`%${search}%`]);

            return result.rows;
    }

    const result = await pool.query(`
        SELECT * FROM events
        ORDER BY created_at DESC
        `);

        return result.rows;
};
//! Get All Events From Database END


//? Get Single Event From Database START
const getSingleEventFromDB = async(id: number) =>{
    
    const result = await pool.query(`
         SELECT
            events.id,
            events.title,
            events.description,
            events.category,
            events.date,
            events.location,
            events.total_seats,
            events.available_seats,
            events.price,
            events.organizer_id,
            json_build_object(
                'id', users.id,
                'name', users.name,
                'email', users.email
            ) AS organizer,
            events.created_at,
            events.updated_at
        FROM events
        JOIN users
        ON events.organizer_id = users.id
        WHERE events.id = $1
        `,
        [id]);
        
        return result.rows[0]
};
//? Get Single Event From Database END


//! get SUM All The booked_tickets With Confirmed Status to count START
const getSumConfirmedStatusTicketsFromDB = async(eventId: number) =>{

    const result = await pool.query(`
            SELECT COALESCE(SUM(tickets_booked), 0) AS sold
            FROM bookings
            WHERE event_id = $1
            AND status = 'confirmed'
        `,[eventId]);

        return Number(result.rows[0].sold);
}
//! get SUM All The booked_tickets With Confirmed Status to count END


//! Update Event Into Database START
const updateEventInDB = async(payload: CreateEventType, organizerId: number, eventId: number, availableSeats: number | undefined) =>{

    const{title, description, category, date, location, total_seats, price} = payload;

    const result = await pool.query(`
            UPDATE events
            SET
            title = COALESCE($1, title),
            description = COALESCE($2, description),
            category = COALESCE($3, category),
            date = COALESCE($4, date),
            location = COALESCE($5, location),
            total_seats = COALESCE($6, total_seats),
            available_seats = COALESCE($7, available_seats),
            price = COALESCE($8, price),
            organizer_id = $9
            WHERE id=$10 RETURNING *
        `,[title ?? null, description ?? null, category ?? null, date ?? null, location ?? null, total_seats ?? null, availableSeats, price ?? null, organizerId, eventId]);

        return result.rows[0];
}
//! Update Event Into Database END

//! Check Booking Ticket Status is Confirmed Or Not In DB START
const checkConfirmStatusFromDB = async(eventId : number) =>{

    const result = await pool.query(`
            SELECT id 
            FROM bookings
            WHERE event_id = $1
            AND status = 'confirmed'
            LIMIT 1
        `,[eventId]);

        return result.rows[0];

}
//! Check Booking Ticket Status is Confirmed Or Not In DB END


//!Delete Event Repository START
const deleteEventFromDB = async(eventId : number) =>{

    const result = await pool.query(`
            DELETE FROM events WHERE id=$1
        `,[eventId]);

        return result;


}
//!Delete Event Repository END

export const eventRepository = {
    createEventIntoDB,
    getAllEventsFromDB,
    getSingleEventFromDB,
    updateEventInDB,
    deleteEventFromDB,
    checkConfirmStatusFromDB,
    getSumConfirmedStatusTicketsFromDB
}