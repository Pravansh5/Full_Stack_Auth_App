import mongoose from 'mongoose';

export const connectToDb=async ()=>{
    try{
        await mongoose.connect("mongodb://127.0.0.1:27017/full_stack_auth");
        console.log("DB connected")
    }catch(err){
        console.log(err);
    }
    
}
