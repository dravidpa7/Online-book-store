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

export const deleteOrder = async (req,res) => {
    try {
        const orderId = req.params.id

        const deletedOrder = await orderJunction.destroy({
            where:{
                orderId
            }
        })

        res.send(deletedOrder);

        
    } catch (error) {
        res.send({ 
            errorName:error.name, 
            errorMessage:error.message 
        });   
    } 
    
}

export const updateOrder = async (req,res) => {
    try {
        const {orderId, status} = req.body
        const updateOrder = await orderJunction.update({
            status:status
        },{
            where:{
                orderId
            }
        }
    )

        res.send(updateOrder);
    } catch (error) {
        res.send({ 
            errorName:error.name, 
            errorMessage:error.message 
        });   
    }  
}