import express from "express";
import { postBook } from "../controller/sellerHandleProduct.js";
import verifyToken from "../middleware/verifyToken.js";
import * as FileMiddleWare from '../middleware/uploadFile.js'


const sellerRoutes = express.Router();

sellerRoutes.post('/post',verifyToken,FileMiddleWare.upload.single('file'),postBook);

export default sellerRoutes