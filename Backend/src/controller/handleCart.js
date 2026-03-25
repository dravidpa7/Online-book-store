import { v4 as uuidv4 } from 'uuid';
import {addingCartItems, cartData} from '../model/Association.js';
import handleBooksData from '../model/CreateBook.js';

export const cartItems = async (req,res)=>{
    
    try {
        const {
                bookId,
                bookName,
                filePath,
                price,
                count    } = req.body

        const userId = req.user.userId

        const userCart = await cartData.findOne({
            where:{
                userId:userId
            },
            raw:true
        })
        
        const countBook = await addingCartItems.count({
            where:{
                cartId:userCart.cartId,
                bookId: bookId
            }
        })
        
        if(countBook==0){
            const respose = await addingCartItems.create({
                cartItemId: uuidv4(),
                cartId :userCart.cartId,
                bookId,
                bookName,
                filePath,
                price,
                count
            })
            res.status(200).send(respose)
        }
        else{
            const response = await addingCartItems.findOne({
                where:{
                    bookId:bookId
                }
            })

            await response.increment('count');

            res.status(200).send(response)
        }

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

        return res.send(response)
        
    } catch (error) {
        return res.json({
            status : "error",
            message : error.message
        })
    }    
}

export const removeCartItems = async (req,res) => {
    try {

        const userId = req.user.userId
        const productId = req.params.id

        const userCart = await cartData.findOne({
            where:{
                userId:userId
            },
            raw:true
        })
        
        const response = await addingCartItems.destroy({
            where:{
                cartId: userCart.cartId,
                bookId: productId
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

export const getCartItem = async (req,res) => {
    try {

        const userId = req.user.userId
        const productId = req.params.id

        const userCart = await cartData.findOne({
            where:{
                userId:userId
            },
            raw:true
        })
        
        const response = await addingCartItems.findOne({
            where:{
                cartId: userCart.cartId,
                bookId: productId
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
console.log("🚀 ~ getCartItem ~ getCartItem:", getCartItem)
