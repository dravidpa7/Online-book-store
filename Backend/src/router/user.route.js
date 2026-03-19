import express from "express";
import { userSignUp, userLogin, userLogout } from "../controller/userAuthController.js";
import { getProductDetails } from "../controller/getProducts.js";
import { cartItems, getCartItems, removeCartItems } from "../controller/handleCart.js";
import {  orderStatus } from "../controller/handleOrder.js";
import { getdata } from "../controller/fetchAll.js";
import verifyToken from "../middleware/verifyToken.js";

const userRoutes = express.Router();

userRoutes.post('/signup',userSignUp);
userRoutes.post('/login',userLogin);
userRoutes.post('/logout',userLogout);

userRoutes.get('/products',verifyToken,getProductDetails);
userRoutes.post('/cart',verifyToken,cartItems);
userRoutes.get('/cart',verifyToken,getCartItems)
userRoutes.post('/cart/:id',verifyToken,removeCartItems)
userRoutes.post('/order',verifyToken,orderStatus);

userRoutes.get('/data',getdata)

export default userRoutes