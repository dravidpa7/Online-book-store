import { v4 as uuidv4 } from 'uuid';
import {UserData} from '../model/Association.js';

export const createNewuser = async(req,res)=>{
    try {
        const {name,mail,role,password,active=true} = req.body

        const user = await UserData.create(
            {
                userId: uuidv4(),
                name,
                mail,
                role,
                password,
                active,
            }
        )
        res.status(201).send(user);

    } catch (error) {
        return res.json({
            status : "error",
            message : error.message
        })
    }
}


export const deleteUser = async(req,res) =>{
    try {
        const userId = req.params.id

        await UserData.destroy({
            where:{userId}
        })
        
        res.send(`This user is deleted, ${userId}`);

    } catch (error) {
        return res.json({
            status : "error",
            message : error.message
        })
    }
}


export const updateUser = async(req,res)=>{
    try {

        const{ userId, name,mail,role,password ,active } = req.body

        const updatedResposne = await UserData.update({
                userId,
                name,
                mail,
                role,
                password,
                active,
            },{
                where:{userId}
            }
        )

        res.send(updatedResposne);

    } catch (error) {
        return res.json({
            status : "error",
            message : error.message
        })
    }
}

export const getAllUsers = async (re,res) => {
    try {
        const getAllUsers =await UserData.findAll({

        })
        res.send(getAllUsers)
        
    } catch (error) {
        return res.json({
            status : "error",
            message : error.message
        })
    }  
}