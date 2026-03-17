import { v4 as uuidv4 } from 'uuid';
import {cartData} from '../model/Association.js';
import {addingCartItems} from '../model/Association.js';
import { response } from 'express';

export const createCart = async(req,res)=>{
    try {
        const {userId} = req.body

        const respose = await cartData.create({
            cartId: uuidv4(),
            userId
        })

        res.status(200).send(respose)
        
    } catch (error) {
        return res.json({
            status : "error",
            message : error.message
        })
    }
}

export const cartItems = async (req,res)=>{
    
    try {
        const { cartId,
                bookId,
                bookName,
                price,
                   } = req.body

        const countCheck = await addingCartItems.count({
            where:{
                bookId:bookId
            }
        })
        
        console.log("🚀 ~ cartItems ~ countCheck:", countCheck)

        if(countCheck == 0){
            const respose = await addingCartItems.create({
                cartItemId: uuidv4(),
                cartId,
                bookId,
                bookName,
                price,
                count:countCheck + 1
            })
            res.status(200).send(respose)
        }
        else{
            
            const respose = await addingCartItems.findOne(
                {
                    where:{
                        bookId:bookId
                    }
                }       
            )

            const last = await addingCartItems.update({
                    count:respose.dataValues.count+1
                },
                {
                    where:{
                        bookId:bookId
                    }
                }
            )

            res.status(200).send(respose)
        }

    } catch (error) {
        return res.json({
            status : "error",
            message : error.message
        })
    }
}