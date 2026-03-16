import { v4 as uuidv4 } from 'uuid';
import {UserData} from '../model/Association.js';

export const userSignUp = async(req,res)=>{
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


export const userLogin = async(req,res)=>{
    try {

        const { mail, password } = req.body

        const currentUser = await UserData.findOne({
            where: { mail },
        });

        if (!currentUser) {
            return res.status(401).json({
                status: "user does not exist",
                success: false
            })
        }

        if (currentUser.password == password && currentUser.mail == mail) {
            currentUser.active = true
            await currentUser.save();
            return res.send(currentUser).status(200)
        }

        res.status(401).send("wrong password or email")

    } catch (error) {
        return res.json({
            status : "error",
            message : error.message
        })
    }
}

export const userLogout = async (req , res)=>{
    try {
        const userId = req.body.userId

        const currentUser = await UserData.findOne({
            where: { userId },
        });

        if(userId == currentUser.userId){
            currentUser.active = false;
            await currentUser.save();
            return res.send(currentUser).status(200)
        }

    } catch (error) {
        return res.json({
            success: false,
            status: error.message        
        })
    }
}