import express from "express";
import { uploadFile } from "../controller/adminProductController.js";
import * as FileMiddleWare from '../middleware/uploadFile.js'
import { createNewuser, deleteUser, updateUser } from "../controller/adminUserContorller.js";
import verifyToken from "../middleware/verifyToken.js";

const adminRoutes = express.Router();

adminRoutes.post('/addUser',createNewuser)
adminRoutes.delete('/deleteuser/:id',deleteUser);
adminRoutes.patch('/edituser',updateUser)

adminRoutes.post('/post',verifyToken,FileMiddleWare.upload.single('file'),uploadFile);

export default adminRoutes