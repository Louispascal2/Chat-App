import express from "express";
import mongoose from "mongoose"
import dotenv from "dotenv";
import authRoutes from "./route/auth_routes.js"
import cookieParser from "cookie-parser"
import messageRoutes from "./route/message_route.js"
import cors from "cors"
import {createServer} from "http"
import {Server} from "socket.io"

dotenv.config();

mongoose.connect(process.env.MONGODB_URI)
.then(()=>{
    console.log("connected to mongoDB")
})
.catch((err)=>{
    console.log("error connecting to mongoDB", err)
})

const app = express()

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

// Create HTTP server and attach Socket.IO
const httpServer = createServer(app);
const io = new Server(httpServer, {
   cors: {
     origin: allowedOrigins,
    credentials: true
   }
});

const port = process.env.PORT || 4000;


httpServer.listen(port,()=>{
    console.log(`server running on http://localhost:${port}`)
})


export {app, io};