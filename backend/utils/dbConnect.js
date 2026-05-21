import mongoose from "mongoose";

const dbConnect=async()=>{
    try{
        await mongoose.connect(process.env.MONGO_URI,{
            useNewUrlParser:true,
            useUnifiedTopology:true
        })
        console.log("Connected to database successfully");
    }catch(err){
        console.log("Error while connecting to database",err);
    }
}