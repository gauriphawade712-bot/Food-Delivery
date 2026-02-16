import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import authRoutes from "./routes/authRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/auth",authRoutes);
app.use("/api/order",orderRoutes);

// MongoDB Connect
mongoose.connect("mongodb://127.0.0.1:27017/foodDeliveryDB")
.then(()=> console.log("MongoDB Connected"))
.catch(err => console.log(err));

app.get("/", (req,res)=>{
  res.send("API Working");
});

app.listen(5000, ()=>{
  console.log("Server running on port 5000");
});
