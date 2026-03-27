import express from "express";
import { postBook,getOwnBook, deleteSpecificProduct } from "../controller/sellerHandleProduct.js";
import verifyToken from "../middleware/verifyToken.js";
import * as FileMiddleWare from '../middleware/uploadFile.js'


const sellerRoutes = express.Router();

sellerRoutes.post('/post',verifyToken,FileMiddleWare.upload.single('file'),postBook);
sellerRoutes.get('/products',verifyToken,getOwnBook);
sellerRoutes.delete('/product/:id',verifyToken,deleteSpecificProduct)

export default sellerRoutes