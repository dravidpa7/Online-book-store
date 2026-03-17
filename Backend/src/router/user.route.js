import express from "express";
import { userSignUp, userLogin, userLogout } from "../controller/userAuthController.js";
import { getProductDetails } from "../controller/getProducts.js";
import { cartItems, createCart } from "../controller/handleCart.js";
import { orderCreation, orderStatus } from "../controller/handleOrder.js";
import { getdata } from "../controller/fetchAll.js";

const userRoutes = express.Router();

userRoutes.post('/signup',userSignUp);
userRoutes.post('/login',userLogin);
userRoutes.post('/logout',userLogout);

userRoutes.get('/products',getProductDetails);

userRoutes.post('/cart',createCart);
userRoutes.post('/cartitems',cartItems);
userRoutes.post('/ordercreate', orderCreation);
userRoutes.post('/order',orderStatus);

userRoutes.get('/data',getdata)

export default userRoutes