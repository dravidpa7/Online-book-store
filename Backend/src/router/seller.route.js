import express from "express";
import verifyToken from "../middleware/verifyToken.js";
import { postBook } from "../controller/sellerHandleProduct.js";
import * as FileMiddleWare from '../middleware/uploadFile.js'


const sellerRoutes = express.Router();

sellerRoutes.post('/addbook',verifyToken,FileMiddleWare.upload.single('file'), postBook);

export default sellerRoutes