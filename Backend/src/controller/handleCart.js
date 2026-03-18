import { v4 as uuidv4 } from 'uuid';
// import {cartData} from '../model/Association.js';
import {addingCartItems} from '../model/Association.js';

// export const createCart = async(req,res)=>{

//     try {
//         const {userId} = req.user

//         const respose = await cartData.create({
//             cartId: uuidv4(),
//             userId
//         })

//         res.status(200).send(respose)
        
//     } catch (error) {
//         return res.json({
//             status : "error",
//             message : error.message
//         })
//     }
// }

export const cartItems = async (req,res)=>{
    
    try {
        const { cartId,
                bookId,
                bookName,
                price,
                count    } = req.body
        
        const respose = await addingCartItems.create({
            cartItemId: uuidv4(),
            cartId,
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