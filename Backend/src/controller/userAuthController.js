import { v4 as uuidv4 } from 'uuid';
import {UserData} from '../model/Association.js';
import {cartData} from '../model/Association.js';
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'

const SECRATE_KEY= process.env.SECRATE_KEY

export const userSignUp = async(req,res)=>{
    try {
        const {name,mail,role,password,active=true} = req.body
        const hashedPassword = await bcrypt.hash(password,10)
        const user = await UserData.create({
                userId: uuidv4(),
                name,
                mail,
                role,
                password:hashedPassword,
                active,
            }
        )

        await cartData.create({
            cartId: uuidv4(),
            userId: user.dataValues.userId
        })
        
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

        currentUser.active = true;
        await currentUser.save();

        const isCorrectPassword = await bcrypt.compare(password,currentUser.password) 

        if (isCorrectPassword) {
            const token = jwt.sign({
                userId : currentUser.userId,
                userRole : currentUser.role
            }, SECRATE_KEY)
            const text = currentUser.role.toLowerCase()
            return res.json({
                token,
                role: text
            }).status(200)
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
        console.log("🚀 ~ userLogout ~ req:", req)
        const userId = req.user.userId

        const currentUser = await UserData.findOne({
            where: { 
                userId:userId
             },
        });
        console.log("🚀 ~ userLogout ~ currentUser:", currentUser)

        if(userId == currentUser.dataValues.userId){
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

export const getCurrentUserProfile = async (req,res) => {
    try {
        console.log("🚀 ~ getCurrentUserProfile ~ req:", req)
        const userId = req.user.userId

        const currentUser = await UserData.findOne({
            where: { userId },
        });

        res.send(currentUser)
        
    } catch (error) {
        return res.json({
            success: false,
            status: error.message        
        })
    }
}