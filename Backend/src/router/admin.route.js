import express from "express";
import { postBook,getProducts,getSpecificProduct,modifyProduct,deleteSpecificProduct} from "../controller/sellerHandleProduct.js";
import * as FileMiddleWare from '../middleware/uploadFile.js'
import { createNewuser, deleteUser, updateUser ,getAllUsers} from "../controller/adminUserContorller.js";
import verifyToken from "../middleware/verifyToken.js";
import { getOrderDetails ,deleteOrder, updateOrder} from "../controller/adminOrderController.js";
import { checkUserAdmin } from "../middleware/userRole.js";
import { dashBoardData } from "../controller/adminDashBoard.js";

const adminRoutes = express.Router();

adminRoutes.post('/addUser',verifyToken,checkUserAdmin,createNewuser)
adminRoutes.delete('/deleteuser/:id',verifyToken,checkUserAdmin,deleteUser);
adminRoutes.patch('/edituser',verifyToken,checkUserAdmin,updateUser)
adminRoutes.get('/users',verifyToken,checkUserAdmin,getAllUsers)

adminRoutes.get('/dashboard',verifyToken,checkUserAdmin,dashBoardData)
adminRoutes.post('/post',verifyToken,checkUserAdmin,FileMiddleWare.upload.single('file'),postBook);
adminRoutes.get('/products',verifyToken,checkUserAdmin,getProducts)
adminRoutes.post('/products',verifyToken,checkUserAdmin,modifyProduct)
adminRoutes.get('/products/:id',verifyToken,checkUserAdmin,getSpecificProduct)
adminRoutes.delete('/products/:id',verifyToken,checkUserAdmin,deleteSpecificProduct)

adminRoutes.get('/order',verifyToken,checkUserAdmin,getOrderDetails)
adminRoutes.patch('/order',verifyToken,checkUserAdmin,updateOrder)
adminRoutes.delete('/order/:id',verifyToken,checkUserAdmin,deleteOrder)
export default adminRoutes