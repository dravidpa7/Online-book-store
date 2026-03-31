import handleBooksData from "../model/CreateBook.js";
import UserData from "../model/UserData.js";

export const dashBoardData = async (req,res) => {
    try {

        const topSellingBookCount = await handleBooksData.max('sold')

        const findTopSellingBook = await handleBooksData.findOne({
            where:{
                sold:topSellingBookCount
            }
        })
        const noOfAvailableBook = await handleBooksData.count('available')

        const noOfBookSold = await handleBooksData.sum('sold')

        const noOfUsers = await UserData.count('name')

        const noOfSellers = await UserData.count({
            where:{
                role:"seller"
            }
        })

        const noOfBuyer = await UserData.count({
            where:{
                role:"buyer"
            }
        })

        const dashBoardData = {
            topSellingBookCount:topSellingBookCount,
            findTopSellingBook:findTopSellingBook,
            noOfAvailableBook:noOfAvailableBook,
            noOfBookSold:noOfBookSold,
            noOfUsers:noOfUsers,
            noOfBuyer:noOfBuyer,
            noOfSellers:noOfSellers
        }
        res.status(200).send(dashBoardData)
        
    } catch (error) {
        res.send({ 
            errorName:error.name, 
            errorMessage:error.message 
        });   
    } 
}