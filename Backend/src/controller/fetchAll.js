import { Op } from "sequelize";
import { addingCartItems, cartData, orderData, orderJunction, UserData} from "../model/Association.js";
import handleBooksData from "../model/CreateBook.js";

export const getdata = async (req,res) => {
    console.log("Get method 1");
    try{
        const response = await UserData.findAll({
            include:[{
                model: cartData,
                include : [
                    {
                        model : addingCartItems
                    }
                ]
            },
            {
                model: orderJunction,
                include : [
                    {
                        model : orderData
                    }
                ]
            },
        ]
        })

        res.send(response);
    }
    catch (error) {
        console.log(error);
        res.send({ errorName:error.name, errorMessage:error.message });   
    }
}

export const search = async (req,res) => {
    try {
        let {filter,bookCategory} = req.query
        bookCategory =["life","coding","test"]
        
        const response = await handleBooksData.findAll({
            where:{
                bookName:{[Op.like]:`%${filter}%`},
                // category:{[Op.in]: bookCategory}
            }
        })

        res.status(200).send(response)

    } catch (error) {
        res.send({ errorName:error.name, errorMessage:error.message });   
    }
}