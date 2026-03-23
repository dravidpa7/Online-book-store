import { addingCartItems, cartData, orderData, orderJunction, UserData} from "../model/Association.js";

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