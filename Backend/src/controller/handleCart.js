import { v4 as uuidv4 } from 'uuid';
// import {cartData} from '../model/Association.js';
import {addingCartItems, cartData} from '../model/Association.js';


export const cartItems = async (req,res)=>{
    
    try {
        const {
                bookId,
                bookName,
                price,
                count    } = req.body

        const userId = req.user.userId

        const userCart = await cartData.findOne({
            where:{
                userId:userId
            },
            raw:true
        })
        
        const respose = await addingCartItems.create({
            cartItemId: uuidv4(),
            cartId :userCart.cartId,
            bookId,
            bookName,
            price,
            count
        })
        res.status(200).send(respose)

    } catch (error) {
        return res.json({
            status : "error",
            message : error.message
        })
    }
}

export const getCartItems = async (req,res) => {
    try {
        const userId = req.user.userId

        const userCart = await cartData.findOne({
            where:{
                userId:userId
            },
            raw:true
        })

        const response = await addingCartItems.findAll({
            where:{
                cartId:userCart.cartId
            }
        })

        res.send(response)
        
    } catch (error) {
        return res.json({
            status : "error",
            message : error.message
        })
    }    
}