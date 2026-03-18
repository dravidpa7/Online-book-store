import { v4 as uuidv4 } from 'uuid';
import {addingCartItems} from "../model/Association.js"
import {orderData} from '../model/Association.js';
import {orderJunction} from '../model/Association.js';

// export const orderCreation = async (req,res) => {
//     try {

//         const {userId} = req.user

//         const userOrder = await orderJunction.create({
//             orderId: uuidv4(),
//             userId
//         })

//         res.status(200).send(userOrder)
        
//     } catch (error) {
//         return res.json({
//             status:401,
//             message : error.message        
//         })
//     }
// }

export const orderStatus = async(req,res)=>{
    try {
        let totalCost=0;
        
        const { cartId, userId} = req.body
        
        const userOrder = await orderJunction.create({
            orderId: uuidv4(),
            userId
        })
        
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
                orderId:userOrder.dataValues.orderId,
                bookId:element.bookId,
                bookName:element.bookName,
                price:element.price
            })
        }
        
        storedData.forEach(element => {
            orderCreation(element)
            totalCost = totalCost + element.price;

        });

        const deleteCart = await addingCartItems.destroy(
            {
                where:{
                    cartId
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