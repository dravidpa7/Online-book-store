import handleBooksData from "../model/CreateBook.js";

export const getProductDetails = async (req,res) => {
    try{
        const productDetails = await handleBooksData.findAll({
            raw:true
        })
        console.log("🚀 ~ getProductDetails ~ productDetails:", productDetails)

        res.send(productDetails);
    }
    catch (error) {
        console.log(error);
        res.send({ errorName:error.name, errorMessage:error.message });   
    }
}


export const getSpecificProduct = async(req,res)=>{
    try{
        const params = req.params.id
        const productDetail = await handleBooksData.findOne({
            where:{
                bookId : params
            }
        })
        console.log("🚀 ~ getSpecificProduct ~ productDetail:", productDetail)

        res.send(productDetail);
    }
    catch(error){
        res.send({ errorName:error.name, errorMessage:error.message });   
    }
}

export const BestSoldBook = async (req,res) => {
    try {
        const productDetails = await handleBooksData.findAll({

        })

        res.send(productDetails);

    } catch(error){
        res.send({ errorName:error.name, errorMessage:error.message });   
    }
}