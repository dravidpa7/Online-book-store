import { v4 as uuidv4 } from 'uuid';
import {addingCartItems} from "../model/Association.js"
import {orderData} from '../model/Association.js';
import {orderJunction} from '../model/Association.js';
import {cartData} from '../model/Association.js';

export const order = async(req,res)=>{
    try {
        let totalCost=0;
        
        const userId = req.user.userId

        const userCart = await cartData.findOne({
            where:{
                userId:userId
            },
            raw:true
        })
         
        const userOrder = await orderJunction.create({
            orderId: uuidv4(),
            userId: userId,
            status:'pending'
        })
        
        const storedData = await addingCartItems.findAll(
            {
                where:{
                    cartId: userCart.cartId
                },
                raw:true
            }
        )
        
        async function orderCreation(element){
            await orderData.create({
                orderItemsId:uuidv4(),
                orderId:userOrder.dataValues.orderId,
                bookId:element.bookId,
                bookName:element.bookName,
                price:element.price,
                filePath:element.filePath,
                count:element.count
            })
        }
        
        storedData.forEach(element => {
            orderCreation(element)
            totalCost = totalCost + element.price;

        });

        const deleteCart = await addingCartItems.destroy(
            {
                where:{
                    cartId: userCart.cartId
                }
            }
        )

        console.log("Total Cost : ", deleteCart);

        res.send(totalCost);
        
    } catch (error) {
        return res.json({
            status:401,
            message : error.message
        })
    }
}

export const orderStatus = async (req,res) => {
    try {
        const userId = req.user.userId

        const findOrderId = await orderJunction.findAll({
                where:{
                    userId:userId
                },
                include:[{
                    model:orderData,

                }]
            })         
    
        res.send(findOrderId)
        
    } catch (error) {
        return res.json({
            status:401,
            message : error.message
        })
    }
}


export const cancelOrder = async (req,res) => {
    try {
        const cancelOrderId = req.params.id

        const response = await orderJunction.update({
            status:"cancelled"
        },{
            where:{
                orderId: cancelOrderId
            }
        }
        )

        res.send(response)
        
    } catch (error) {
        return res.json({
            status:401,
            message : error.message
        })
    }
}