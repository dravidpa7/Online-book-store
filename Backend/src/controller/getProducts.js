import handleBooksData from "../model/CreateBook.js";

export const getProductDetails = async (req,res) => {
    try{
        const productDetailsData = await handleBooksData.findAll({

        })

        res.send(productDetailsData);
    }
    catch (error) {
        console.log(error);
        res.send({ errorName:error.name, errorMessage:error.message });   
    }
}