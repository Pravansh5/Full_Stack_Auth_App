import {User} from "../models/User.js"
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import { isValidEmail, isValidPass } from "../utils/velidator.js";
export const RegisterUser=async(req,res)=>{
    const {email,password,name,role}=req.body;
    const user=await User.findOne({email});
    if(user){
        res.status(400).json({msg:"User already Exist!!"});

    }
    if(!email ||!password ||! name||!role){
        res.status(400).json({msg:"Fields are required"});
    }
    if(!isValidEmail(email)){
        res.status(400).json({msg:"enter corect email"});

    }
    if(!isValidPass(password)){
        res.status(400).json({msg:"password should contain atleast 8 characters. Atleast one Integer, one Capital latter,& one Special character"});
    }
    const hashedPassword= await bcrypt.hash(password,10);
    try{
        const user=await User.create({email,name,role,password:hashedPassword});
        const jwtToken=jwt.sign({_id:user._id},"secretKey",{expiresIn:"1h"});
        
        const userResponse=user.toObject();
        delete userResponse.password;
        
        res.status(201).json({msg:"hased password!",userResponse,jwtToken});
    }catch(error){
        console.log(error)
        res.status(500).json({msg:"something went wrong!",error});
    }
}

export const Login=async(req,res)=>{
    const {email,password}=req.body;

    console.log(email,password)
    const user=await User.findOne({email});
    if(!user){
        res.status(401).json({msg:"User Not registered!"});
        return 
    }
    const isPasswordMatched=await bcrypt.compare(password,user.password);
    if(!isPasswordMatched){
        res.status(401).json({msg:"password does not matched"})
    }
    const userResponse=user.toObject();
    delete userResponse.password;
    const jwtToken = jwt.sign({_id:user._id},"secretKey",{expiresIn:"1m"})
        console.log(jwt)
    
    res.status(200).json({msg:"logged in !!",userResponse,jwtToken})
}

export const Logout=(req,res)=>{
    // logout();
    res.status(200).json({msg:"logged out !!"})

}

export const checkToken=(req,res)=>{

}