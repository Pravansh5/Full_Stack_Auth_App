import mongoose from 'mongoose';
const userSchema=mongoose.Schema({
  email:{type:String,required:true,unique:true},
  password:{type:String,required:true},
  name:{type:String,required:true},
  role:{type:String,enum:['user','admin'],required:true},
  createdAt:{type:Date,default:Date.now()}
});

export const User=mongoose.model('User',userSchema);

