import express from "express";
import { userSignUp, userLogin, userLogout, getCurrentUserProfile } from "../controller/userAuthController.js";
import { cartItems, getCartItems, removeCartItems,getCartItem } from "../controller/handleCart.js";
import {  order, orderStatus,cancelOrder } from "../controller/handleOrder.js";
import { getdata,search } from "../controller/fetchAll.js";
import verifyToken from "../middleware/verifyToken.js";
import { getSpecificProduct } from "../controller/getProducts.js";
import {checkUserBuyer} from "../middleware/userRole.js";

const userRoutes = express.Router();

userRoutes.post('/signup',userSignUp);
userRoutes.post('/login',userLogin);
userRoutes.get('/data',getdata);
userRoutes.get('/search',search)

userRoutes.post('/logout',verifyToken,userLogout);

userRoutes.get('/profileinfo',verifyToken,getCurrentUserProfile)
userRoutes.get('/cart',verifyToken,checkUserBuyer,getCartItems)
userRoutes.post('/cart',verifyToken,checkUserBuyer,cartItems);
userRoutes.get('/cart/:id',verifyToken,checkUserBuyer,getCartItem);
userRoutes.delete('/cart/:id',verifyToken,checkUserBuyer,removeCartItems);
userRoutes.post('/order',verifyToken,checkUserBuyer,order);
userRoutes.patch('/order/:id', verifyToken,checkUserBuyer, cancelOrder)
userRoutes.get('/orderstatus',verifyToken,checkUserBuyer,orderStatus)
userRoutes.get('/:id',verifyToken,checkUserBuyer,getSpecificProduct);


export default userRoutes