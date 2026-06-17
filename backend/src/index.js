import express from "express";
import mongoose from "mongoose"
import dotenv from "dotenv";
import authRoutes from "./route/auth_routes.js"
import cookieParser from "cookie-parser"
import messageRoutes from "./route/message_route.js"
import cors from "cors"
import {app, server} from "./lib/socket.js"

dotenv.config();

mongoose.connect(process.env.MONGODB_URI)
.then(()=>{
    console.log("connected to mongoDB")
})
.catch((err)=>{
    console.log("error connecting to mongoDB", err)
})



app.use(express.json())
app.use(cookieParser())

const allowedOrigins = [
    "http://localhost:5173"
]




app.use(cors({
    origin: function(origin, callback){
        if (!origin || allowedOrigins.includes(origin)) {
            callback(null, true)
        } else {
           callback(new Error("Not allowed by CORS")) 
        }
    },

    credentials: true,
    
}))

app.use("/api/auth", authRoutes)
app.use("/api/message", messageRoutes)


const port = process.env.PORT || 4000;


server.listen(port,()=>{
    console.log(`server running on http://localhost:${port}`)
})


