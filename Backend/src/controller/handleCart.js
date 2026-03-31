import { v4 as uuidv4 } from 'uuid';
import {addingCartItems, cartData} from '../model/Association.js';
import handleBooksData from '../model/CreateBook.js';
import { where } from 'sequelize';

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

        const checkStock = await handleBooksData.findOne({
            where:{
                bookId: bookId
            },
            raw:true
        })        

        if(checkStock.stock != 0 && checkStock .stock> 0){
            if(countBook==0){
                if(checkStock.stock > countBook){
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
            }
            else{
                const findItem = await addingCartItems.findOne({
                    where:{
                        bookId:bookId
                    }                
                })
                console.log("🚀 ~ cartItems ~ findItem:", findItem)

                if (checkStock.stock > findItem.dataValues.count) {

                    console.log(">>>>>>>.");
                    
                    console.log("🚀 ~ cartItems ~ checkStock.stock:", checkStock.stock)
                    console.log("🚀 ~ cartItems ~ response.count:", findItem.dataValues.count)
                    
                    await findItem.increment('count')

                    res.status(200).send(findItem)
                }
                res.send("EXCEED")                  
                
            }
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
