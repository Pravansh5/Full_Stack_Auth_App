import express from 'express';
import cors from'cors';
import { connectToDb } from './config/db.js';
import {router} from "./routes/auth.js";
const PORT=3000;
const app=express();
app.use(cors({origin:'http://localhost/5371'}))
connectToDb();
app.use(express.json());
app.use("/auth",router);
app.listen(PORT,()=>{
  console.log("app is listening on http://localhost:3000")
})