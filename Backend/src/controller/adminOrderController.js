import {orderJunction} from "../model/Association.js";


export const getOrderDetails = async (req,res) => {
    try {
        const orderDetails = await orderJunction.findAll({

        })

        res.send(orderDetails);
    } catch (error) {
        res.send({ errorName:error.name, errorMessage:error.message });   
    } 
}