import express from "express";
import { postBook,getOwnBook, deleteSpecificProduct,updateStock } from "../controller/sellerHandleProduct.js";
import verifyToken from "../middleware/verifyToken.js";
import * as FileMiddleWare from '../middleware/uploadFile.js'
import { checkUserSeller } from "../middleware/userRole.js";


const sellerRoutes = express.Router();

sellerRoutes.post('/post',verifyToken,checkUserSeller,FileMiddleWare.upload.single('file'),postBook);
sellerRoutes.get('/products',verifyToken,checkUserSeller,getOwnBook);
sellerRoutes.delete('/product/:id',verifyToken,checkUserSeller,deleteSpecificProduct);
sellerRoutes.post('/update',verifyToken,checkUserSeller,updateStock)

export default sellerRoutes