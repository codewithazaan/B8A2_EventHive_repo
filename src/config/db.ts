import { Pool } from "pg";
import { config } from "./env";


export const pool = new Pool({
    connectionString: config.connection_string
})

// console.log("pool", pool)

export const userTableDB = async() =>{
    try {

        //! 1st users table Created in DataBase START
        await pool.query(`
            CREATE TABLE IF NOT EXISTS users(
                id SERIAL PRIMARY KEY,
                name VARCHAR(255) NOT NULL,
                email VARCHAR(255) UNIQUE NOT NULL,
                password VARCHAR(255) NOT NULL,
                role VARCHAR(20) NOT NULL DEFAULT 'attendee' 
                CHECK (role IN ('attendee', 'organizer')),
                created_at TIMESTAMP DEFAULT NOW(),
                updated_at TIMESTAMP DEFAULT NOW()
            );
            `);
        //! 1st users table Created in DataBase END

        //! 2nd events table Created in DataBase START
        await pool.query(`
             CREATE TABLE IF NOT EXISTS events(
                id SERIAL PRIMARY KEY,
                title VARCHAR(255) NOT NULL,
                description VARCHAR(255) NOT NULL,
                category VARCHAR(255) NOT NULL,
                date TIMESTAMP NOT NULL,
                location VARCHAR(255) NOT NULL,
                total_seats INT NOT NULL CHECK(total_seats > 0),
                available_seats INT NOT NULL CHECK( available_seats >= 0 AND  available_seats <= total_seats),
                price NUMERIC(10, 2) NOT NULL CHECK (price >= 0),
                organizer_id INT UNIQUE NOT NULL REFERENCES users(id) ON DELETE CASCADE,
                created_at TIMESTAMP DEFAULT NOW(),
                updated_at TIMESTAMP DEFAULT NOW()
             );
            `);
             //! 2nd events table Created in DataBase END

            //! 3rd bookings table Created in DataBase START
            await pool.query(`
                 CREATE TABLE IF NOT EXISTS bookings(
                    id SERIAL PRIMARY KEY,
                    event_id INT NOT NULL REFERENCES events(id) ON DELETE CASCADE,
                    attendee_id INT NOT NULL REFERENCES users(id),
                    tickets_booked INT NOT NULL CHECK (tickets_booked > 0),
                    total_price NUMERIC(10, 2) NOT NULL,
                    status VARCHAR(20) NOT NULL DEFAULT 'confirmed'
                    CHECK (status IN ('confirmed', 'cancelled')),
                    created_at TIMESTAMP DEFAULT NOW(),
                    updated_at TIMESTAMP DEFAULT NOW()
                 );
                `);
            //! 3rd bookings table Created in DataBase END

        console.log("DataBase Table1+Table2+Table3 (users+events+bookings) Created Successfully!")
    } catch (error) {
        console.log("Failed To Create Table In Database", error)
        throw error;
    }
}