import express from "express";
import { uploadFile } from "../controller/adminProductController.js";
import * as FileMiddleWare from '../middleware/uploadFile.js'

const adminRoutes = express.Router();

adminRoutes.post('/post',FileMiddleWare.upload.single('file'),uploadFile);

export default adminRoutes