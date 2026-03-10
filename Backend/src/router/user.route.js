import express from "express";
import { userSignUp, userLogin, userLogout } from "../controller/userAuthController.js";

const userRoutes = express.Router();

userRoutes.post('/signup',userSignUp);
userRoutes.post('/login',userLogin);
userRoutes.post('/logout',userLogout);


export default userRoutes