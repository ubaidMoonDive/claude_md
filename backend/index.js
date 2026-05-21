import {express} from "express";
import { Mongoose } from "mongoose";
import cookieParser from "cookie-parser";
import cors from "cors";
import dotenv from "dotenv";
import dbConnect from "./utils/dbConnect.js";


dotenv.config();
const app=express();
app.use(cors({
    origin:"http://localhost:3000",
    methods:['GET','POST'],
    credentials:true
}));
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(cookieParser());
await dbConnect();
const PORT=8080;

app.listen(PORT,()=>{
    console.log(`Server is listening on port ${PORT}`);
})
