import { v4 as uuidv4 } from 'uuid';
import * as service from '../service/service.js';
import handleBooksData from '../model/CreateBook.js';


export const postBook = async (req, res) => {
    try {
        const {bookName,
                category,
                price,
                descrption,
                stock
                } = req.body
        
        const updatedBy = req.user.userId

        let response = await service.uploadFile(req.file);
        let removedPath = response.url.split("/home/Dravid/CD/Project/Online-book-store/Backend/src").pop();

        const bookCreation = await handleBooksData.create(
            {
                bookId: uuidv4(),
                bookName,
                category,
                price,
                descrption,
                filePath: removedPath,
                stock,
                sold:0,
                available:true,
                updatedBy:updatedBy
            }
        )
        res.status(201).send(bookCreation);

    } catch (error) {
        res.send(error.message);   
    }
}

export const getProducts = async (req,res) => {
    try {
        const products = await handleBooksData.findAll({

        })

        res.send(products)
        
    } catch (error) {
        res.send(error.message);   
    } 
}


export const getSpecificProduct = async (req,res) => {
    try {
        const params = req.params.id
        const resposne = await handleBooksData.findverifyTokenOne({
            where:{
                bookId: params
            }
        })

        res.send(resposne)
    } catch (error) {
        res.send(error.message);   
    } 
}

export const modifyProduct = async (req,res) => {
    try {
        const {bookId, bookName,category, price,descrption, filePath, stock,sold,available} = req.body
        const resposne = await handleBooksData.update({
                bookId,
                bookName,
                category,
                price,
                descrption,
                filePath,
                stock,
                sold,
                available
            },
            {
                    where:{
                        bookId : bookId
                    }
            }
        )

        const findOneBook = await handleBooksData.findOne(
            {
                    where:{
                        bookId : bookId
                    }
            }
        )
        if(stock || stock === 0 ){
            if(stock>0){
                await handleBooksData.update({
                        available:true
                    },
                    {
                            where:{
                                bookId : bookId
                            }
                    }
                )
            }

            else{
                console.log("ELSE PART");
                
                await handleBooksData.update({
                        available:false
                    },
                    {
                            where:{
                                bookId : bookId
                            }
                    }
                )
            }
        }


        res.status(201).send("Book updated")

    } catch (error) {
        res.send(error.message);   
    } 
}

export const deleteSpecificProduct = async (req,res) => {
    try {
        const params = req.params.id
        const resposne = await handleBooksData.destroy({
            where:{
                bookId: params
            }
        })

        res.send(resposne)
    } catch (error) {
        res.send(error.message);   
    } 
}


export const getOwnBook = async (req,res) => {
    try {
        const userId = req.user.userId
        const getOwnBook = await handleBooksData.findAll({
            where:{
                updatedBy:userId
            },
        })

        res.send(getOwnBook)
    } catch (error) {
        res.send(error.message);   
    } 
}


export const updateStock = async (req,res) => {
    try {

        const {bookId, updateCount} = req.body 
        const findBook = await handleBooksData.findOne({
            where:{
                bookId: bookId
            },
            raw:true
        })

        await handleBooksData.update(
            {
                stock: findBook.stock + updateCount
            },
            {
                where:{
                    bookId: bookId
                }
            }
        )

        res.status(200).send('book updated')

    } catch (error) {
        res.send(error.message);   
    }  
}