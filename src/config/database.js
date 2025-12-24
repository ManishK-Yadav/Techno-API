import mongoose from "mongoose"
import config from "./config.js"

const connectDB= async ()=>{
    try{
        const status=await mongoose.connect(config.mongodbUrl);
        console.log(`MongoDB Connected: ${status.connection.host}`,);
    }catch(error){
        console.log(error);
    }
}

export default connectDB;