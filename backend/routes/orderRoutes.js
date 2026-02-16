import express from "express";
import Order from "../models/Order.js";

const router = express.Router();


// ===============================
// 📌 PLACE ORDER
// ===============================
router.post("/place", async(req,res)=>{
  try{
    const newOrder = new Order({
      userId: req.body.userId,
      items: req.body.items,
      totalAmount: req.body.totalAmount,
      paymentStatus: req.body.paymentStatus,
      name: req.body.name,
      phone: req.body.phone,
      address: req.body.address,
      orderStatus: "Pending",   // 👈 future use (admin delivery status)
      createdAt: new Date()
    });

    await newOrder.save();

    res.json({success:true, message:"Order Placed Successfully"});

  }catch(err){
    res.status(500).json({success:false, message:"Order Failed"});
  }
});


// ===============================
// 📌 GET ALL ORDERS (ADMIN)
// ===============================
router.get("/all", async(req,res)=>{
  try{
    const orders = await Order.find().sort({createdAt:-1}); // 👈 latest first
    res.json(orders);
  }catch(err){
    res.status(500).json({message:"Error fetching orders"});
  }
});


// ===============================
// 📌 UPDATE ORDER STATUS (Future)
// ===============================
router.put("/update-status/:id", async(req,res)=>{
  try{
    await Order.findByIdAndUpdate(req.params.id,{
      orderStatus: req.body.status
    });

    res.json({message:"Order Status Updated"});

  }catch(err){
    res.status(500).json({message:"Update Failed"});
  }
});


export default router;
