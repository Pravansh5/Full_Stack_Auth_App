import {RegisterUser,Login,Logout} from "../controller/auth.controller.js";
import express from 'express';
import { validateUser } from "../middleware/auth.js";

export const router=express.Router();

router.post("/signup",RegisterUser)
router.post("/login",Login)
router.post("/logout",validateUser,Logout);

