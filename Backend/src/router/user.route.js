import express from "express";
import { userSignUp, userLogin, userLogout } from "../controller/userAuthController.js";
import { getProductDetails } from "../controller/getProducts.js";

const userRoutes = express.Router();

userRoutes.post('/signup',userSignUp);
userRoutes.post('/login',userLogin);
userRoutes.post('/logout',userLogout);

userRoutes.get('/products',getProductDetails);


export default userRoutes