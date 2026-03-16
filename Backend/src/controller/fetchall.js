import {addingCartItems, cartData, orderData, orderJunction, UserData} from "../model/Association.js";

export const getdata = async (req,res) => {
    try{
        const response = await cartData.findAll({
            include:[{
                model: UserData
            },{
                model: addingCartItems
            },{
                model:orderJunction
            }
        ]
        })

        // const response = await UserData.findAll({
        //     include:[{
        //         model:cartData
        //     },{
        //         model:addingCartItems
        //     }       
        // ]
        // })


        res.send(response);
    }
    catch (error) {
        console.log(error);
        res.send({ errorName:error.name, errorMessage:error.message });   
    }
}