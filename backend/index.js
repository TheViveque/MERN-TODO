import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import cors from "cors";

import todoRoute from "../backend/routes/todo_route.js"
import userRoute from "../backend/routes/user_route.js"
dotenv.config();
const app = express();

import cookieParser from "cookie-parser";

app.use(cookieParser());

// middlewares
app.use(express.json())
app.use(cookieParser());

// To handle request comming from other post number i.e frontend and backend port are different
app.use(cors({
  origin:process.env.FRONTEND_URL,
  credentials:true ,
  methods:["GET", "POST", "PUT", "DELETE"],
  allowedHeaders:["Content-Type","Authorization"] 
})
);


const PORT = process.env.PORT;

// database connection
const DB_URI = process.env.MONGODB_URI;
try {
  await mongoose.connect(DB_URI);
  console.log("Connected");
} catch (error) {
  console.log(Error);
}

// routes

app.use("/todo",todoRoute)
app.use("/user",userRoute)

app.listen(PORT, () => {
  console.log(`Server is running  on port ${PORT}`);
});
