import mongoose from "mongoose";

const orderSchema = new mongoose.Schema({
    userId:String,
    items:Array,
    totalAmount:Number,
    paymentStatus:String
},{timestamps:true});

export default mongoose.model("Order",orderSchema);
