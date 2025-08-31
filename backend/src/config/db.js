import mongoose from "mongoose"
export const connectDB=async()=>{
    try{
        await mongoose.connect(process.env.MONGO_URI);
        console.log("MONGODB CONNECTED SUCCESFULLY");
    }catch(error){
        console.error("Error Connecting to database", error);
        process.exit(1) //exit with failure
    }
}