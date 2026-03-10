import express from "express";
import { userSignUp, userLogin } from "../controller/userAuthController.js";

const userRoutes = express.Router();

userRoutes.post('/signup',userSignUp);
userRoutes.post('/login',userLogin);


export default userRoutes