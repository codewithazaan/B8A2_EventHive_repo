import { Pool } from "pg";
import { config } from "./env";


export const pool = new Pool({
    connectionString: config.connection_string
})

// console.log("pool", pool)

export const userTableDB = async() =>{
    try {

        await pool.query(`
            CREATE TABLE IF NOT EXISTS users(
                id SERIAL PRIMARY KEY,
                name VARCHAR(255) NOT NULL,
                email VARCHAR(255) UNIQUE NOT NULL,
                password VARCHAR(255) NOT NULL,
                role VARCHAR(20) NOT NULL DEFAULT 'attendee',
                created_at TIMESTAMP DEFAULT NOW(),
                updated_at TIMESTAMP DEFAULT NOW()
            );
            `);
        
        console.log("DataBase Table1 users Created Successfully!")
    } catch (error) {
        console.log("Failed To Create Table In Database", error)
        throw error;
    }
}