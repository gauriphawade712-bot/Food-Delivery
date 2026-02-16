import express from "express";
import User from "../models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const router = express.Router();

// Register
router.post("/register", async(req,res)=>{
    const {name,email,password} = req.body;
    const hash = await bcrypt.hash(password,10);

    const user = new User({name,email,password:hash});
    await user.save();

    res.json({msg:"User Registered"});
});

// Login
router.post("/login", async(req,res)=>{
    const {email,password} = req.body;

    const user = await User.findOne({email});
    if(!user) return res.json({msg:"User not found"});

    const match = await bcrypt.compare(password,user.password);
    if(!match) return res.json({msg:"Wrong Password"});

    const token = jwt.sign({id:user._id},"secret");

    res.json({token,user});
});

export default router;
