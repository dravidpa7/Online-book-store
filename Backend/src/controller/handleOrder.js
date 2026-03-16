import { v4 as uuidv4 } from 'uuid';
import {addingCartItems} from "../model/Association.js"
import {orderData} from '../model/Association.js';
import {orderJunction} from '../model/Association.js';

export const orderCreation = async (req,res) => {
    try {

        const cartId = req.body.cartId

        const userOrder = await orderJunction.create({
            OrderId: uuidv4(),
            cartId
        })

        res.status(200).send(userOrder)
        
    } catch (error) {
        return res.json({
            status:401,
            message : error.message        
        })
    }
}

export const orderStatus = async(req,res)=>{
    try {

        let totalCost;
        const { OrderId, cartId} = req.body

        const storedData = await addingCartItems.findAll(
            {
                where:{
                    cartId
                }
            }
        )

        async function orderCreation(element){
            await orderData.create({
                orderItemsId:uuidv4(),
                OrderId,
                bookId:element.bookId,
                bookName:element.bookName,
                price:element.price
            })
        }
        
        storedData.forEach(element => {
            orderCreation(element);
            
            totalCost= typeof Number(element.price) === 'number' ? totalCost + element.price : 0 ; 
            console.log("Total Cost inner : ", totalCost);

        });

        console.log("Total Cost : ", totalCost);

        res.send(cartId);
        
    } catch (error) {
        return res.json({
            status:401,
            message : error.message
        })
    }
}