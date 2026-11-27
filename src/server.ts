import app from "./app";
import { config } from "./config";

const main = async() =>{

    app.listen(config.port, ()=>{
        console.log(`Server Is Running On PORT ${config.port}`)
    })

}
main()