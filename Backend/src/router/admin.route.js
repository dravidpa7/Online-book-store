import express from "express";
import { postBook,getProducts,getSpecificProduct,modifyProduct,deleteSpecificProduct} from "../controller/sellerHandleProduct.js";
import * as FileMiddleWare from '../middleware/uploadFile.js'
import { createNewuser, deleteUser, updateUser ,getAllUsers} from "../controller/adminUserContorller.js";
import verifyToken from "../middleware/verifyToken.js";
import { getOrderDetails ,deleteOrder, updateOrder} from "../controller/adminOrderController.js";

const adminRoutes = express.Router();

adminRoutes.post('/addUser',verifyToken,createNewuser)
adminRoutes.delete('/deleteuser/:id',verifyToken,deleteUser);
adminRoutes.patch('/edituser',verifyToken,updateUser)
adminRoutes.get('/users',verifyToken,getAllUsers)

adminRoutes.post('/post',verifyToken,FileMiddleWare.upload.single('file'),postBook);
adminRoutes.get('/products',verifyToken,getProducts)
adminRoutes.post('/products',verifyToken,modifyProduct)
adminRoutes.get('/products/:id',verifyToken,getSpecificProduct)
adminRoutes.delete('/products/:id',verifyToken,deleteSpecificProduct)

adminRoutes.get('/order',verifyToken,getOrderDetails)
adminRoutes.patch('/order',verifyToken,updateOrder)
adminRoutes.delete('/order/:id',verifyToken,deleteOrder)
export default adminRoutes