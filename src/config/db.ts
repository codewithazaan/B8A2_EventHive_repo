import { Pool } from "pg";
import { config } from "./env";


export const pool = new Pool({
    connectionString: config.connection_string
})

console.log("pool", pool)

const userTableDB = async() =>{
    try {
        
    } catch (error) {
        
    }
}