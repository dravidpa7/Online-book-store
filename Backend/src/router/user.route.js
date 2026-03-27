import express from "express";
import { userSignUp, userLogin, userLogout, getCurrentUserProfile } from "../controller/userAuthController.js";
// import { getProductDetails } from "../controller/getProducts.js";
import { cartItems, getCartItems, removeCartItems,getCartItem } from "../controller/handleCart.js";
import {  order, orderStatus,cancelOrder } from "../controller/handleOrder.js";
import { getdata } from "../controller/fetchAll.js";
import verifyToken from "../middleware/verifyToken.js";
import { getSpecificProduct } from "../controller/getProducts.js";

const userRoutes = express.Router();

userRoutes.post('/signup',userSignUp);
userRoutes.post('/login',userLogin);
userRoutes.post('/logout',userLogout);
userRoutes.get('/data',getdata)
userRoutes.get('/profileinfo',verifyToken,getCurrentUserProfile)

// userRoutes.get('/products',getProductDetails);
userRoutes.get('/cart',verifyToken,getCartItems)
userRoutes.post('/cart',verifyToken,cartItems);
userRoutes.get('/cart/:id',verifyToken,getCartItem);
userRoutes.delete('/cart/:id',verifyToken,removeCartItems);
userRoutes.post('/order',verifyToken,order);
userRoutes.patch('/order/:id', verifyToken, cancelOrder)
userRoutes.get('/orderstatus',verifyToken,orderStatus)
userRoutes.get('/:id',verifyToken,getSpecificProduct);


export default userRoutes