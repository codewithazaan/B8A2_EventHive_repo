import app from "./app";
import { userTableDB } from "./config/db";
import { config } from "./config/env";

const main = async() =>{
    //!Database Function Call
    await userTableDB();
    app.listen(config.port, ()=>{
        console.log(`Server Is Running On PORT ${config.port}`)
    })

}
main()